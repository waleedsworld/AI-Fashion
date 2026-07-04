import { describe, it, expect, vi, beforeEach } from "vitest";

// ---- Mock the Supabase client with a chainable query builder ----
const mocks = vi.hoisted(() => {
  const maybeSingle = vi.fn();
  const single = vi.fn();
  const eqUpdate = vi.fn();

  // .from(...).select(...).eq(...).maybeSingle()
  const selectChain = { eq: vi.fn(() => ({ maybeSingle })) };
  // .from(...).insert(...).select().single()
  const insertChain = { select: vi.fn(() => ({ single })) };
  // .from(...).update(...).eq(...)
  const updateChain = { eq: eqUpdate };

  const from = vi.fn(() => ({
    select: vi.fn(() => selectChain),
    insert: vi.fn(() => insertChain),
    update: vi.fn(() => updateChain),
  }));

  return { from, maybeSingle, single, eqUpdate };
});

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { from: mocks.from },
}));

// sonner toast is a side effect only; stub it out.
vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

import {
  isFirstLogin,
  markFirstLoginComplete,
  getUserSubscription,
  createDefaultUserSubscription,
  clearSubscriptionCache,
  markFreeTrialAsUsed,
  activateUserSubscription,
} from "./subscriptionService";

const USER = "user-123";

function makeSub(overrides: Record<string, unknown> = {}) {
  return {
    id: "sub-1",
    user_id: USER,
    is_subscribed: false,
    free_trial_used: false,
    subscription_start_date: null,
    subscription_end_date: null,
    payment_reference: null,
    created_at: "2024-01-01",
    updated_at: "2024-01-01",
    ...overrides,
  };
}

beforeEach(() => {
  clearSubscriptionCache();
  localStorage.clear();
  vi.clearAllMocks();
});

describe("first-login flags (localStorage)", () => {
  it("treats a fresh user as first login", () => {
    expect(isFirstLogin()).toBe(true);
  });

  it("returns false after markFirstLoginComplete", () => {
    markFirstLoginComplete();
    expect(isFirstLogin()).toBe(false);
    expect(localStorage.getItem("fashion_app_first_login")).toBe("false");
  });
});

describe("getUserSubscription", () => {
  it("returns an existing subscription row", async () => {
    const sub = makeSub({ is_subscribed: true });
    mocks.maybeSingle.mockResolvedValueOnce({ data: sub, error: null });

    const result = await getUserSubscription(USER);
    expect(result).toEqual(sub);
    expect(mocks.from).toHaveBeenCalledWith("user_subscriptions");
  });

  it("serves a second call from cache without re-querying", async () => {
    const sub = makeSub();
    mocks.maybeSingle.mockResolvedValueOnce({ data: sub, error: null });

    await getUserSubscription(USER);
    const callsAfterFirst = mocks.from.mock.calls.length;
    const cached = await getUserSubscription(USER);

    expect(cached).toEqual(sub);
    // No further supabase.from() call was made for the cached read.
    expect(mocks.from.mock.calls.length).toBe(callsAfterFirst);
  });

  it("creates a default subscription when none exists", async () => {
    const created = makeSub({ id: "new-sub" });
    mocks.maybeSingle.mockResolvedValueOnce({ data: null, error: null });
    mocks.single.mockResolvedValueOnce({ data: created, error: null });

    const result = await getUserSubscription(USER);
    expect(result).toEqual(created);
  });

  it("returns null on a query error", async () => {
    mocks.maybeSingle.mockResolvedValueOnce({
      data: null,
      error: { message: "boom" },
    });
    expect(await getUserSubscription(USER)).toBeNull();
  });
});

describe("createDefaultUserSubscription", () => {
  it("returns the inserted row on success", async () => {
    const created = makeSub();
    mocks.single.mockResolvedValueOnce({ data: created, error: null });
    expect(await createDefaultUserSubscription(USER)).toEqual(created);
  });

  it("returns null when insert fails", async () => {
    mocks.single.mockResolvedValueOnce({
      data: null,
      error: { message: "insert failed" },
    });
    expect(await createDefaultUserSubscription(USER)).toBeNull();
  });
});

describe("markFreeTrialAsUsed", () => {
  it("sets localStorage flags and returns true on success", async () => {
    mocks.eqUpdate.mockResolvedValueOnce({ error: null });

    const ok = await markFreeTrialAsUsed(USER);
    expect(ok).toBe(true);
    expect(localStorage.getItem("fashion_app_free_trial_used")).toBe("true");
    expect(localStorage.getItem("fashion_app_first_login")).toBe("false");
  });

  it("returns false when the update errors", async () => {
    mocks.eqUpdate.mockResolvedValueOnce({ error: { message: "nope" } });
    expect(await markFreeTrialAsUsed(USER)).toBe(false);
  });
});

describe("activateUserSubscription", () => {
  it("returns true and marks trial used on success", async () => {
    mocks.eqUpdate.mockResolvedValueOnce({ error: null });

    const ok = await activateUserSubscription(USER, "pay-ref-1", 30);
    expect(ok).toBe(true);
    expect(localStorage.getItem("fashion_app_free_trial_used")).toBe("true");
  });

  it("returns false when activation errors", async () => {
    mocks.eqUpdate.mockResolvedValueOnce({ error: { message: "db down" } });
    expect(await activateUserSubscription(USER, "pay-ref-1")).toBe(false);
  });
});
