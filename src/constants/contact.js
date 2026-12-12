export const WHATSAPP_NUMBER = '972526316060';

export const WHATSAPP_MESSAGES = {
    general: 'היי, הגעתי מהאתר ואני מעוניין לדעת עוד על אבחון ראשוני עד הבית',
    blog: 'היי, הגעתי מהבלוג ואני מעוניין לדעת עוד על אבחון ראשוני עד הבית',
};

export function getWhatsAppLink(messageKey = 'general') {
    const message = WHATSAPP_MESSAGES[messageKey] || WHATSAPP_MESSAGES.general;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
