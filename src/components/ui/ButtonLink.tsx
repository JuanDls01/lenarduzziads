import type { ComponentProps } from "react";

/*
  Botón de la web. Hay tres variantes; no inventar otras.
  - brand:   violeta lleno. La acción principal de cada bloque.
  - outline: borde fino. Acción secundaria al lado de una brand.
  - inverse: blanco sobre fondo violeta (placas y contacto).
*/
const variants = {
  brand: "bg-brand text-on-brand hover:bg-brand-strong",
  outline: "border-[1.5px] border-current text-ink hover:bg-surface",
  inverse: "bg-on-brand text-brand hover:bg-on-brand/85",
};

type Props = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  external?: boolean;
};

export function ButtonLink({
  variant = "brand",
  external = false,
  className = "",
  children,
  ...props
}: Props) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener" } : {})}
      {...props}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 text-base font-semibold transition-[background-color,scale] duration-200 ease-out-strong active:scale-[0.97] ${variants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
