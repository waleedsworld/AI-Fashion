import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// Unmount React trees and clear localStorage between tests so state never leaks.
afterEach(() => {
  cleanup();
  localStorage.clear();
});

// jsdom has no matchMedia implementation; provide a minimal, controllable one
// so hooks/components that read media queries (e.g. useIsMobile) can run.
// Assigned unconditionally each test because restoreMocks resets stubs.
beforeEach(() => {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});
