import {
  Zap,
  Code,
  Layers3,
  Search,
  ShieldCheck,
  Eye,
  ThumbsUp,
  Paintbrush,
  Globe,
  Server,
  FileText,
  Rocket,
  Palette,
  Layout,
  RefreshCw,
  CheckCircle,
} from "@lucide/astro";
import { SITE, createWhatsAppUrl } from "./constants";

// ─── Nav ───────────────────────────────────────────────────────────
export const LANDING_NAV_LINKS = [
  { href: "#hero-landing", label: "Inicio" },
  { href: "#philosophy", label: "Filosofía" },
  { href: "#features", label: "Características" },
  { href: "#process", label: "Proceso" },
  { href: "#pricing", label: "Precios" },
  { href: "#faq", label: "FAQ" },
];

// ─── Landing Hero ──────────────────────────────────────────────────
const LANDING_WHATSAPP_MSG =
  "Hola GluonEX, quiero contratar el servicio de Landing Page por $119.990 + IVA.";

export const LANDING_HERO = {
  headline: { line1: "Tu página web,", line2: "en fácil" },
  description:
    "Creamos experiencias digitales a medida que convierten visitas en clientes. Sin plantillas, código 100% tuyo, optimizado y entregado en tiempo récord.",
  cta: {
    primary: { label: "Contratar Ahora", href: createWhatsAppUrl(LANDING_WHATSAPP_MSG) },
    secondary: { label: "Ver Plan", href: "#pricing" },
  },
  metrics: [
    {
      icon: Zap,
      value: "7-10",
      label: "días",
      position: "top-[5%] -left-[5%] lg:-left-[10%]",
      layout: "flex-row",
      connector:
        "right-[-40px] top-1/2 w-10 h-px bg-gradient-to-r from-secondary/50 to-transparent",
    },
    {
      icon: Code,
      value: "100%",
      label: "propio",
      position: "top-[5%] -right-[3%] lg:-right-[10%]",
      layout: "flex-row-reverse text-right",
      connector:
        "left-[-40px] top-1/2 w-10 h-px bg-gradient-to-l from-secondary/50 to-transparent",
    },
    {
      icon: Layers3,
      value: "$0",
      label: "hosting",
      position: "bottom-[5%] -left-[3%] lg:-left-[5%]",
      layout: "flex-row",
      connector:
        "right-[-40px] top-1/2 w-10 h-px bg-gradient-to-r from-secondary/50 to-transparent",
    },
    {
      icon: Search,
      value: "100%",
      label: "SEO",
      position: "bottom-[3%] -right-[2%] lg:-right-[5%]",
      layout: "flex-row-reverse text-right",
      connector:
        "left-[-40px] top-1/2 w-10 h-px bg-gradient-to-l from-secondary/50 to-transparent",
    },
  ],
};

// ─── Philosophy ────────────────────────────────────────────────────
export const LANDING_PHILOSOPHY = {
  title: "Nuestra Filosofía",
  subtitle:
    "Tres pilares inquebrantables. Sin letra chica, sin contratos engañosos.",
  pillars: [
    {
      number: "01",
      icon: ShieldCheck,
      title: "Calidad",
      text: '"No hacemos páginas mediocres. Cada proyecto recibe nuestra máxima atención al detalle. Si no es un producto de <strong class="text-base-content">excelencia técnica y visual</strong>, no sale a producción."',
    },
    {
      number: "02",
      icon: Eye,
      title: "Transparencia",
      text: 'Visibilidad total del proceso. Sabes exactamente en qué etapa estamos y los tiempos reales. <strong class="text-base-content">Cero letra chica, cero sorpresas.</strong>',
    },
    {
      number: "03",
      icon: ThumbsUp,
      title: "Conformidad",
      text: 'Iteramos y ajustamos el diseño hasta que el resultado te convenza al 100%. <strong class="text-base-content">Sin límite estricto de rondas</strong> ni presupuestos inflados.',
    },
  ],
};

// ─── Features ──────────────────────────────────────────────────────
export const LANDING_FEATURES = {
  headline: [
    "Sin letra chica.",
    "Lo que ves, es lo que hay.",
  ],
  subtitle:
    "Nos aseguramos de que cada detalle técnico, estratégico y de infraestructura esté cubierto desde el minuto cero.",
  items: [
    {
      watermark: "01",
      icon: Paintbrush,
      title: "Diseño a Medida",
      description:
        "Interfaz única construida para tu marca. Nada de plantillas recicladas.",
    },
    {
      watermark: "02",
      icon: FileText,
      title: "Hasta 6 secciones / 1 página",
      description:
        "Estructura one-page estratégica con navegación fluida y secciones optimizadas.",
    },
    {
      watermark: "03",
      icon: Globe,
      title: "Dominio .cl por 1 año",
      description: "Registramos tu dominio. Queda a tu nombre desde el día 1.",
    },
    {
      watermark: "04",
      icon: Server,
      title: "Hosting gratuito",
      description:
        "Desplegamos en Cloudflare Pages o Netlify (capa gratuita): CDN global y SSL incluidos.",
    },
    {
      watermark: "05",
      icon: Search,
      title: "Pixel de Meta (si lo necesitas)",
      description:
        "Instalamos Pixel de Meta y Google Analytics para medir y optimizar campañas digitales.",
    },
    {
      watermark: "06",
      icon: Code,
      title: "WhatsApp / Forms / Analytics",
      description:
        "Integración con WhatsApp, formularios y analíticas para seguimiento de leads.",
    },
  ],
};

// ─── Process ───────────────────────────────────────────────────────
export const LANDING_PROCESS = {
  headline: ["De la Confirmación", "a la Entrega."],
  subtitle: "6 pasos exactos. Cero improvisación.",
  scrollHint: "Desliza para explorar",
  steps: [
    {
      icon: Rocket,
      label: "Paso 01",
      title: "Kickoff",
      description:
        "Reunión inicial para entender tu negocio y objetivos. Definimos el alcance exacto.",
      delay: "delay-100",
    },
    {
      icon: Palette,
      label: "Paso 02",
      title: "Dirección Creativa",
      description:
        "Proponemos la paleta, tipografía y estilo visual. Aprobas antes de diseñar.",
      delay: "delay-200",
    },
    {
      icon: Layout,
      label: "Paso 03",
      title: "Diseño",
      description:
        "Diseñamos los mockups completos de tu sitio. Iteras con nosotros hasta que te convenza.",
      delay: "delay-300",
    },
    {
      icon: Code,
      label: "Paso 04",
      title: "Desarrollo",
      description:
        "Convertimos el diseño en código limpio y optimizado. Sin plantillas recicladas.",
      delay: "delay-400",
    },
    {
      icon: RefreshCw,
      label: "Paso 05",
      title: "Revisiones",
      description:
        "Ajustes finales hasta que quedes 100% satisfecho. Revisiones hasta conformidad.",
      delay: "delay-500",
    },
    {
      icon: CheckCircle,
      label: "Paso 06",
      title: "Entrega",
      description:
        "Publicamos tu sitio, activamos dominio y hosting. Lista para recibir clientes.",
      delay: "delay-600",
    },
  ],
};

// ─── Pricing ───────────────────────────────────────────────────────
const PRICING_WHATSAPP_MSG =
  "Hola GluonEX, quiero contratar el servicio de Landing Page por $119.990 + IVA.";

export const LANDING_PRICING = {
  headline: ["Un Solo Plan.", "Cero Ambigüedad."],
  productCode: "GLUONEX-LANDING-01",
  price: "119.990",
  priceLabel: "OFERTA ESPECIAL",
  crossedPrice: "$149.990",
  priceNote: "Precio final · Servicio exento de IVA",
  pitch:
    "Pago único. Sin mensualidades trampa, sin contratos de amarre. Tu web es tuya para siempre.",
  cta: {
    label: "Contratar Ahora",
    href: createWhatsAppUrl(PRICING_WHATSAPP_MSG),
  },
  trustBadges: [
    { text: "Garantía de satisfacción" },
    { text: "Entrega ágil en 7-10 días" },
  ],
  specTitle: "Especificaciones Técnicas",
  features: [
    "Diseño 100% a medida (sin templates)",
    "Hasta 6 secciones / 1 página",
    "Dominio .cl incluido por 1 año",
    "Hosting gratuito (Cloudflare Pages / Netlify) por 12 meses",
    "SEO técnico completo: meta tags, datos estructurados, sitemap y Open Graph",
    "Código fuente 100% tuyo, entregado al finalizar",
    "Contenido optimizado y copy persuasivo",
    "Pixel de Meta (si lo necesitas) y Google Analytics",
    "Integración WhatsApp / Forms / Google Maps",
    "Revisiones hasta conformidad (cumplimos lo prometido)",
  ],
};

// ─── FAQ ───────────────────────────────────────────────────────────
export const LANDING_FAQ = {
  headline: ["Preguntas", "Honestas."],
  subtitle:
    "Respuestas claras. Si tienes una duda técnica o comercial que no esté en esta lista, escríbenos directamente.",
  items: [
    {
      q: "¿Cuánto tarda el proceso completo?",
      a: "Entre 7 y 10 días hábiles desde el kickoff hasta la publicación final. Esto incluye diseño, desarrollo, revisiones y entrega con dominio y hosting activos.",
    },
    {
      q: "¿Qué pasa si no me gusta el diseño?",
      a: "Hacemos revisiones hasta conformidad: iteramos y ajustamos hasta que el resultado te convenza al 100%. No avanzamos a la siguiente etapa sin tu aprobación explícita.",
    },
    {
      q: "¿El código es realmente mío?",
      a: "Sí, al 100%. Te entregamos el repositorio completo con todo el código fuente. No dependes de ninguna plataforma cerrada ni de nosotros para hacer cambios.",
    },
    {
      q: "¿Qué pasa después del primer año con el hosting y dominio?",
      a: "El dominio .cl lo puedes renovar tú mismo por $10.000 aprox. El hosting en Cloudflare Pages o Netlify es gratuito. La página es tuya, siempre. Sin mantenciones.",
    },
    {
      q: "¿Puedo editarla después?",
      a: "Sí. Si está construida con tecnología moderna, puedes editarla tú mismo o contratarnos para cambios puntuales. Sin dependencia absoluta. El código es tuyo.",
    },
    {
      q: "¿Puedo cambiar de proveedor?",
      a: "No lo recomendamos, pero sí. Entregamos la página alojada en un hosting gratuito y el código fuente completo. Puedes migrar a cualquier alternativa cuando quieras. No te amarramos absolutamente nada.",
    },
    {
      q: "¿Facturan con IVA?",
      a: "Sí. Somos empresa formal. Emitimos factura con IVA desglosado. El precio que ves es + IVA.",
    },
    {
      q: "¿Puedo crear una tienda online (E-Commerce)?",
      a: "No. Este plan está diseñado para marcas y negocios que buscan aumentar su visibilidad, fortalecer su presencia digital y captar nuevos clientes. Las tiendas E-Commerce requieren funcionalidades más avanzadas, como catálogo de productos, carrito de compras, pasarelas de pago y gestión de pedidos. Si necesitas una solución de este tipo, podemos prepararte una cotización personalizada. Contáctanos para más información.",
    },
    {
      q: "¿Puedo agregar más páginas después?",
      a: "Sí. Cada landing adicional tiene un precio preferencial. Cuéntanos qué necesitas y te damos una cotización cerrada.",
    },
    {
      q: "¿Cómo empezamos?",
      a: "Escríbenos por WhatsApp o email. En menos de 24 horas coordinamos el kickoff y comenzamos el proceso.",
    },
  ],
};

// ─── Sticky CTA ────────────────────────────────────────────────────
export const LANDING_STICKY_CTA = {
  title: "Landing Page GluonEX",
  subtitle: "$119.990 + IVA · Entrega en 7-10 días hábiles",
  button: "Contratar →",
  href: createWhatsAppUrl(PRICING_WHATSAPP_MSG),
};
