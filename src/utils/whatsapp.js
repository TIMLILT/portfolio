// Numéro WhatsApp utilisé par les boutons « Démarrer un projet » et le formulaire de contact
export const WHATSAPP_NUMBER = process.env.REACT_APP_WHATSAPP_NUMBER || '212611689213';

export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
