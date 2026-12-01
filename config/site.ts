// Single source of truth for site URLs, contact details, and social links.
// Swap SITE_URL via NEXT_PUBLIC_SITE_URL env var when moving to a custom domain.

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://modentaldesigner.vercel.app").replace(/\/$/, "");

const WHATSAPP_NUMBER = "201123427740";
const WHATSAPP_QR_FALLBACK = "https://wa.me/qr/XUCW7NNQXMQ7A1";

function whatsappLink(message: string): string {
  if (WHATSAPP_NUMBER) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
  return WHATSAPP_QR_FALLBACK;
}

export const SITE = {
  url: SITE_URL,
  name: "MO Dental Design",
  ownerName: "Dr. Mohamed Osama",
  email: "mohamedosama0151@gmail.com",
  whatsapp: {
    number: WHATSAPP_NUMBER,
    defaultMessage: "Hi Dr. Mohamed, I'd like to send a case.",
    get url() {
      return whatsappLink(this.defaultMessage);
    },
    link: whatsappLink,
  },
  social: {
    instagram: "https://www.instagram.com/drmo.dental.designer/",
    linkedin: "https://www.linkedin.com/in/dr-mohamed-osama-45534b257",
    // TODO(Dr. Mohamed): confirm Fiverr profile URL.
    fiverr: "",
    facebook: "https://www.facebook.com/profile.php?id=61586736360825",
  },
} as const;
