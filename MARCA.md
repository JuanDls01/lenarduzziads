# Guía de marca: Romi Lenarduzzi

Esta guía es para quien edite la web (persona o IA). La idea es que la web se vea como el Instagram de Romi (@conromiseguros) y no como una plantilla.

## De dónde sale el estilo

Todo sale del Instagram de Romi:

- **El sello:** su foto de perfil tiene un aro lila con su nombre escrito en círculo. En la web es la foto de la portada, con el texto girando despacio.
- **Las destacadas:** círculos violetas con un ícono blanco de línea y el nombre abajo en mayúsculas. En la web son los círculos de "¿Qué querés asegurar?".
- **Las placas:** fondos violetas llenos con texto blanco grande y en mayúsculas, como sus carruseles. En la web, la banda "¿Ya tenés seguro?" y la sección de contacto.

## Colores

| Nombre (clase de Tailwind) | Valor | Para qué |
|---|---|---|
| `brand` | `#724cc5` | El violeta de Romi. Botones, círculos, placas. |
| `brand-strong` | `#5c39a8` | Hover de los botones violetas. |
| `brand-text` | `#6640bb` | Links y detalles violetas sobre fondo claro. |
| `lilac` | `#9a89bd` | El aro del sello. Usar poco. |
| `paper` / `surface` | blanco / lila muy claro | Fondos. |
| `ink` / `muted` | casi negro / gris violáceo | Texto principal / secundario. |
| `whatsapp` | `#1fa855` | Solo el botón flotante de WhatsApp. |

Los valores se cambian en `src/app/globals.css`. **Nunca escribir un color suelto** (`#7b4fd0`, `bg-violet-600`, `style={{ color }}`) en un componente: siempre las clases de arriba (`bg-brand`, `text-muted`...). Así el modo oscuro funciona solo.

## Tipografía

- **Gabarito** (`font-display`): títulos, en negrita o extra negrita. Las placas violetas van en mayúsculas (`uppercase font-black`).
- **Hanken Grotesk** (`font-sans`, la de siempre): todo el texto corrido.

No sumar otras tipografías.

## Cómo escribir

- Habla Romi, en primera persona del singular: "te explico", "comparo", "escribime". Nunca "nosotros".
- Voseo: "cotizá", "contame", "tenés".
- Claro y concreto. Datos reales (matrícula, compañías, qué cubre) en vez de frases como "las mejores compañías" o "la cobertura ideal".
- **Nunca inventar** reseñas, clientes, números ni precios.

## Lo que NO hacer (la web dejaría de parecer de Romi)

- Texto chiquito en mayúsculas arriba de cada título ("SOBRE MÍ" arriba de "Hola, soy Romi"). El título se sostiene solo.
- Una palabra del título en cursiva o con otra letra para "destacarla".
- Grillas de tarjetas iguales de colores pastel con ícono, título y texto.
- Degradés, texto con degradé, sombras de colores o efectos de vidrio.
- Emojis en lugar de íconos. Los íconos salen de [Lucide](https://lucide.dev), de línea fina.
- `style={{ ... }}` en los componentes. Todo con clases de Tailwind. (Única excepción: `src/app/opengraph-image.tsx`, porque el generador de imágenes lo exige.)

## Modo oscuro

Está disponible con el botón luna/sol del encabezado. **El claro es siempre el predeterminado**, a pedido de Romi. Si usás solo las clases de color de esta guía, el modo oscuro se arregla solo; no hace falta agregar clases `dark:`.

## Botones

Hay tres, en `src/components/ui/ButtonLink.tsx`:

- `brand` (violeta lleno): la acción principal de cada bloque. Uno por bloque.
- `outline` (borde): la secundaria, al lado de una violeta.
- `inverse` (blanco): sobre fondos violetas.

Los botones son siempre redondeados (píldora), como los de Instagram.
