# 001 — Show scroll reveals immediately for reduced motion

- **Status**: TODO
- **Commit**: e76f55d
- **Severity**: MEDIUM
- **Category**: Accessibility
- **Estimated scope**: 1 file, small CSS-only change

## Problem

Reduced-motion users still begin with every `.reveal` element hidden and must
wait for its `IntersectionObserver` callback before the content is shown. The
project's design decision says reduced-motion users receive static content with
no hidden states.

```css
/* src/app/globals.css:94-97 — current */
.reveal {
  opacity: 0;
  transform: translateY(22px) scale(0.985);
}

/* src/app/globals.css:179-187 — current */
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  .reveal {
    transform: none;
    transition: opacity 200ms ease;
  }
}
```

## Target

When `prefers-reduced-motion: reduce` is active, every reveal is visible
immediately. No opacity fade, transform, delay, or IntersectionObserver timing
may affect its visibility.

```css
/* src/app/globals.css — target rule inside the existing reduce block */
.reveal {
  opacity: 1;
  transform: none;
  transition: none;
}
```

## Repo conventions to follow

- Motion preferences are centralized in `src/app/globals.css`.
- Keep the existing `@media (prefers-reduced-motion: reduce)` block at
  `src/app/globals.css:179`; do not add JavaScript preference detection.
- The no-JavaScript fallback at `src/app/globals.css:104-110` already follows
  the same immediate-visibility pattern.

## Steps

1. In `src/app/globals.css`, replace the `.reveal` rule inside the existing
   `@media (prefers-reduced-motion: reduce)` block with the target rule above.
2. Keep the existing `html { scroll-behavior: auto; }`, WhatsApp, press, and
   insurer-marquee reduced-motion rules unchanged.

## Boundaries

- Do NOT touch `src/components/Reveal.tsx` or change the IntersectionObserver.
- Do NOT alter non-reduced-motion reveal behavior.
- Do NOT add dependencies or JavaScript.
- If the cited reduce block has drifted since commit `e76f55d`, STOP and report
  the drift instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both should exit 0.
- **Feel check**: in DevTools Rendering, emulate `prefers-reduced-motion:
  reduce`, reload at the top, then navigate through every section. Coverage,
  about, and contact content must be fully visible before scrolling and must
  not fade, translate, or scale as it enters the viewport.
- **Done when**: reduced-motion mode never leaves a reveal hidden while the
  normal preference retains its existing on-scroll entrance.
