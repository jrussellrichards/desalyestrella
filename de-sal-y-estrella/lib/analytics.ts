declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

// IDs de medición. Se pueden cambiar en Vercel (variables de entorno) sin tocar el código.
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-84W0J5FR36'
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || ''
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || ''

// Eventos que en Meta cuentan como "Contacto" (sirven para optimizar los anuncios hacia WhatsApp).
const META_CONTACT_EVENTS = new Set(['click_whatsapp', 'click_reservar', 'click_reservar_header'])

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
    // Evento recomendado de GA4 para "posible cliente": fácil de marcar como evento clave.
    if (name === 'click_whatsapp') window.gtag('event', 'generate_lead', { ...params, method: 'whatsapp' })
  }
  if (typeof window.fbq === 'function') {
    if (META_CONTACT_EVENTS.has(name)) window.fbq('track', 'Contact', params)
    else window.fbq('trackCustom', name, params)
  }
}
