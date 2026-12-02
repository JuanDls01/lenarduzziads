# Web de Romi Lenarduzzi

Landing de Romina Lenarduzzi, Productora Asesora de Seguros (Mat. SSN 67142).
Hecha con Next.js y Tailwind. Se publica sola en Vercel cada vez que se sube un cambio a `main`.

## Levantarla en tu compu

Necesitás [Bun](https://bun.sh) instalado.

```bash
bun install
bun dev
```

Abrí http://localhost:3000. Cada vez que guardás un archivo, la página se actualiza sola.

## Dónde se cambia cada cosa

| Quiero cambiar... | Archivo |
|---|---|
| Textos, teléfono, mail, horarios, coberturas, compañías, reseñas, redes | `src/content/site.ts` |
| Colores de la marca | `src/app/globals.css` (bloque "COLORES DE MARCA") |
| Orden de las secciones | `src/app/page.tsx` |
| El diseño de una sección | `src/components/sections/<Sección>.tsx` |
| La foto de Romi | `public/images/portraits/romina-lenarduzzi.png` (portada) y `romina-lenarduzzi-face.png` (favicon, recorte cuadrado de la cara) |
| Íconos de las coberturas | `src/components/icons.tsx` |

**El 90% de los cambios se hacen en `src/content/site.ts`.** Si solo cambiás textos, no hace falta tocar nada más.

### Tareas comunes

- **Sumar una reseña:** en `site.ts`, agregala a la lista `reviews`. La sección "Lo que dicen mis clientes" aparece sola cuando hay al menos una. Solo reseñas reales y con permiso.
- **Sumar Facebook o TikTok:** en `site.ts`, completá el `url` dentro de `social`. Si está vacío, el botón no se muestra.
- **Sumar una cobertura:** copiá un bloque de la lista `coverages` en `site.ts` y cambiale los textos. Para el ícono, mirá las instrucciones en `src/components/icons.tsx`.
- **Cambiar el teléfono:** en `site.ts`, cambiá `whatsapp.number` (solo números, con 549 adelante) y `whatsapp.display` (como se lee).

## Antes de subir un cambio

```bash
bun run lint
bun run build
```

Si los dos terminan sin errores, está listo para subir.

## Si usás una IA para editar (Claude Code, Cursor)

La IA lee `AGENTS.md` y `MARCA.md` antes de trabajar, así que respeta el estilo sola. Pedile las cosas en criollo, por ejemplo:

- "Agregá esta reseña: ..."
- "Cambiá el horario a lunes a viernes de 9 a 18"
- "Sumá el seguro de bicicleta a las coberturas"

Revisá siempre el resultado en http://localhost:3000 antes de subirlo.
