export const WHATSAPP_NUMBER = '6281234567890';

export const WHATSAPP_DEFAULT_MESSAGE = 'Halo saya ingin bertanya tentang motor';

export function getWhatsAppUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
