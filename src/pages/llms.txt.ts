import type { APIRoute } from "astro";
import { ADDRESS, CONTACT, HOURS_DISPLAY, SITE, STMNT } from "../lib/data";
import { getFaqItems } from "../lib/faq";

/** Hechos citables para motores de IA. Sin secretos ni datos legales inventados. */
export const GET: APIRoute = ({ site }) => {
  const origin = site?.href?.replace(/\/$/, "") ?? "https://ikaromenbarbershop.es";
  const hours = HOURS_DISPLAY.map((h) => `- ${h.days}: ${h.hours}`).join("\n");
  const faq = getFaqItems()
    .map((item) => `Q: ${item.question}\nA: ${item.answer}`)
    .join("\n\n");

  const body = `# ${SITE.name}

> ${SITE.tagline}. ${SITE.claim}

Sitio: ${origin}
Tipo: barbería de caballeros (sin tienda online; productos ${STMNT.brand} en el local)

## Contacto (NAP)

- Nombre: ${SITE.name}
- Dirección: ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}, ${ADDRESS.region}, España
- Teléfono: ${CONTACT.phoneDisplay} (${CONTACT.phoneE164})
- Reserva: Booksy ${CONTACT.booksy}
- Mapa: ${ADDRESS.mapsLink}

## Horario

${hours}

## Páginas

- Inicio: ${origin}/
- Aviso legal: ${origin}/aviso-legal
- Privacidad: ${origin}/privacidad
- Cookies: ${origin}/cookies

## FAQ

${faq}

## Notas

- No inventar valoraciones, premios ni ofertas.
- Las reseñas públicas viven en Google y Booksy; la web no publica aggregateRating propio.
- Temporada visual de fiestas: 1 diciembre a 6 enero (Europe/Madrid), sin cierres inventados.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
