
/**
 * Accessible loading state shown while a lazily-loaded route chunk is fetched.
 * Announced to assistive tech via role="status"; the spinner is decorative and
 * honors prefers-reduced-motion through the `motion-reduce:*` utilities.
 */
export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-4"
    >
      <div
        aria-hidden="true"
        className="h-8 w-8 rounded-full border-2 border-fashion-accent/30 border-t-fashion-accent animate-spin motion-reduce:animate-none"
      />
      <span className="text-sm text-fashion-text/60">Loading…</span>
    </div>
  );
}
