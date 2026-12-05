import type { AgendaEvent } from "@/types";

export const availableEventImages = new Set(
  Object.keys(import.meta.glob("/public/images/eventos/*.jpg", { query: "?url" }))
    .map((path) => path.slice("/public".length)),
);

const program = [
  ["sabor-social", "Sabor Social", "Clase + Social", "2026-11-30T20:30", "sabor.jpg"],
  ["noche-de-karaoke", "Noche de Karaoke", "", "2026-12-01T21:00", "karoke.jpg"],
  ["cargate-de-risa", "Cargate de Risa", "Stand Up", "2026-12-02T20:30", "stand.jpg"],
  ["piano-bar", "Piano Bar", "", "2026-12-03T21:00", "piano.jpg"],
  ["noche-tintinar", "Noche Tintinar", "Victoria Morán y dúo Puentes-Reyes", "2026-12-04T21:30", "nochetintar.jpg"],
  ["ciclo-musiquero", "Ciclo Musiquero", "Mariano Hueter", "2026-12-05T22:30", "ciclo.jpg"],
  ["karaoke-especial", "Karaoke", "Edición Especial", "2026-12-06T21:00", "karokeespecial.jpg"],
] as const;

export const events: AgendaEvent[] = program.map(([slug, title, description, date, imageFile]) => ({
  id: slug,
  slug,
  title,
  description,
  startsAt: `${date}:00-03:00`,
  image: `/images/eventos/${imageFile}`,
  imageAlt: `Imagen promocional de ${title}`,
  featured: slug === "ciclo-musiquero",
  status: "demo",
}));
