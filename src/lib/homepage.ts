import {
  Globe,
  Code,
  Search,
  Zap,
  Wrench,
  Lightbulb,
} from "@lucide/astro";
import { SITE, createWhatsAppUrl } from "./constants";

// ─── Nav ───────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { href: "#hero", label: "Inicio" },
  { href: "#about", label: "Nosotros" },
  { href: "#services", label: "Servicios" },
  { href: "#team", label: "Equipo" },
  { href: "#contact", label: "Contacto" },
];

export const WHATSAPP_QUOTE_MESSAGE =
  "Hola GluonEX, quiero cotizar un proyecto.";
export const WHATSAPP_QUOTE_URL = createWhatsAppUrl(WHATSAPP_QUOTE_MESSAGE);
export const WHATSAPP_CTA = "Cotizar Ahora";

// ─── Hero ──────────────────────────────────────────────────────────
export const HERO = {
  tag: "Agencia de Servicios TI",
  headline: { line1: "Soluciones de alto nivel", line2: "a tu alcance." },
  description:
    "Impulsa tu pyme o startup con desarrollo de software a medida. Combinamos diseño atractivo y tecnología escalable ajustados a tu presupuesto.",
  cta: {
    primary: { label: "Cotizar Proyectos", href: "#contact" },
    secondary: { label: "Conocer Servicios", href: "#services" },
  },
};

// ─── About ─────────────────────────────────────────────────────────
export const ABOUT = {
  tag: "Nuestra Esencia",
  headline: "Arquitectos de tu crecimiento digital.",
  mission: {
    title: "Misión",
    text: "Ofrecer paquetes de páginas web y servicios digitales con un precio base competitivo, adaptados a las necesidades específicas de cada cliente. Como profesionales, nos comprometemos a combinar creatividad, tecnología y un enfoque personalizado para garantizar resultados efectivos, construir relaciones duraderas y mejorando con cada proyecto.",
  },
  vision: {
    title: "Visión",
    text: "Ser reconocidos como la agencia digital emergente que impulsa el éxito de pymes y emprendedores en Chile, ofreciendo soluciones web personalizadas y accesibles. Buscamos convertirnos en un referente de innovación y calidad, demostrando que el talento joven puede transformar la presencia digital de nuestros clientes mientras crecemos y escalamos de manera sostenible.",
  },
  quote:
    "No solo hacemos páginas web; construimos herramientas que escalan contigo.",
  stats: [
    { value: "+3", label: "Años de Experiencia" },
    { value: "100%", label: "Desarrollo a Medida" },
  ],
};

// ─── Services ──────────────────────────────────────────────────────
export const SERVICES = {
  tag: "Nuestros Servicios",
  headline: "Lo que necesitas para tu ecosistema digital.",
  items: [
    {
      icon: Globe,
      title: "Diseño Web",
      description:
        "Sitios web modernos y plataformas interactivas, adaptadas para destacar la identidad de tu negocio.",
    },
    {
      icon: Code,
      title: "Desarrollo de Software",
      description:
        "Aplicaciones web a medida, herramientas de gestión y plataformas internas escalables y seguras.",
    },
    {
      icon: Search,
      title: "Optimización SEO",
      description:
        "Mejoramos tu visibilidad en buscadores para atraer tráfico relevante y aumentar conversiones.",
    },
    {
      icon: Zap,
      title: "Rendimiento Web",
      description:
        "Aceleramos la velocidad de carga y optimizamos la experiencia de usuario para maximizar engagement.",
    },
    {
      icon: Wrench,
      title: "Mantenimiento Integral",
      description:
        "Soporte técnico proactivo, actualizaciones, backups y resolución de incidencias 24/7.",
    },
    {
      icon: Lightbulb,
      title: "Consultoría Tecnológica",
      description:
        "Asesoría en digitalización, estrategias IT y adopción de herramientas innovadoras.",
    },
  ],
};

// ─── Team ──────────────────────────────────────────────────────────
export const TEAM = {
  tag: "Sobre Nosotros",
  headline: "El equipo detrás de la magia.",
  members: [
    {
      name: "Álvaro",
      role: "Ing. Civil en Informática",
      description:
        "Apasionado por la tecnología, me especializo en desarrollo web y móvil, creando soluciones innovadoras que impulsan el éxito de nuestros clientes.",
      image: "/alvaro-gluonex.webp",
      linkedin: "https://www.linkedin.com/in/alvaroloyola/",
      portfolio: "https://alvaroloyola.dev",
    },
    {
      name: "Alejandro",
      role: "Ing. Civil en Informática",
      description:
        "Diseño aplicaciones full stack equilibrando un alto rendimiento con una experiencia de usuario intuitiva, contribuyendo directamente a la entrega de valor real.",
      image: "/ale-gluonex.webp",
      linkedin: "https://www.linkedin.com/in/alejandroyaneez/",
      portfolio: "https://alejandroyanez.dev",
    },
    {
      name: "Anaís",
      role: "Ing. Civil en Informática",
      description:
        "Diseño la arquitectura del software y optimizo el rendimiento. Me aseguro de que la base técnica de cada proyecto sea robusta, segura y escalable.",
      image: "/anais-gluonex.webp",
      linkedin: "https://www.linkedin.com/in/anaissaldiasn/",
    },
    {
      name: "Rocío",
      role: "Ing. Civil en Informática",
      description:
        "Desarrollo de software y diseño de interfaces. Combinando código escalable con un apartado visual atractivo.",
      image: "/rocio-gluonex.webp",
      linkedin: "https://www.linkedin.com/in/rociorivastp/",
      portfolio: "https://rociorivas.dev",
    },
  ],
};

// ─── Contact ───────────────────────────────────────────────────────
export const CONTACT = {
  headline: "Hablemos de tu proyecto.",
  subtext: "Cuéntanos qué necesitas y te responderemos en menos de 24 horas.",
  form: {
    name: { label: "Nombre completo *", placeholder: "Ej. Juan Pérez" },
    company: { label: "Empresa", placeholder: "Ej. Mi Negocio SPA" },
    email: {
      label: "Email de contacto *",
      placeholder: "hola@tuempresa.cl",
    },
    message: {
      label: "Cuéntanos qué necesitas *",
      placeholder:
        "Describe brevemente tu idea, problema actual o requerimiento...",
    },
    submit: "Enviar Mensaje",
  },
  info: {
    title: "Información de Contacto",
    items: [
      {
        type: "phone",
        label: "Teléfono",
        value: SITE.phone.display,
        href: createWhatsAppUrl(""),
      },
      {
        type: "email",
        label: "Correo",
        value: SITE.email,
        href: `mailto:${SITE.email}`,
      },
      {
        type: "linkedin",
        label: "LinkedIn",
        value: SITE.company,
        href: SITE.links.linkedin,
      },
      {
        type: "instagram",
        label: "Instagram",
        value: "@gluonex.cl",
        href: SITE.links.instagram,
      },
    ],
  },
};

// ─── Footer ────────────────────────────────────────────────────────
export const FOOTER = {
  tagline:
    "Arquitectos de tu crecimiento digital. Simplificando lo complejo para llevar tu presencia web al siguiente nivel.",
  servicesSection: {
    title: "Servicios",
    links: [
      { label: "Diseño Web", href: "#services" },
      { label: "Desarrollo a Medida", href: "#services" },
      { label: "Optimización SEO", href: "#services" },
      { label: "Soporte Integral", href: "#services" },
    ],
  },
  infoSection: {
    title: "Información",
  },
  social: {
    linkedin: { label: "LinkedIn", href: SITE.links.linkedin },
    instagram: { label: "Instagram", href: SITE.links.instagram },
  },
  cta: { label: "Ir al formulario", href: "#contact" },
};

// ─── Floating Badge ────────────────────────────────────────────────
export const FLOATING_BADGE = {
  status: "Cupos Disponibles",
  text: "¡Lanza tu Página!",
  href: "/landing",
};
