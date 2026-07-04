import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

const mocks = vi.hoisted(() => ({
  invoke: vi.fn(),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: mocks.invoke } },
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

import { createPayment, verifyPaymentById } from "./paymentService";

beforeEach(() => {
  vi.clearAllMocks();
  // window.location.origin is used to build the redirect URL.
  vi.stubGlobal("location", { origin: "https://example.test" } as Location);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("createPayment", () => {
  it("returns a payment URL on success", async () => {
    mocks.invoke.mockResolvedValueOnce({
      data: { payment_url: "https://pay.test/checkout", id: "pay-1" },
      error: null,
    });

    const result = await createPayment("user-1", 5141);
    expect(result.success).toBe(true);
    expect(result.paymentUrl).toBe("https://pay.test/checkout");
    expect(result.paymentId).toBe("pay-1");

    // The edge function is called with the expected body.
    expect(mocks.invoke).toHaveBeenCalledWith("payment-handler", {
      body: {
        amount: 5141,
        user_id: "user-1",
        redirection_url: "https://example.test/payment-callback",
      },
    });
  });

  it("defaults the amount to 5141 when omitted", async () => {
    mocks.invoke.mockResolvedValueOnce({
      data: { payment_url: "https://pay.test/x", id: "p" },
      error: null,
    });
    await createPayment("user-2");
    expect(mocks.invoke.mock.calls[0][1].body.amount).toBe(5141);
  });

  it("fails when the function returns an error", async () => {
    mocks.invoke.mockResolvedValueOnce({
      data: null,
      error: { message: "edge error" },
    });
    const result = await createPayment("user-1");
    expect(result.success).toBe(false);
    expect(result.message).toBe("edge error");
  });

  it("fails when no payment_url is returned", async () => {
    mocks.invoke.mockResolvedValueOnce({ data: {}, error: null });
    const result = await createPayment("user-1");
    expect(result.success).toBe(false);
    expect(result.message).toBe("Payment service unavailable");
  });
});

describe("verifyPaymentById", () => {
  it("returns true when the API reports success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: true }),
      })
    );
    expect(await verifyPaymentById("pay-1")).toBe(true);
  });

  it("returns false when the API reports failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ success: false }),
      })
    );
    expect(await verifyPaymentById("pay-1")).toBe(false);
  });

  it("returns false on a non-ok HTTP response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ error: "bad request" }),
      })
    );
    expect(await verifyPaymentById("pay-1")).toBe(false);
  });

  it("returns false when fetch throws", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network")));
    expect(await verifyPaymentById("pay-1")).toBe(false);
  });
});
