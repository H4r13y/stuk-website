# StuK Design System

Die gemeinsame CSS-Design-Sprache für alle StuK-Projekte. Reines, framework-unabhängiges CSS – nutzbar in Nuxt, Vite/React, plain HTML oder jedem anderen Setup.

> **Kanonische Quelle.** Dieser Ordner (`stuk-nuxt-app/assets/stuk-design/`) ist die Single Source of Truth. Die StuK-Website bindet ihn direkt über `nuxt.config.ts` ein (`css: ['~/assets/stuk-design/index.css']`). Andere Repos übernehmen das Design-System, indem sie diesen Ordner kopieren (oder ihn später als Git-Submodule / npm-Paket einbinden).

Extrahiert aus dem ehemaligen `assets/css/stuk-theme.css` + `date-badge.css` und in saubere Schichten zerlegt.

## Dateien

| Datei            | Inhalt                                                                    |
| ---------------- | ------------------------------------------------------------------------- |
| `tokens.css`     | **Single Source of Truth** – alle CSS-Variablen (Farben, Flächen, Typo …) |
| `base.css`       | Reset + Grundelemente (`body`, `h1–h3`, `a`, `.sub`)                      |
| `layout.css`     | Seitengerüst: `.container`, `.bg`, Header/Navigation, Footer, Bottom-Nav  |
| `components.css` | UI-Primitive: `.btn`, `.chip`, `.panel`, `.card`, `.badge`, Formulare …   |
| `index.css`      | Bindet alles in korrekter Reihenfolge ein                                 |

## Einbinden

### Nuxt

Ordner ins Projekt kopieren (oder als Git-Submodule), dann in `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  css: ['~/assets/stuk-design/index.css'],
  app: { head: { meta: [{ name: 'color-scheme', content: 'dark' }] } },
})
```

### Vite / React

```ts
// main.ts / main.tsx
import 'stuk-design/index.css'
```

### Plain HTML

```html
<link rel="stylesheet" href="/stuk-design/index.css" />
```

Nur die Tokens (z.B. um darauf ein eigenes Theme zu bauen):

```css
@import 'stuk-design/tokens.css';
```

## Design-Tokens

Die Variablennamen **sind** die Design-Sprache – jedes Repo verwendet exakt dieselben Namen, dadurch bleibt das Erscheinungsbild einheitlich.

### Marke

| Token                  | Wert      | Verwendung                 |
| ---------------------- | --------- | -------------------------- |
| `--brand-red`          | `#bc2b25` | Primärfarbe                |
| `--brand-red-strong`   | `#a02f2a` | Hover / aktiv (dunkler)    |
| `--brand-blue`         | `#243a5c` | Sekundärfarbe              |
| `--brand-blue-accent`  | `#21304d` | aktive Chips / Highlights  |
| `--grad`               | `linear-gradient(135deg, …)` | Primär-Buttons |

### Flächen & Text

| Token          | Wert        | | Token           | Wert        |
| -------------- | ----------- |-| --------------- | ----------- |
| `--bg`         | `#0a0b0d`   | | `--text`        | `#eaecee`   |
| `--surface`    | `#0f1114`   | | `--text-strong` | `#ffffff`   |
| `--surface-2`  | `#0f1013`   | | `--text-muted`  | `#a7abb2`   |
| `--surface-3`  | `#16181f`   | | `--text-dim`    | `#cfd3d9`   |
| `--surface-4`  | `#171a22`   | | `--error`       | `#e5484d`   |

### Rahmen, Radien, Schatten

| Token              | Wert                    | | Token           | Wert     |
| ------------------ | ----------------------- |-| --------------- | -------- |
| `--border`         | `#262932`               | | `--radius`      | `16px`   |
| `--border-hairline`| `rgba(255,255,255,.08)` | | `--radius-md`   | `12px`   |
| `--border-soft`    | `rgba(255,255,255,.10)` | | `--radius-sm`   | `10px`   |
| `--border-strong`  | `rgba(255,255,255,.13)` | | `--radius-pill` | `999px`  |
| `--border-input`   | `rgba(255,255,255,.16)` | | `--shadow`      | tiefer Schatten |

### Typografie & Layout

| Token              | Wert                               |
| ------------------ | ---------------------------------- |
| `--font-sans`      | `system-ui, …`                     |
| `--font-size`      | `16px`                             |
| `--line-height`    | `1.6`                              |
| `--container`      | `1220px`                           |
| `--container-pad`  | `24px`                             |
| `--header-h`       | `72px`                             |

## Komponenten (Klassen)

| Klasse                        | Element                                             |
| ----------------------------- | --------------------------------------------------- |
| `.btn` / `.ghost` / `.primary` / `.sm` | Buttons (Verlauf / transparent / solid / klein) |
| `.chip` + `[data-active]`     | Filter-/Tag-Chips                                   |
| `.panel`                      | Glas-Panel mit Blur                                 |
| `.card` + `[data-variant=0–3]`| Karte mit rotierenden Verlaufs-Hintergründen        |
| `.badge` + `.dot`             | Pill-Badge mit Leuchtpunkt                          |
| `.date-badge` (`b` / `small`) | Datums-Badge                                        |
| `.form` / `.row` / `.input`   | Formular-Grid + Felder                              |
| `.gallery` / `.ph`            | Bild-Grid + Platzhalter                             |
| `dialog.lightbox`             | Lightbox                                            |
| `.container`                  | zentrierter Inhalts-Container                       |
| `.site-header` + `nav.primary`| fixierte Kopf-Navigation                            |
| `.has-bottom-nav`             | aktiviert Bottom-Nav auf Mobile                     |

## Anpassen pro Repo

Variablen überschreibst du **nach** dem Import – ganz ohne die Quelldateien zu ändern:

```css
@import 'stuk-design/index.css';

:root {
  /* z.B. anderes Hintergrundbild oder keins */
  --bg-image: url('/mein-hintergrund.png');
  /* --bg-image: none; */

  /* engere Inhaltsbreite */
  --container: 1100px;
}
```

## Hinweise

- **Dark-Theme:** Das System ist dunkel (`color-scheme: dark`). Setze das `color-scheme`-Meta-Tag wie oben.
- **`--error`:** War im Ursprungs-Repo referenziert, aber nie definiert – hier ist sie als Token ergänzt.
- **Header-Offset:** `layout.css` setzt `body { padding-top: var(--header-h) }` für den fixierten Header. Repos ohne Header können das überschreiben.
- **Hintergrundbild:** `--bg-image` zeigt per Default auf `/background.png`. Datei ins `public/`-Verzeichnis legen oder Token überschreiben.
