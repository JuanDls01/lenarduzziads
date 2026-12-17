/*
  =====================================================================
  CONTENIDO DE LA WEB
  =====================================================================
  Todos los textos, datos de contacto, coberturas, compañías y reseñas
  están en este archivo. Para cambiar algo de lo que se lee en la web,
  casi siempre alcanza con editar acá.

  Reglas de voz (ver MARCA.md):
  - Habla Romi, en primera persona: "te explico", "escribime".
  - Voseo siempre: "cotizá", "contame", "tenés".
  - Nada de "nosotros", "las mejores compañías" o "la cobertura ideal".
  - Nunca inventar reseñas, números ni clientes.
  =====================================================================
*/

import type { IconName } from "@/components/icons";

export const site = {
  name: "Romina Lenarduzzi",
  shortName: "Romi Lenarduzzi",
  role: "Productora Asesora de Seguros",
  ssnNumber: "67142",
  area: "Atención en todo el país",
  // Dominio de la web. Se usa para SEO y para la imagen al compartir.
  url: "https://lenarduzziads.vercel.app",
  email: "rominalenarduzzi18@gmail.com",
  whatsapp: {
    // Solo números, con 549 adelante (sin 0 ni 15).
    number: "5493425100456",
    display: "342 510-0456",
    defaultMessage:
      "Hola Romina, vi tu página y quisiera consultarte sobre un seguro.",
  },
  hours: "Lunes a viernes de 8:30 a 19 y sábados de 9 a 13",
  // Redes: si un link queda vacío (""), ese botón no se muestra.
  social: {
    instagram: {
      handle: "@conromiseguros",
      url: "https://www.instagram.com/conromiseguros/",
    },
    facebook: { handle: "Facebook", url: "" },
    tiktok: {
      handle: "@conromiseguros",
      url: "https://www.tiktok.com/@conromiseguros",
    },
  },
  onlineQuoter: {
    label: "Cotizá tu auto online en San Cristóbal",
    url: "https://www.sancristobal.com.ar/pas/lenarduzzi-seguros-santa-fe",
  },
};

export const hero = {
  title: "Seguros para vos y tu negocio",
  // Remate del título, se muestra en violeta.
  titleHighlight: "en todo el país.",
  // Línea chica debajo de los botones.
  note: "Matrícula SSN 67142 · Por WhatsApp, mail o videollamada",
  lead: "Te explico qué cubre cada opción, y qué no, para que elijas con claridad. Comparo entre varias compañías y te acompaño cuando necesitás usar tu seguro.",
  primaryCta: "Escribime por WhatsApp",
  secondaryCta: "Pedí tu cotización",
  // Texto que gira alrededor de la foto, como en el perfil de Instagram.
  sealText: "Romina Lenarduzzi · Productora asesora de seguros · Mat. SSN 67142 · ",
};

export type Coverage = {
  /* Nombre que se ve en la web y que llega en el mensaje de WhatsApp. */
  name: string;
  /* Nombre corto para el círculo (como las destacadas de Instagram). */
  shortName: string;
  icon: IconName;
  /* Foto de la tarjeta, en public/images/coverages/ (720 x 450 px). */
  photo: string;
  /* Qué se ve en la foto, para quien no puede verla. */
  photoAlt: string;
  description: string;
  /* Pregunta y ejemplo que aparecen en el cotizador al elegir este seguro. */
  quoteQuestion: string;
  quoteExample: string;
  /* Link a un cotizador online externo (opcional). */
  onlineQuoter?: { label: string; url: string };
};

export const coverages: Coverage[] = [
  {
    name: "Auto",
    shortName: "Auto",
    icon: "car",
    photo: "/images/coverages/seguro-auto.jpg",
    photoAlt: "Pareja sonriendo con las llaves de su auto nuevo",
    description:
      "Responsabilidad civil, Terceros Completo o Todo Riesgo. Te muestro las opciones lado a lado antes de contratar.",
    quoteQuestion: "Marca, modelo y año del auto",
    quoteExample: "Ej: Fiat Cronos 1.3 2022",
    onlineQuoter: site.onlineQuoter,
  },
  {
    name: "Moto",
    shortName: "Moto",
    icon: "motorbike",
    photo: "/images/coverages/seguro-moto.jpg",
    photoAlt: "Moto circulando por una ruta",
    description: "Lo obligatorio no cubre robo. Te cuento las opciones que sí.",
    quoteQuestion: "Marca, modelo y año de la moto",
    quoteExample: "Ej: Honda Wave 110 2021",
  },
  {
    name: "Hogar",
    shortName: "Hogar",
    icon: "house",
    photo: "/images/coverages/seguro-hogar.jpg",
    photoAlt: "Familia sentada en el sillón de su casa",
    description: "Incendio, robo, daños por agua y asistencia para tu casa.",
    quoteQuestion: "¿Casa o departamento? ¿Propia o alquilada?",
    quoteExample: "Ej: casa propia, 3 ambientes",
  },
  {
    name: "Granizo",
    shortName: "Granizo",
    icon: "hail",
    photo: "/images/coverages/seguro-granizo.jpg",
    photoAlt: "Mano sosteniendo piedras de granizo",
    description:
      "Protegé tu auto, tu casa o tu cosecha de las tormentas de piedra.",
    quoteQuestion: "¿Qué querés proteger del granizo?",
    quoteExample: "Ej: mi auto, mi casa o hectáreas de soja",
  },
  {
    name: "ART",
    shortName: "ART",
    icon: "hardHat",
    photo: "/images/coverages/seguro-art.jpg",
    photoAlt: "Trabajador de la construcción con casco, sonriendo",
    description:
      "Aseguradora de Riesgos del Trabajo, obligatoria si tenés empleados a cargo.",
    quoteQuestion: "Actividad y cantidad de empleados",
    quoteExample: "Ej: constructora, 6 empleados",
  },
  {
    name: "Integral de Comercio",
    shortName: "Comercio",
    icon: "store",
    photo: "/images/coverages/seguro-comercio.jpg",
    photoAlt: "Comerciante en la puerta de su local",
    description:
      "Mercadería, local, vidrios y responsabilidad civil en una sola póliza.",
    quoteQuestion: "Rubro del comercio",
    quoteExample: "Ej: almacén, peluquería, ferretería",
  },
  {
    name: "Accidentes Personales",
    shortName: "Accidentes",
    icon: "bandage",
    photo: "/images/coverages/seguro-accidentes-personales.jpg",
    photoAlt: "Hombre corriendo al aire libre",
    description: "Para monotributistas y autónomos que trabajan sin ART.",
    quoteQuestion: "¿A qué te dedicás?",
    quoteExample: "Ej: electricista, monotributista",
  },
  {
    name: "Embarcación de placer",
    shortName: "Embarcación",
    icon: "sailboat",
    photo: "/images/coverages/seguro-embarcacion.jpg",
    photoAlt: "Amigos navegando en un velero",
    description:
      "Lanchas, veleros y motos de agua: responsabilidad civil y daños al casco.",
    quoteQuestion: "Tipo de embarcación, marca y año",
    quoteExample: "Ej: lancha 5 m con motor 60 HP, 2018",
  },
  {
    name: "Mascotas",
    shortName: "Mascotas",
    icon: "paw",
    photo: "/images/coverages/seguro-mascotas.jpg",
    photoAlt: "Mujer abrazando a su perro",
    description:
      "Accidentes, enfermedades y responsabilidad civil para tu perro o gato.",
    quoteQuestion: "¿Perro o gato? Raza y edad",
    quoteExample: "Ej: perro labrador de 3 años",
  },
  {
    name: "Seguro de Retiro",
    shortName: "Retiro",
    icon: "piggyBank",
    photo: "/images/coverages/seguro-retiro.jpg",
    photoAlt: "Pareja de jubilados sonriendo",
    description: "Planificá tus ahorros para concretar tus proyectos futuros.",
    quoteQuestion: "¿Qué te gustaría planificar?",
    quoteExample: "Ej: ahorrar para mi jubilación",
  },
];

export const coveragesSection = {
  // Título de la fila de círculos de la portada.
  highlightsTitle: "¿Qué querés asegurar?",
  title: "Qué puedo asegurarte",
  insurersTitle: "Compañías con las que trabajo",
  lead: "Elegí un seguro y armamos la consulta. Si no ves lo que buscás, preguntame igual.",
  otherTitle: "¿Buscás otro seguro?",
  otherText:
    "Contame qué necesitás asegurar y lo busco entre las compañías con las que trabajo.",
  otherCta: "Consultar por WhatsApp",
  otherMessage:
    "Hola Romina, quisiera consultarte por un seguro que no vi en la página.",
};

/*
  Compañías con las que trabaja Romi. Se muestran con su logo en una cinta
  que se mueve sola. El logo va en public/images/insurers/.
  Para sumar una: agregá su logo a esa carpeta y copiá una línea de abajo.
*/
export const insurers: { name: string; logo: string }[] = [
  { name: "San Cristóbal", logo: "/images/insurers/san-cristobal.svg" },
  { name: "San Cristóbal Retiro", logo: "/images/insurers/san-cristobal-retiro.svg" },
  { name: "Río Uruguay Seguros", logo: "/images/insurers/rio-uruguay.svg" },
  { name: "Victoria Seguros", logo: "/images/insurers/victoria.svg" },
  { name: "Integrity Seguros", logo: "/images/insurers/integrity.svg" },
  { name: "Sancor Seguros", logo: "/images/insurers/sancor.svg" },
  { name: "Federación Patronal", logo: "/images/insurers/federacion-patronal.png" },
  { name: "Paraná Seguros", logo: "/images/insurers/parana.png" },
  { name: "ATM Seguros", logo: "/images/insurers/atm.png" },
  { name: "Asociart ART", logo: "/images/insurers/asociart.svg" },
  { name: "PAX Assistance", logo: "/images/insurers/pax.webp" },
];

export const policyReview = {
  title: "¿Ya tenés seguro?",
  text: "Mandame tu póliza y te digo, sin cargo, si estás bien cubierto o pagando de más.",
  cta: "Revisar mi póliza",
  message: "Hola Romina, quiero que revises mi póliza.",
};

export const quote = {
  title: "Contame qué necesitás y te respondo hoy",
  lead: "Completá estos datos y se abre WhatsApp con tu consulta lista para enviar. No se guarda nada en la web.",
  typeLabel: "¿Qué querés asegurar?",
  nameLabel: "Tu nombre",
  namePlaceholder: "Ej: Laura",
  placeLabel: "Localidad",
  placePlaceholder: "Ej: Rosario, Córdoba, CABA",
  extraLabel: "¿Algo más que quieras contarme? (opcional)",
  extraPlaceholder: "Ej: hoy tengo Terceros y quiero comparar con Todo Riesgo",
  submit: "Enviar por WhatsApp",
  note: "Te respondo de lunes a sábado.",
};

export const reasons = {
  title: "Una persona, no un call center",
  items: [
    {
      title: "Comparo por vos",
      text: "Trabajo con varias compañías, así que busco la cobertura que mejor te queda, no la única que tengo para ofrecer.",
    },
    {
      title: "Te explico en criollo",
      text: "Sin letra chica: qué cubre, qué no y cuánto pagás. Las dudas se resuelven antes de firmar.",
    },
    {
      title: "Estoy cuando pasa algo",
      text: "Choque, robo o reclamo: hacemos la denuncia juntos y sigo el trámite hasta que se resuelve.",
    },
  ],
};

export const about = {
  title: "Hola, soy Romi",
  quote: "Te explico qué cubre cada opción, y qué no, para que elijas con claridad.",
  paragraphs: [
    "Soy Romina Lenarduzzi, productora asesora de seguros, y atiendo clientes en todo el país. Te acompaño a entender qué necesitás asegurar y a comparar opciones entre distintas compañías.",
    "Te explico cada cobertura en lenguaje claro y sigo cerca cuando necesitás usar tu seguro o revisar alternativas.",
  ],
  facts: [
    "Matrícula SSN 67142",
    "Atención en todo el país",
    "Por WhatsApp, mail o videollamada",
  ],
};

export const steps = {
  title: "De la consulta a la póliza",
  items: [
    {
      title: "Me contás",
      text: "Por WhatsApp o por mail: qué querés asegurar y qué tenés hoy.",
    },
    {
      title: "Comparo",
      text: "Busco opciones en las compañías con las que trabajo.",
    },
    {
      title: "Elegís",
      text: "Te muestro las opciones lado a lado y elegís con claridad.",
    },
    {
      title: "Te acompaño",
      text: "Renovaciones, cambios y siniestros: seguís hablando conmigo.",
    },
  ],
};

/*
  Reseñas de clientes. Solo reseñas REALES y con permiso del cliente.
  Mientras la lista esté vacía, la sección no aparece en la web.

  Ejemplo para agregar una:
  { text: "Lo que dijo el cliente", author: "Laura", place: "Santa Fe" },
*/
export const reviews: { text: string; author: string; place: string }[] = [];

export const reviewsSection = {
  title: "Lo que dicen mis clientes",
};

export const contact = {
  title: "Hablemos de tu seguro",
  lead: "Contame qué necesitás asegurar y te respondo con opciones claras, sin compromiso.",
  whatsappText: "La forma más rápida.",
  whatsappCta: "Abrir WhatsApp",
  emailText:
    "Para mandarme tu póliza actual, fotos o documentación. Te respondo en el día.",
  emailCta: "Escribir un mail",
  socialText: "Consejos de seguros sin vueltas, todas las semanas.",
};

/* Texto legal de la Superintendencia de Seguros de la Nación. */
export const ssn = {
  title: "Superintendencia de Seguros de la Nación",
  lines: [
    "Organismo de control: 0800-666-8400 · www.argentina.gob.ar/ssn",
    "Productora Asesora de Seguros inscripta con matrícula N° 67142.",
  ],
};

/* Arma un link de WhatsApp con un mensaje ya escrito. */
export function whatsappLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
