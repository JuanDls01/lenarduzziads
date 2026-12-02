<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Cómo trabajar en esta web

Landing de una sola página para Romina Lenarduzzi, Productora Asesora de Seguros. Quien la mantiene no es desarrollador: los cambios tienen que ser chicos, claros y fáciles de revisar.

Antes de cambiar algo visual, leé `MARCA.md`. Para el contexto del negocio, `PRODUCT.md`.

## Dónde va cada cosa

- Todo el texto y los datos: `src/content/site.ts`. Un texto nuevo va ahí, no escrito adentro de un componente.
- Colores y tipografías (tokens): `src/app/globals.css`.
- Secciones: `src/components/sections/`, una por archivo, en el orden de `src/app/page.tsx`.
- Botones: `src/components/ui/ButtonLink.tsx`. Íconos: `src/components/icons.tsx`.

## Reglas

- Solo Tailwind. Nada de `style={{}}` (excepción: `src/app/opengraph-image.tsx`).
- Solo los colores de la marca (`bg-brand`, `text-muted`, `border-line`...). Nunca hex sueltos ni la paleta de Tailwind (`violet-600`, `gray-500`).
- Nada de clases `dark:` para colores: los tokens ya cambian solos en modo oscuro.
- Textos en español rioplatense, primera persona de Romi, con voseo. Nombres de archivos, variables y commits en inglés.
- Nunca inventar reseñas, clientes, cifras ni precios. Si falta un dato, preguntar.
- No sumar dependencias sin preguntar.
- Antes de terminar: `bun run lint` y `bun run build` sin errores, y mirar la página en mobile y en escritorio, en modo claro y oscuro.
