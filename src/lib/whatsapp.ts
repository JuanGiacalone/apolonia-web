/**
 * WhatsApp — única fuente de verdad del número y los mensajes precargados.
 *
 * El sitio es una landing de conversión: cada CTA abre el chat
 * (atendido por el bot) con el mensaje listo para enviar.
 * Para cambiar el número o un texto, editar acá.
 */

/** Número del bot en formato internacional, sin "+" (como pide wa.me). */
export const WA_NUMBER = "5492235833114";

export const WA_MESSAGES = {
  /** CTA general: héroe, header, botón flotante, footer. */
  general: "Hola Apolonia! 🍎 Quiero hacer un pedido.",
  pedido: "Hola Apolonia! 🛒 Quiero hacer un pedido:",
  temporada:
    "Hola Apolonia! 🍓 ¿Qué frutas y verduras están de estación esta semana y a qué precio?",
  consulta: "Hola Apolonia! 💬 Te consulto por...",
} as const;

/** Un producto puntual, desde las tarjetas de destacados. */
export function productMessage(nombre: string, precio: string, unidad: string): string {
  return `Hola Apolonia! Quiero ${nombre} (${precio}/${unidad}) 🍎 ¿Tienen disponible?`;
}

/** Arma el link de WhatsApp con el mensaje precargado. */
export function waLink(message: string = WA_MESSAGES.general): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
