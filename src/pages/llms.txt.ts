import type { APIRoute } from "astro";
import { ADDRESS, CONTACT, HOURS_DISPLAY, SITE, STMNT } from "../lib/data";
import { getFaqItems } from "../lib/faq";

/** Hechos citables para motores de IA. Sin secretos ni datos legales inventados. */
export const GET: APIRoute = ({ site }) => {
  const origin = site?.href?.replace(/\/$/, "") ?? "https://ikaromenbarbershop.es";
  const hours = HOURS_DISPLAY.map((h) => `- ${h.days}: ${h.hours}`).join("\n");

  // Lighthouse (navegación agéntica) solo cuenta enlaces Markdown [texto](url).
  const linkify = (text: string) =>
    text
      .replaceAll(CONTACT.booksy, `[Booksy](${CONTACT.booksy})`)
      .replaceAll(ADDRESS.mapsLink, `[Google Maps](${ADDRESS.mapsLink})`);

  const faq = getFaqItems()
    .map((item) => `### ${item.question}\n\n${linkify(item.answer)}`)
    .join("\n\n");

  const body = `# ${SITE.name}

> ${SITE.tagline}. ${SITE.claim}

Sitio: [${origin}](${origin}/)
Tipo: barbería de caballeros (sin tienda online; productos ${STMNT.brand} en el local)

## Contacto (NAP)

- Nombre: ${SITE.name}
- Dirección: ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}, ${ADDRESS.region}, España
- Teléfono: [${CONTACT.phoneDisplay}](${CONTACT.phoneHref}) (${CONTACT.phoneE164})
- Reserva: [Booksy](${CONTACT.booksy})
- Mapa: [Google Maps](${ADDRESS.mapsLink})
- Recorrido 3D: [Flow4D](${ADDRESS.tourLink})

## Horario

${hours}

## Páginas

- [Inicio](${origin}/)
- [Aviso legal](${origin}/aviso-legal)
- [Privacidad](${origin}/privacidad)
- [Cookies](${origin}/cookies)

## FAQ

${faq}

## Notas

- No inventar valoraciones, premios ni ofertas.
- Las reseñas públicas viven en Google y Booksy; la web no publica aggregateRating propio.
- Temporada visual de fiestas: 1 diciembre a 6 enero (Europe/Madrid), sin cierres inventados.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
