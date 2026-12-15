/**
 * Design-preview mode: render the frontend with no backend configured.
 *
 * WHY THIS EXISTS
 * ---------------
 * `payload.config.ts` and `lib/auth/authOptions.ts` both throw at MODULE SCOPE
 * when their secrets are missing. That is correct and deliberate — an empty
 * signing secret would make every session, CSRF and one-click-action token
 * trivially forgeable, so failing loudly beats starting insecurely.
 *
 * But a module-scope throw happens at IMPORT time, before any request handler
 * runs, so the `try/catch` blocks that already guard every Payload query in
 * `app/page.tsx` and `components/nav/SiteHeader.tsx` can never intercept it.
 * The homepage is already written to render without a database (it falls back
 * to the static arrays baked into each section component); the only thing
 * stopping it is that importing the config crashes the module graph first.
 *
 * This flag lets those two server components skip the import entirely — via
 * `await import()` rather than a static `import` — so Payload is never
 * evaluated, never initialised, and never opens a connection while the backend
 * is unconfigured.
 *
 * WHAT IT DOES NOT DO
 * -------------------
 * - It does not weaken, bypass or modify either secret guard. Both still throw
 *   exactly as before the moment their module is reached.
 * - It invents no secret, credential or connection string.
 * - It touches no environment file. The condition below is DERIVED, so there is
 *   nothing to set and nothing to remember to unset.
 * - It replaces no real data. Outside preview mode every query runs unchanged.
 *
 * SELF-DISABLING
 * --------------
 * Preview mode requires BOTH conditions, and so switches itself off as soon as
 * the backend is configured:
 *
 *   1. `NODE_ENV !== "production"` — a production build or `next start` can
 *      NEVER enter preview mode, whatever else is true. This is the hard gate:
 *      production behaviour is bit-for-bit unchanged, and a missing
 *      `PAYLOAD_SECRET` in production still fails fast at startup.
 *   2. `PAYLOAD_SECRET` is absent or empty — the exact condition that makes the
 *      config module unimportable. Set a real secret and preview mode ends on
 *      the next dev-server start, with no code change.
 *
 * Fails CLOSED in the direction that matters: if either condition is unmet the
 * answer is `false`, meaning "use the real backend", never "serve placeholders
 * in production".
 *
 * Server-only. `PAYLOAD_SECRET` is not a `NEXT_PUBLIC_` variable, so it is
 * absent from the browser bundle by design; do not read this flag from a client
 * component.
 */
export const IS_DESIGN_PREVIEW: boolean =
  process.env.NODE_ENV !== "production" && !process.env.PAYLOAD_SECRET;

/**
 * One-line notice, emitted by each call site the first time it skips Payload,
 * so a preview-mode render is never mistaken for a working backend in the
 * terminal. Deduplicated per process.
 */
const alreadyWarned = new Set<string>();

export function noteDesignPreview(where: string): void {
  if (!IS_DESIGN_PREVIEW || alreadyWarned.has(where)) return;
  alreadyWarned.add(where);
  console.warn(
    `[design-preview] ${where}: PAYLOAD_SECRET is not set, so Payload was not imported and ` +
      `static placeholder content is being rendered. No database connection was attempted. ` +
      `Set PAYLOAD_SECRET to restore live data.`
  );
}
