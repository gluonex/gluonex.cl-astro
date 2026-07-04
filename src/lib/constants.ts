export const SITE = {
  phone: {
    raw: "56973789128",
    display: "+56 9 7378 9128",
  },
  email: "contacto@gluonex.cl",
  links: {
    linkedin: "https://www.linkedin.com/company/gluonex/",
    instagram: "https://www.instagram.com/gluonex.cl",
  },
  logo: {
    light: "/logo-texto-light.webp",
    dark: "/logo-texto-dark.webp",
    width: 159,
    height: 40,
  },
  url: "https://gluonex.cl",
  copyright: "© 2026 GLUONEX LTDA. TODOS LOS DERECHOS RESERVADOS.",
  company: "GluonEX",
} as const;

export function createWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.phone.raw}?text=${encodeURIComponent(message)}`;
}
