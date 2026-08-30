## Context

See `proposal.md` for motivation. The current Next.js landing page is a single route composed from separate header, hero, coverage, about, contact, footer, and WhatsApp components. It already contains the correct conversion destinations and coverage content, but uses a violet card-led visual system.

## Goals / Non-Goals

**Goals:**

- Implement the approved first mock's warm editorial direction: off-white ground, blush hero field, restrained pastel tabs, Geist plus Newsreader Variable, and generous whitespace.
- Use flat controls only: a solid black primary action and a white, 1px black-outline secondary action; no offset shadow, bevel, or 3D treatment.
- Make the hero feel personal, reserve the real photo location, introduce visible insurer credibility, and make coverage discovery image-led.
- Use text reveals as brief line-level rise/fade staggers that do not block content and respect `prefers-reduced-motion`.

**Non-Goals:**

- Alter the WhatsApp number, auto-quote destination, coverage offering, or create a checkout flow.
- Substitute generated or stock imagery for Romina's professional portrait.
- Invent testimonials, insurer relationships, social accounts, or commercial claims.

## Decisions

### Approved visual direction: personal insurance folio

The site will use mock option 1 as its compositional reference: full-height blush hero, prominent editorial headline, a rounded future-photo frame on the right with pastel filing tabs, insurer strip immediately below, and photo-led coverage tiles. This best serves a personal independent advisor while keeping the visitor's path to contact direct.

### Typography and color system

Use Geist for interface and body copy, and Newsreader Variable for selective expressive/italic display moments. The background is `#FFFCFE`; the hero's principal wash is `#FEE5F7`; mint `#E6FEC9`, butter `#FFF3C6`, blue `#DAE6FF`, and lavender `#F1E9FE` remain sparse sectional accents. This produces warmth without reducing legibility or turning every element into decoration.

### Hero image strategy

Implement a designed neutral photo placeholder until a professional photo is supplied, then replace only its content with the authentic image. This preserves the approved composition without misrepresenting a generated person as Romina.

### Insurer marquee

Use supplied official insurer assets in a duplicated, aria-hidden visual track around an accessible static list. The page remains complete if animation is disabled.

### Generated coverage media

Generate six standalone, warm editorial assets rather than reuse pixels from the design mock. Each receives embedded prompt provenance and will be checked before it is referenced in the UI. Generated media supports category comprehension but does not make factual claims.

### Responsive and motion behavior

The hero photo and copy stack on small screens; the marquee remains legible without horizontal interaction; tiles adapt from a multi-column collage to an intentional vertical sequence. Text rises and fades in per headline line with short staggered delays. Reduced-motion users receive static content without hidden states.

## Risks / Trade-offs

- [Professional portrait is pending] → Ship a clearly neutral placeholder only; replace it once the supplied image is available.
- [Official logos are pending] → Do not use improvised wordmarks; defer the visible marquee until approved files or sources are obtained.
- [Generated media could imply real evidence] → Use only object/editorial scenes, preserve provenance, and avoid customer or advisor portraits.
- [Display fonts or animation may affect performance] → Use optimized font loading, transform/opacity-only motion, and reduced-motion fallbacks.
- [Pastels can reduce contrast] → Maintain dark text and controls against light fields and validate contrast in the build.

## Migration Plan

1. Add the rebrand system and media without changing existing destinations.
2. Validate desktop and mobile layout, reduced motion, keyboard behavior, and all outbound links.
3. Release as a visual replacement with rollback available through the preceding source revision.

## Open Questions

- Provide the final professional photo of Romina.
- Provide official insurer logo files or approved source URLs.
- Provide Romina's social profile URLs for footer inclusion.
