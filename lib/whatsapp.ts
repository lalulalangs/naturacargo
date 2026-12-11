export const WHATSAPP_NUMBER = "628123721237";

/** Builds a WhatsApp click-to-chat URL with a pre-filled contextual message. */
export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
