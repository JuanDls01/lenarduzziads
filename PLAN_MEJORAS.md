# Plan de mejoras — Identidad de marca y polish

Objetivo: que la landing de Romina Lenarduzzi deje de parecer un template generado por IA y tenga una identidad propia, con el nivel de detalle (micro-interacciones, tipografía, motion) que hace que una interfaz se sienta cuidada.

Análisis hecho con los criterios de las skills `emil-design-eng`, `apple-design`, `better-ui` e `improve-animations`.

> **Nota para quien ejecute este plan:** este proyecto usa una versión de Next.js con breaking changes (ver `AGENTS.md`). Antes de tocar `layout.tsx`, metadata o fuentes, leer la guía correspondiente en `node_modules/next/dist/docs/`.

---

## 1. Diagnóstico: por qué "parece hecho con IA"

Señales concretas encontradas en el código:

| # | Señal | Evidencia |
| --- | --- | --- |
| 1 | **Paleta = violeta default de Tailwind.** `#5b21b6` es `violet-800` y `#7c3aed` es `violet-600`, literales. Es el color que produce cualquier generación sin dirección de arte. | `src/app/globals.css:6-8` |
| 2 | **Tipografía default de `create-next-app`** (Geist), y `Geist_Mono` importada pero nunca usada. | `src/app/layout.tsx:2-13` |
| 3 | **Assets del starter intactos**: `favicon.ico` default de Next, `public/` con `next.svg`, `vercel.svg`, `globe.svg`, etc. | `src/app/favicon.ico`, `public/*` |
| 4 | **Layout de hero calcado de template**: gradiente suave `from-brand/10`, badge pill con ícono, H1, párrafo, dos botones pill (primario relleno + secundario con borde). | `src/components/Hero.tsx:7-37` |
| 5 | **`hover:scale-105` / `hover:scale-110`** como único recurso de interacción — el tic de motion más reconocible de UI generada. | `src/components/Contact.tsx:20`, `src/components/WhatsAppFloatingButton.tsx:11` |
| 6 | **Cards con `border-t-4` de color de marca** — patrón de template clásico. | `src/components/Coverages.tsx:37` |
| 7 | **Voz inconsistente**: todo el sitio habla en primera persona singular ("Te acompaño", "Sobre mí", "Escribime") pero la sección de coberturas dice "Conocé **nuestras** coberturas". | `src/components/Coverages.tsx:25` |
| 8 | **Copy genérico sin datos verificables**: "las mejores compañías del mercado", "la cobertura ideal" — sin nombres de aseguradoras, sin matrícula, sin foto, sin testimonios. | `Coverages.tsx:28`, `Contact.tsx:12` |
| 9 | **Ícono de WhatsApp falso**: `MessageCircle` de Lucide con `fill` no es el glifo de WhatsApp; se nota al instante. | `src/components/WhatsAppFloatingButton.tsx:13`, `Contact.tsx:22` |
| 10 | **Cero identidad visual**: no hay logo/wordmark, ni OG image, ni `metadataBase`. El header es solo texto. | `src/components/Header.tsx:14`, `src/app/layout.tsx:15-19` |

Además, un posible **bug de contenido**: el email es `romina.lenarduzzi@hitmail.com` (`src/lib/site-config.ts:5`) — casi seguro debía ser `hotmail.com`. **Confirmar con Romina antes de publicar.**

---

## 2. Fase 1 — Identidad de marca (la base, hacer primero)

### 2.1 Paleta propia (OKLCH)

Salir del violeta default corriéndolo de hue y definiendo la paleta en OKLCH como tokens semánticos. Propuesta: un **violeta-índigo profundo** (más serio, transmite respaldo — apropiado para seguros) + un **acento cálido** para detalles de confianza.

En `src/app/globals.css`, reemplazar los hex actuales:

```css
:root {
  /* Neutros con tinte del hue de marca */
  --background: oklch(0.975 0.005 290);
  --foreground: oklch(0.25 0.03 290);

  /* Marca: violeta-índigo propio (hue ~292, no el 293.5 de Tailwind violet) */
  --brand: oklch(0.45 0.19 292);
  --brand-dark: oklch(0.32 0.15 292);
  --brand-light: oklch(0.58 0.17 292);
  --brand-tint: oklch(0.94 0.03 292);   /* fondos de chips/íconos, reemplaza bg-brand/10 */

  /* Acento cálido para sellos de confianza (matrícula, destacados) */
  --accent: oklch(0.78 0.14 75);
}
```

- Ajustar los valores a ojo en el navegador (gamut sRGB: verificar que no clampee).
- Verificar contraste AA: `--brand` sobre blanco y blanco sobre `--brand` ≥ 4.5:1 para texto de botones.
- Reemplazar todos los `bg-brand/10` por `bg-brand-tint` (los alphas sobre fondos distintos dan colores distintos; un token sólido es consistente).

### 2.2 Tipografía con carácter

El contraste tipográfico es la palanca más barata para dejar de parecer template:

- **Headings**: una serif/display cálida y humana — propuesta: **Fraunces** (variable, `next/font/google`) con `font-optical-sizing: auto`. Alternativas: Lora, Bricolage Grotesque.
- **Body**: mantener Geist (es buena para texto) o cambiar a Inter.
- **Eliminar `Geist_Mono`** de `layout.tsx` (no se usa).
- Tracking específico por tamaño (nunca un valor fijo global): headings grandes `letter-spacing: -0.02em` y `line-height: 1.05-1.1`; body en `0` con `line-height: 1.6`.
- Reemplazar `font-extrabold` de los H1/H2 por el peso que pida la serif (probablemente 550–650: las serifs en extrabold se empastan).

### 2.3 Wordmark y assets

- **Wordmark simple para el header**: monograma "RL" en un contenedor redondeado con el violeta de marca + "Romina Lenarduzzi" en la serif. Suficiente con SVG inline o texto estilizado; no hace falta un logo diseñado.
- **Favicon propio** a partir del monograma (reemplazar `src/app/favicon.ico`).
- **Borrar** `public/next.svg`, `public/vercel.svg`, `public/globe.svg`, `public/file.svg`, `public/window.svg`.
- **Ícono real de WhatsApp**: SVG inline del glifo oficial (path público del logo) en el botón flotante y en el CTA de contacto. Usar `currentColor`.
- **Metadata**: agregar `metadataBase`, `openGraph` (título, descripción, imagen) y una OG image (estática en `public/` o con `opengraph-image.tsx` — ver `node_modules/next/dist/docs/01-app/01-getting-started/14-metadata-and-og-images.md`).

### 2.4 Voz y contenido de confianza

La identidad de esta marca **es Romina**: cercanía, primera persona, voseo. Lo que más "humaniza" el sitio no es CSS, es contenido real:

- Corregir `Coverages.tsx:25`: "Conocé nuestras coberturas" → "¿Qué querés asegurar?" (o "Coberturas" a secas). Todo en primera persona singular.
- **Matrícula SSN**: agregar "Matrícula Nº XXXXX — SSN" en el badge del hero o en About/Footer. Es el sello de confianza más fuerte para una productora de seguros y casi ningún template lo tiene. *(Pedir el número a Romina.)*
- **Foto real de Romina** en About (con `outline: 1px solid oklch(0 0 0 / 0.1)` para asentarla sobre el fondo). Una landing de servicios personales sin cara es un tell enorme.
- **Nombrar las aseguradoras** con las que trabaja (texto o logos en gris) en vez de "las mejores compañías del mercado".
- Revisar copy: eliminar superlativos vacíos ("la mejor cobertura", "ideal") y reemplazarlos por concreto ("te explico qué cubre y qué no, antes de contratar").
- *(Opcional, requiere material real)* 1–3 testimonios breves con nombre y barrio/ciudad.

---

## 3. Fase 2 — Polish de UI (better-ui / emil-design-eng)

| Severidad | Ubicación | Antes | Después | Por qué |
| --- | --- | --- | --- | --- |
| HIGH | Todos los botones/CTAs (`Hero.tsx:27,33`, `Header.tsx:30`, `Contact.tsx:20`, `WhatsAppFloatingButton.tsx:11`) | Sin estado `:active` | `active:scale-[0.96]` + `transition-transform` (junto al transition existente) | Feedback táctil al presionar; la UI responde en el pointer-down, no en el release |
| HIGH | `Contact.tsx:20`, `WhatsAppFloatingButton.tsx:11` | `hover:scale-105` / `hover:scale-110` | Quitar el scale en hover. Hover = cambio de color/sombra; press = scale down | Scale-up en hover es el tell de IA nº1; además dispara en tap en móvil sin `@media (hover: hover)` |
| MEDIUM | `Coverages.tsx:37` | `border-t-4 border-brand` + `shadow-sm` | Card con `bg-white`, sombra en capas (`shadow-[0_1px_2px_oklch(0_0_0/0.04),0_4px_12px_oklch(0_0_0/0.05)]`) y borde `border-black/5`; el color de marca queda solo en el ícono | El borde superior grueso es decoración de template; sombras en capas dan profundidad real |
| MEDIUM | `Coverages.tsx:37-39` | `rounded-2xl` (16px) card con ícono `rounded-full` y `p-6` | Radios concéntricos: si el interior es 8px y el padding 24px, el exterior debería ser mayor. Definir: card `rounded-[20px]`, contenedor de ícono `rounded-xl` | Radios anidados desparejos son lo que más hace ver "rara" una card |
| MEDIUM | `Header.tsx:12` | `border-b border-black/5` fijo | Mostrar el borde/sombra del header **solo cuando hay scroll** (scroll edge effect). Progresivo: sin scroll el header se funde con el hero | Un divisor duro permanente pesa; el efecto al scrollear se siente intencional |
| MEDIUM | Anchors `#coberturas`, `#sobre-mi`, `#contacto` | Sin `scroll-margin` | `scroll-mt-20` en cada `<section>` + `scroll-behavior: smooth` en `html` (con override en `prefers-reduced-motion`) | El header sticky hoy tapa el título de la sección al navegar |
| LOW | `Hero.tsx:27` | `shadow-lg shadow-brand/30` | Sombra más contenida: `shadow-md shadow-brand/25`, y en hover subirla en vez de cambiar solo el color | El glow de color grande es otro tic de template |
| LOW | Íconos Lucide en todo el sitio | Stroke default 2px | Verificar peso óptico: junto a texto regular usar `strokeWidth={1.75}`; junto a semibold, 2 está bien | El ícono hereda el peso óptico del texto que acompaña |

También en esta fase:

- **Tokens de motion en `globals.css`** (los usa la Fase 3):

```css
@theme inline {
  --ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1);
  --duration-press: 140ms;
  --duration-ui: 200ms;
  --duration-enter: 500ms;
}
```

- **Nunca `transition: all`**: revisar que cada `transition-*` de Tailwind declare solo las propiedades que cambian.

---

## 4. Fase 3 — Motion (improve-animations / apple-design)

Estado actual: **cero animación** salvo `transition-colors`/`transition-transform` con defaults de Tailwind (150ms, ease débil). Para una landing que se ve pocas veces por usuario, corresponde una entrada cuidada y micro-feedback — no más que eso.

Hallazgos del audit:

| # | Sev | Categoría | Ubicación | Hallazgo | Fix |
| --- | --- | --- | --- | --- | --- |
| 1 | HIGH | Feedback | Todos los CTAs | Sin feedback de press (cubierto en Fase 2) | `scale(0.96)`, 140ms, ease-out fuerte |
| 2 | MEDIUM | Accesibilidad | Global | No existe `prefers-reduced-motion` en el proyecto | Bloque global: reducir a fades de opacity, sin translate/scale |
| 3 | MEDIUM | Easing | Global | Easings default de Tailwind, sin identidad de motion | Usar `--ease-out-strong` en todas las transiciones de UI |
| 4 | LOW | Oportunidad | `Hero.tsx` | Entrada del hero sin animar (primera impresión) | Stagger de entrada: badge → H1 → párrafo → CTAs, `opacity 0→1` + `translateY(8px)→0`, 500ms `--ease-out-strong`, delay 80ms entre bloques. Con CSS puro (`animation-delay` por elemento), sin librería |
| 5 | LOW | Oportunidad | `Coverages.tsx` | Las 6 cards aparecen de golpe al scrollear | Reveal on-scroll con `IntersectionObserver` (`{ once: true, rootMargin: "-80px" }`): `opacity` + `translateY(12px)`, stagger 60ms entre cards. Único componente que pasa a `"use client"` (o un wrapper `<Reveal>` reutilizable) |
| 6 | LOW | Oportunidad | `About.tsx`, `Contact.tsx` | Ídem: entrada seca de secciones | Mismo wrapper `<Reveal>`, sin stagger (un solo bloque por sección) |

Reglas para la implementación:

- **Solo `transform` y `opacity`** (nunca animar height/margin/padding).
- **Nada de bounce**: esta marca es "profesional cercano", no juguetón. Ease-out fuerte, sin overshoot.
- Entradas desde `translateY(8-12px)` + `opacity: 0` — nunca desde `scale(0)`.
- Stagger corto (60–80ms); el stagger nunca bloquea la interacción.
- `prefers-reduced-motion`: las entradas quedan como fade corto de opacity (200ms) sin translate; el smooth scroll pasa a `auto`.
- El botón flotante de WhatsApp puede entrar con un pequeño delay (~1s tras load) con `@starting-style` (`opacity: 0; transform: translateY(8px)`) para no competir con el hero.

---

## 5. Orden de ejecución y verificación

```
Fase 1 (identidad)  →  Fase 2 (polish UI)  →  Fase 3 (motion)
```

Las fases son independientes entre sí a nivel de archivos salvo: los tokens de motion (Fase 2) son prerequisito de la Fase 3, y la paleta (Fase 1) conviene hacerla antes que las sombras/cards de la Fase 2.

**Bloqueado hasta tener input de Romina** (no frena el resto):
- Número real de WhatsApp (`site-config.ts:8`, ya marcado con TODO)
- Confirmar email (`hitmail.com` → ¿`hotmail.com`?)
- Número de matrícula SSN
- Foto y lista de aseguradoras

**Checklist de verificación al final de cada fase:**

- [ ] `npm run build` y `npm run lint` pasan.
- [ ] Contraste AA verificado para todos los pares texto/fondo nuevos (botones, badge, cards).
- [ ] Recorrer todos los estados en el navegador: hover, focus-visible, active — en desktop **y** en un viewport táctil (el hover no debe disparar en tap).
- [ ] Animaciones inspeccionadas al 10% de velocidad en el panel Animations de DevTools (timing del stagger, sin solapamientos raros).
- [ ] `prefers-reduced-motion` emulado en DevTools: solo fades, sin movimiento.
- [ ] Anchors del header: el título de cada sección queda visible bajo el header sticky.
- [ ] Lighthouse: sin regresión de CLS (las animaciones de entrada no deben reservar espacio de menos) ni de LCP (la serif debe cargarse con `next/font`, sin FOIT).
- [ ] Revisar el resultado al día siguiente con ojos frescos antes de dar por cerrada la Fase 3.
