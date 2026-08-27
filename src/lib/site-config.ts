export const siteConfig = {
  name: "Romina Lenarduzzi",
  role: "Productora Asesora de Seguros",
  location: "Santa Fe Capital, Argentina",
  email: "romina.lenarduzzi@hotmail.com",
  whatsappNumber: "5493425100456",
  whatsappDefaultMessage:
    "Hola Romina, vi tu página y quisiera consultarte sobre un seguro.",
  autoQuoterLink: "https://www.sancristobal.com.ar/pas/lenarduzzi-seguros-santa-fe",
};

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappDefaultMessage
)}`;

export type Coverage = {
  title: string;
  description: string;
  quoterLink?: string;
};

export const coverages: Coverage[] = [
  {
    title: "Auto",
    description:
      "Responsabilidad civil, terceros o todo riesgo: te explico qué cubre cada una antes de contratar.",
    quoterLink: siteConfig.autoQuoterLink,
  },
  {
    title: "Hogar",
    description:
      "Protegé tu casa, pertenencias y la tranquilidad de tu familia ante cualquier imprevisto.",
  },
  {
    title: "Moto",
    description:
      "Protección integral para vos y tu moto en todo momento y lugar.",
  },
  {
    title: "Accidentes Personales",
    description:
      "Seguro prestacional y cobertura para trabajadores independientes y autónomos.",
  },
  {
    title: "Integral de Comercio",
    description:
      "Resguardá tu mercadería, equipamiento e instalaciones de tu negocio.",
  },
  {
    title: "Seguro de Retiro",
    description:
      "Planificá tus ahorros e inversiones para concretar tus proyectos futuros.",
  },
];
