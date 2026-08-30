# 002 — Align scroll-reveal duration with the shared token

- **Status**: TODO
- **Commit**: e76f55d
- **Severity**: MEDIUM
- **Category**: Easing & duration
- **Estimated scope**: 1 file, two value substitutions

## Problem

The shared entry token is 500ms, but the routine on-scroll reveals have a
hard-coded 620ms duration. Combined with the intentional 60ms stagger in
`Coverages`, the final card remains in motion about 920ms after the first. This
makes a repeated scroll interaction feel slower than the rest of the site.

```css
/* src/app/globals.css:87-97 — current */
.reveal {
  transition:
    opacity 620ms var(--ease-out-strong) var(--reveal-delay, 0ms),
    transform 620ms var(--ease-out-strong) var(--reveal-delay, 0ms);
}

.reveal {
  opacity: 0;
  transform: translateY(22px) scale(0.985);
}
```

## Target

Keep the exact properties, easing, transform, and stagger model. Replace both
hard-coded durations with the established 500ms entry token.

```css
/* src/app/globals.css — target */
.reveal {
  transition:
    opacity var(--duration-enter) var(--ease-out-strong) var(--reveal-delay, 0ms),
    transform var(--duration-enter) var(--ease-out-strong) var(--reveal-delay, 0ms);
}
```

`--duration-enter` is already `500ms` in the same file. Do not alter its
definition.

## Repo conventions to follow

- Reuse shared motion values from the inline Tailwind theme at
  `src/app/globals.css:28-33`.
- `src/app/globals.css:112-115` already uses
  `var(--duration-enter) var(--ease-out-strong)` for the hero entrance; follow
  that convention.
- Preserve the intentional 60ms sibling stagger in
  `src/components/Coverages.tsx:21`.

## Steps

1. In `src/app/globals.css`, change the opacity and transform transition
   durations in `.reveal` from `620ms` to `var(--duration-enter)`.
2. Do not modify `.reveal` opacity/transform start values, the hero keyframe,
   or the reduced-motion media query.

## Boundaries

- Do NOT change the global `--duration-enter` value.
- Do NOT alter reveal distance, scale, delays, or easing.
- Do NOT add dependencies or keyframes.
- If the cited rule has drifted since commit `e76f55d`, STOP and report instead
  of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both should exit 0.
- **Feel check**: with normal motion preferences, use DevTools Animations at
  10% speed. Scroll the coverage section into view: each card should keep its
  60ms offset, use the shared strong ease-out, and finish 500ms after its own
  start without a sluggish tail.
- **Done when**: no hard-coded `620ms` remains in the reveal transition and
  all normal-motion reveals use `var(--duration-enter)`.
