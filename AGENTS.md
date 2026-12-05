# AGENTS.md — Reglas del proyecto La Pirca

Guía de trabajo para cualquier persona o agente que contribuya a este repositorio.
Leer antes de tocar código.

## 1. Contexto

La Pirca es un restobar cultural argentino. Este repositorio es la **maqueta
frontend**, preparada para una **futura integración con WordPress Headless**
(vía WP REST API o WPGraphQL).

Estado actual: **solo infraestructura**. No hay secciones visuales terminadas.

## 2. Stack (no negociable)

- **Astro** con `output: "static"`.
- **TypeScript** en modo `strict`.
- **CSS nativo** (sin frameworks). Tokens en `src/styles/tokens.css`.
- **Sin dependencias adicionales** de UI.

Prohibido salvo pedido explícito:

- React, Vue, Svelte, Solid, Preact u otras islas de framework.
- Tailwind, Bootstrap, Sass, CSS-in-JS.
- Librerías de animación externas.
- Backend, APIs, base de datos o sistema de reservas.

## 3. Arquitectura de carpetas

```
src/
├── components/   Componentes Astro reutilizables (UI presentacional)
├── layouts/      Plantillas de página (BaseLayout.astro)
├── pages/        Rutas del sitio (file-based routing)
├── styles/       tokens.css + global.css
├── types/        Contratos de datos TypeScript
├── data/         Datos locales / mocks (futuro: adaptadores de WP)
├── lib/          Lógica auxiliar y adaptadores (futuro: cliente WordPress)
├── utils/        Funciones puras y helpers
└── assets/       Recursos procesados por Astro (imágenes, fuentes)
public/           Recursos estáticos servidos tal cual
```

Reglas de ubicación:

- Componentes reutilizables → `src/components`.
- Solo `src/pages` genera rutas.
- Nada de lógica de datos embebida en componentes de presentación.
- Adaptadores de WordPress irán en `src/lib` y devolverán los tipos de `src/types`.

## 4. Convenciones de código

### Componentes Astro

- PascalCase para el archivo: `Container.astro`.
- Props tipadas con una interfaz `Props` en el frontmatter.
- Estilos **scoped** dentro del componente (`<style>`).
- Sin comentarios innecesarios; nombres autoexplicativos.

### TypeScript

- Tipos y contratos centralizados en `src/types/index.ts`.
- Preferir `interface` para objetos y `type` para uniones.
- Prohibido `any`. Usar `unknown` y estrechar el tipo.
- Importar tipos con `import type`.

### Aliases

- Usar siempre `@/` → `src/` (ej. `@/components/Container.astro`).
- Evitar rutas relativas largas (`../../`).

### CSS

- **Todos** los valores visuales salen de tokens (`var(--...)`).
  No hardcodear colores, tamaños ni espaciados.
- Metodología tipo BEM ligera para clases de bloque: `.card`, `.card__title`,
  `.card--featured`.
- Preferir propiedades lógicas (`margin-inline`, `padding-block`).
- Utilidades globales con prefijo `u-` (ej. `u-visually-hidden`).
- Mobile-first; responsive con `clamp()` y media queries cuando haga falta.

## 5. Identidad visual

- Paleta: **crema** (fondo), **verde oscuro** (tinta/estructura),
  **terracota** (acento).
- Tipografía con contraste: **serif editorial** para títulos y
  **sans serif pesada** para labels/UI.
- Tono editorial, cultural y artesanal. Sin estética genérica de plantilla.

## 6. Accesibilidad

- HTML semántico (`main`, `section`, `nav`, `article`).
- Una sola `<h1>` por página; jerarquía de encabezados correcta.
- Todo control interactivo debe ser operable por teclado y visible en foco.
- Imágenes con `alt` significativo (o `alt=""` si son decorativas).
- Respetar `prefers-reduced-motion`.
- Contraste de texto conforme a WCAG AA.

## 7. Contenido y datos

- Los componentes no conocen la forma de la API de WordPress: reciben los tipos
  de `src/types`.
- Usar mocks tipados en `src/data` mientras no exista backend.
- Preparar la forma de los datos para un mapeo directo desde WP.

## 8. Flujo de trabajo

```bash
npm install      # instalar dependencias
npm run dev      # servidor de desarrollo
npm run check    # type-check (astro check)
npm run build    # type-check + build de producción
npm run preview  # previsualizar el build
```

Antes de dar una tarea por terminada: `npm run build` debe pasar sin errores ni
warnings de tipos.

## 9. Reglas de alcance

- No adelantar secciones visuales (Header, Hero, etc.) sin pedido explícito.
- No instalar dependencias sin justificación y aprobación.
- No integrar WordPress ni servicios externos hasta la etapa correspondiente.
- Cambios chicos, enfocados y verificables.
