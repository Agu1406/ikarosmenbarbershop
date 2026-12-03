/**
 * FAQ en texto plano para UI y JSON-LD FAQPage. Precios/horario/contacto desde data.ts.
 */
import {
  ADDRESS,
  AMENITIES,
  CONTACT,
  HOURS_DISPLAY,
  SERVICE_GROUPS,
  STMNT,
} from "./data";

export type FaqItem = {
  question: string;
  answer: string;
};

const services = SERVICE_GROUPS.flatMap((group) => group.items);

function service(name: string) {
  const found = services.find((item) => item.name === name);
  if (!found) throw new Error(`FAQ: servicio no encontrado en data.ts: ${name}`);
  return found;
}

/** Preguntas y respuestas citables (sin HTML). */
export function getFaqItems(): FaqItem[] {
  const corte = service("Lavar, cortar y peinar");
  const joven = service("Corte joven hasta 21 años");
  const nino = service("Corte de niño hasta 7 años");
  const veterano = service("Corte veterano desde 65 años");
  const corteBarba = service("Lavar, cortar y arreglo de barba");
  const afeitado = service("Afeitado tradicional");
  const hasParking = AMENITIES.includes("Plaza de aparcamiento");
  const hasCards = AMENITIES.includes("Tarjetas de crédito");

  const hours = HOURS_DISPLAY.map((h) => `${h.days}: ${h.hours}`).join(". ");

  const items: FaqItem[] = [
    {
      question: "¿Cuánto cuesta un corte de pelo?",
      answer: `El corte con lavado y peinado cuesta ${corte.price}. Jóvenes hasta 21 años, ${joven.price}. Niños hasta 7 años, ${nino.price}. A partir de 65 años, ${veterano.price}. La carta completa está en Servicios y precios.`,
    },
    {
      question: "¿Cómo reservo cita?",
      answer: `Reserva en Booksy (${CONTACT.booksy}), eliges el servicio y la hora. También puedes llamar al ${CONTACT.phoneDisplay}.`,
    },
    {
      question: "¿Cuál es el horario?",
      answer: `${hours}.`,
    },
    {
      question: "¿Cuánto dura el corte con barba?",
      answer: `«${corteBarba.name}» dura ${corteBarba.duration} y cuesta ${corteBarba.price}. El afeitado tradicional dura ${afeitado.duration} y cuesta ${afeitado.price}.`,
    },
    {
      question: "¿Dónde estáis y se puede aparcar?",
      answer: `Estamos en ${ADDRESS.street}, ${ADDRESS.postalCode} ${ADDRESS.city}.${hasParking ? " Hay plaza de aparcamiento." : ""} Ver en Google Maps: ${ADDRESS.mapsLink}.`,
    },
  ];

  if (hasCards) {
    items.push({
      question: "¿Puedo pagar con tarjeta?",
      answer: "Sí. Se puede pagar con tarjeta.",
    });
  }

  items.push({
    question: "¿Vendéis productos?",
    answer: `Sí. En el local hay afeitado, champú, barba y peinado ${STMNT.brand}. Precios y modo de uso están en Productos ${STMNT.brand}. Si quieres que te apartemos uno, llama al ${CONTACT.phoneDisplay}.`,
  });

  return items;
}

export function faqPageJsonLd(pageUrl: string) {
  return {
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    mainEntity: getFaqItems().map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
