export const siteConfig = {
  name: "Romina Lenarduzzi",
  role: "Productora Asesora de Seguros",
  ssnRegistration: "Matrícula SSN 67142",
  location: "Santa Fe Capital, Argentina",
  url: "https://rominalenarduzzi.com.ar",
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
  image: string;
  quoterLink?: string;
};

export const coverages: Coverage[] = [
  {
    title: "Auto",
    description:
      "Responsabilidad civil, terceros o todo riesgo: te explico qué cubre cada una antes de contratar.",
    image: "/images/coverages/auto.png",
    quoterLink: siteConfig.autoQuoterLink,
  },
  {
    title: "Hogar",
    description:
      "Protegé tu casa, pertenencias y la tranquilidad de tu familia ante cualquier imprevisto.",
    image: "/images/coverages/hogar.png",
  },
  {
    title: "Moto",
    description:
      "Protección integral para vos y tu moto en todo momento y lugar.",
    image: "/images/coverages/moto.png",
  },
  {
    title: "Accidentes Personales",
    description:
      "Seguro prestacional y cobertura para trabajadores independientes y autónomos.",
    image: "/images/coverages/accidentes-personales.png",
  },
  {
    title: "Integral de Comercio",
    description:
      "Resguardá tu mercadería, equipamiento e instalaciones de tu negocio.",
    image: "/images/coverages/integral-comercio.png",
  },
  {
    title: "Seguro de Retiro",
    description:
      "Planificá tus ahorros e inversiones para concretar tus proyectos futuros.",
    image: "/images/coverages/retiro.png",
  },
];
