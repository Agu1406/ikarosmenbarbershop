---
name: seo-geo-local
description: >-
  Audita y mejora SEO on-page y GEO/AEO para Ikaro Men's Barber (Las Rozas /
  Madrid). Usar antes de publicar cambios de meta, schema, robots, llms.txt o
  FAQ. No inventar ratings ni reseñas. Ideas adaptadas de GEO optimizer (MIT);
  no requiere el CLI `geo`.
---

# SEO / GEO local — barbería

Regla hermana: `.cursor/rules/seo/seo-geo-barberia.mdc`. Upstream de referencia (opcional): `UPSTREAM-geo-optimizer.SKILL.md`.

## Objetivo

Que buscadores y motores de IA citen hechos reales: nombre, dirección Severo Ochoa 8 Loc 6, Las Rozas, teléfono, horario, Booksy, precios desde `data.ts`.

## Auditoría manual (sin CLI externo)

1. **Crawl:** `robots.txt` Allow + Sitemap; 404 `noindex`; legales indexables si aplica.
2. **Meta:** title/description por página; OG alineado (no solo `SITE.claim` genérico en legales).
3. **Schema:** `BarberShop` en home con address, geo, teléfono, openingHours, `sameAs`. Sin `aggregateRating` inventado. Valorar `FAQPage` si hay FAQ reales.
4. **NAP:** idéntico en body, schema, pie.
5. **Citabilidad:** FAQ y bloques de precios/horario claros, en español.
6. **GEO:** `public/llms.txt` con hechos del negocio (sin secretos, sin legales inventados).
7. **Keywords:** barbería / corte / barba / Las Rozas / Madrid — sin stuffing ni landings vacías.

## Anti-patrones

- Schema de notas Google inventadas.
- Meta keywords spam.
- Blog o landings duplicadas sin contenido diferenciado.
- Dependencia de PyPI `geo` si el usuario no lo ha instalado: hacer la auditoría en código/HTML.

## Tras cambios

`npm run build` y smoke Playwright. Datos solo desde `CONTEXT.md` / `src/lib/data.ts`.
