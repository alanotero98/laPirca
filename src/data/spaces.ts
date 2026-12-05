import type { Space } from "@/types";

export const spaces: Space[] = [
  {
    number: "01",
    title: "Deck delantero",
    description: "El encuentro empieza acá.",
    image: { src: "/images/deck.png", alt: "Deck al aire libre frente a La Pirca" },
  },
  {
    number: "02",
    title: "Salón restaurante",
    description: "La mesa nos reúne.",
    image: { src: "/images/salon.jpg", alt: "Mesas en el salón interior de La Pirca" },
  },
  {
    number: "03",
    title: "Patio artístico",
    description: "La cultura encuentra su lugar.",
    image: { src: "/images/patio.png", alt: "Patio al aire libre dedicado a actividades artísticas en La Pirca" },
  },
];
