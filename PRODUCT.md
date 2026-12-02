# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences of roughly equal weight, anywhere in Argentina (Romi serves the whole country remotely; she is based in Santa Fe but the site shows no physical address, at her request):

- **Individuals and families** shopping for personal coverage (auto, hogar, moto, accidentes personales, seguro de retiro) — usually comparing options before contracting, or looking for someone to turn to when a claim happens.
- **Small business / commerce owners** needing to insure their premises, stock, and equipment (seguro integral de comercio).

Both arrive needing to understand what a policy actually covers before they commit, in plain language, from a single person they can keep coming back to.

## Product Purpose

A one-page landing site for Romina Lenarduzzi, Productora Asesora de Seguros (independent insurance broker/producer), that lets a visitor understand what she covers, decide to trust her, and reach her on WhatsApp. Success is a WhatsApp conversation started, not a self-serve purchase — the site is a trust-building front door to a personal advisory relationship, not a quoting or checkout tool.

## Positioning

Romina is an independent advisor, not a captive agent of one insurance company: she works across multiple insurers (see Evidence on Hand) and helps a client compare real options rather than pushing one product. Her differentiation over a direct-to-insurer site or an online comparator is threefold:

- **Independence** — multi-company advice, not a single insurer's sales funnel.
- **Full-lifecycle presence** — she stays involved after the sale: managing claims (siniestros) and re-shopping for better pricing over time, not disappearing once the policy is signed.
- **Personal relationship** — a named person giving direct, plain-language guidance over WhatsApp, mail or video call, not a call center or an anonymous form.

## Operating Context

- Contact happens primarily through WhatsApp (a floating button plus a dedicated contact CTA); email and location are secondary contact points.
- One coverage (Auto) links out to an external online quoting tool on San Cristóbal's site (`siteConfig.autoQuoterLink`); the rest of the coverages have no self-serve quoter and route to WhatsApp instead.
- Single-page site with anchor navigation: Coberturas, Sobre mí, Cómo trabajo, Contacto.
- A quick quoter builds a prefilled WhatsApp message; nothing is sent to a server.
- Content lives in `src/content/site.ts`; brand rules in `MARCA.md`. The site is maintained by a non-developer employee using an AI editor.

## Capabilities and Constraints

- Coverage lines offered: Auto, Moto, Hogar, Granizo, ART, Integral de Comercio, Accidentes Personales, Embarcación de placer, Mascotas, Seguro de Retiro (`src/content/site.ts`).
- No online purchase or quoting flow beyond the one external Auto quoter link — all other paths convert to a WhatsApp conversation.
- Content and voice are first-person singular throughout ("te acompaño", "escribime") — the site speaks as Romina, not as a company or team.
- No testimonials, case studies, or press exist yet — do not fabricate any. The reviews section renders only when real reviews are added.

## Brand Commitments

- Name: Romina Lenarduzzi (Romi). Role: Productora Asesora de Seguros. Area: todo el país. Instagram: @conromiseguros.
- Visual identity comes from her Instagram: violet #724cc5, lilac seal ring #9a89bd, white. Light mode is the default; dark mode only via the header toggle.
- Voice: first-person singular, informal "vos" (voseo), warm and plain-language — explicitly not corporate or impersonal.

## Evidence on Hand

- **Matrícula SSN (license number): 67142.** Shown in the hero, about, seal and footer.
- **Insurance companies she works with:** San Cristóbal Seguros, San Cristóbal Retiro, Asociart ART, RUS (Río Uruguay Seguros), Victoria Seguros, PAX Assistance, Integrity Seguros. Real names to replace the generic "trabajo con varias compañías aseguradoras del país" copy.
- **Professional photo of Romina:** `public/images/portraits/romina-lenarduzzi.png`.
- Contact verified with Romi: WhatsApp 342 510-0456, rominalenarduzzi18@gmail.com.
- No testimonials, customer names, benchmarks, or pricing data exist — do not invent any.

## Product Principles

1. Every path on the site should make it easier to start a WhatsApp conversation with Romina — that is the conversion, not a form or checkout.
2. Speak as one person, in first person, in voseo — never slip into corporate "we" language.
3. Trust is built with real, specific facts (matrícula number, named insurers, actual claims support) — not superlatives like "las mejores compañías" or "la cobertura ideal."
4. Independence across insurers is the core credibility claim — content should make clear she compares across companies, not sell one insurer's product.
5. Presence doesn't end at the sale — claims handling and ongoing repricing are as much a part of the offer as the initial policy, and copy should reflect that.
