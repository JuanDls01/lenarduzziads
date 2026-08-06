export const siteConfig = {
  name: "Romina Lenarduzzi",
  role: "Productora Asesora de Seguros",
  location: "Santa Fe Capital, Argentina",
  email: "romina.lenarduzzi@hitmail.com",
  // TODO: reemplazar por el número real en formato internacional sin espacios ni signos,
  // ej. "5493421234567" (Argentina: 54 + 9 + cod. área sin 0 + número sin 15).
  whatsappNumber: "5493420000000",
  whatsappDefaultMessage:
    "Hola Romina, vi tu página y quisiera consultarte sobre un seguro.",
};

export const whatsappLink = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
  siteConfig.whatsappDefaultMessage
)}`;

export type Coverage = {
  title: string;
  description: string;
};

export const coverages: Coverage[] = [
  {
    title: "Auto",
    description:
      "Asegurá tu vehículo con la mejor cobertura y manejá con total tranquilidad.",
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
