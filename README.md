# GlückskeksNinja – Relaunch

Relaunch der Website glueckskeksninja.de mit modernem Tech-Stack und SEO/GEO-Optimierung.

## Technologie-Empfehlung

**Astro** wurde gewählt, weil:

- **Statisches HTML** – maximale Performance, keine Client-JavaScript-Last
- **SEO-freundlich** – vorgerendertes HTML, semantische Struktur
- **Core Web Vitals** – schnelle Ladezeiten, geringe CLS
- **GEO/AIVO-ready** – strukturierte Daten, citation-ready Content
- **Einfache Wartung** – Komponenten, klares Projekt-Layout

## Umsetzung der SEO/GEO-Empfehlungen

| Empfehlung | Umsetzung |
|------------|-----------|
| Meta-Titel & Description | Pro Seite optimiert in `SeoHead.astro` |
| Schema-Markup | Organization, WebSite, FAQPage, BreadcrumbList, ContactPage, Course |
| robots.txt | Erlaubt alle Crawler inkl. GPTBot, PerplexityBot |
| Sitemap | Statische `sitemap.xml` in `public/` |
| Canonical URLs | Jede Seite mit canonical Link |
| AI-Crawler | Nicht blockiert (Standard: Allow) |
| Semantisches HTML | article, section, nav, role-Attribute |

## Starten

```bash
npm install
npm run dev
```

Öffne http://localhost:4321

## Build

```bash
npm run build
```

Output in `dist/`

## Projektstruktur

```
src/
├── components/     # Header, Footer, SeoHead
├── layouts/        # BaseLayout
├── pages/          # Alle Seiten
├── styles/         # Globales CSS (Corporate Design)
public/
├── robots.txt      # Crawler-Regeln
├── favicon.svg
```
