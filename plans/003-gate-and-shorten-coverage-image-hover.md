# 003 — Gate and shorten coverage-image hover

- **Status**: TODO
- **Commit**: e76f55d
- **Severity**: MEDIUM
- **Category**: Purpose & frequency
- **Estimated scope**: 2 files, small CSS/class change

## Problem

The coverage image uses a 500ms zoom on every card hover. This is a
high-frequency interaction, and `motion-safe` only checks motion preference;
it does not restrict hover styling to devices with an actual fine hover input.

```tsx
/* src/components/Coverages.tsx:20-26 — current */
<Image
  src={coverage.image}
  alt=""
  fill
  sizes="(min-width: 1024px) 29vw, (min-width: 640px) 43vw, 100vw"
  className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
/>
```

## Target

Keep the subtle 1.03 zoom only for normal-motion devices that have a fine
hover pointer. The transition must be transform-only, use the existing strong
ease-out token, and last 200ms. Touch devices and reduced-motion users must
retain a static image.

```tsx
/* src/components/Coverages.tsx — target class */
className="coverage-image object-cover"
```

```css
/* src/app/globals.css — target */
.coverage-image {
  transition: transform var(--duration-ui) var(--ease-out-strong);
}

@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .group:hover .coverage-image {
    transform: scale(1.03);
  }
}
```

## Repo conventions to follow

- Global reusable motion rules and tokens live in `src/app/globals.css`; see
  `.pressable` at `src/app/globals.css:60-70` for explicit transition
  properties and shared tokens.
- The existing coverage card wrapper has the Tailwind `group` class at
  `src/components/Coverages.tsx:18`; use it as the hover scope.
- Do not introduce `transition: all` or a new motion dependency.

## Steps

1. In `src/components/Coverages.tsx`, replace the Image className shown above
   with `coverage-image object-cover`.
2. In `src/app/globals.css`, add the two target rules near the other component
   motion rules, outside the reduced-motion block.
3. Do not add a hover rule inside the reduced-motion block; the combined media
   query already excludes it.

## Boundaries

- Do NOT change card markup, image sizing, image assets, or the 1.03 zoom
  amount.
- Do NOT add hover scale to buttons or other cards.
- Do NOT add JavaScript or dependencies.
- If either cited class has drifted since commit `e76f55d`, STOP and report
  instead of improvising.

## Verification

- **Mechanical**: run `npm run lint` and `npm run build`; both should exit 0.
- **Feel check**: on a desktop mouse, hover on and off a coverage card rapidly;
  the image must retarget smoothly, take 200ms, and never move layout. In
  DevTools Animations at 10% speed, confirm only `transform` changes.
- **Accessibility check**: emulate a coarse pointer/touch viewport and
  `prefers-reduced-motion: reduce`; tapping or focusing cards must not zoom the
  image.
- **Done when**: hover zoom exists only for fine-pointer normal-motion users,
  and its transition is exactly transform/200ms/shared ease-out.
