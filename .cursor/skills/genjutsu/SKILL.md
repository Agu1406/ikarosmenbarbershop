---
name: genjutsu
description: >-
  Pase final de pulido visual y QA de diseño para Ikaro Men's Barber. Usar al
  auditar UI, revisar anti-IA, contraste, responsive, temporada y coherencia con
  DESIGN.md antes de publicar. Origen: Athevon/genjutsu (design-audit), adaptado.
---

# Genjutsu / design audit (Ikaro)

Adaptado de `Athevon/genjutsu` → `skills/_jutsu/design-audit`. No ejecutes scripts Python upstream que no están en este repo.

## Antes de auditar

Leer: `DESIGN.md`, `.cursor/rules/anti-ia-vibecoded.mdc`, `.cursor/rules/design/*`, temporada en `src/lib/season.ts`.

## Checklist estático

1. **Anti-IA:** sin sombras proyectadas, glass, Inter, em dash, bento, tres cards con icono, orbes.
2. **Tokens:** solo CSS vars del proyecto (`--s1`…`--s8`, tinta/latón/crema o temporada).
3. **Tipografía:** Cormorant + Manrope; un `h1`.
4. **Movimiento:** reveal medio + temporada; `prefers-reduced-motion` oculta copos.
5. **CTAs:** cabecera + sticky móvil según `DESIGN.md`; temporada sin franja bajo la cabecera.
6. **A11y:** foco visible, teclado en menú/Booksy, contraste AA, `alt` reales.
7. **Terceros:** Maps/Booksy/YouTube solo bajo gesto (`/cookies`).
8. **De-slop adaptado:** tabla de 15 en `DESIGN.md`. No recortar `NAV` a 3, no quitar Llamar, no cambiar `--cream`.

## Verificación

```bash
npx playwright test
```

Incluir tests de temporada y axe. Anotar P0/P1/P2; no inventar “mejoras” que violen YAGNI o la ley.
