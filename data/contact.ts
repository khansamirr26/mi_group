export const WHATSAPP_NUMBER = "918109102789";
export const WHATSAPP_DEFAULT_MESSAGE = "Hello, I want more information.";

export const contact = {
  companyName: "MI Group",
  tagline: "Industrial Scrap Disposal Services",
  location: "Indore, Madhya Pradesh, India",
  phone: "+91 9179557400",
  email: "hello@yourcompany.com",
};

export function whatsappLink(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
