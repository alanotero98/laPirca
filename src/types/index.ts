/**
 * La Pirca — Contratos de datos
 *
 * Tipos que describen el contenido del sitio. La forma está pensada para
 * mapear de cerca lo que entregará WordPress Headless (WP REST API / WPGraphQL)
 * en una etapa futura, sin acoplar la maqueta al backend.
 *
 * Regla: los componentes consumen estos tipos; nunca datos crudos de la API.
 */

/* -------------------------------------------------------------------------- */
/* Primitivos y utilidades                                                    */
/* -------------------------------------------------------------------------- */

export type ID = number | string;

/** Identificador semántico usado para anclas y slugs de ruta. */
export type Slug = string;

export type ISODateString = string;

export interface ImageAsset {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Texto de pie de foto editorial, opcional. */
  caption?: string;
}

export interface Space {
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface Link {
  label: string;
  href: string;
  /** Indica si el enlace abre en una pestaña externa. */
  external?: boolean;
}

/* -------------------------------------------------------------------------- */
/* Configuración global del sitio                                             */
/* -------------------------------------------------------------------------- */

export interface SocialLink extends Link {
  platform:
    | "instagram"
    | "facebook"
    | "youtube"
    | "tiktok"
    | "spotify"
    | "whatsapp";
}

export interface ContactInfo {
  email?: string;
  phone?: string;
  whatsapp?: string;
}

export interface Address {
  street?: string;
  city: string;
  province: string;
  country: string;
  postalCode?: string;
}

export interface OpeningHours {
  /** Etiqueta legible del rango, p. ej. "Miércoles a domingos". */
  days: string;
  /** Horario en formato libre, p. ej. "19:00 – 02:00". */
  hours: string;
}

export interface SiteSettings {
  name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  logo?: ImageAsset;
  contact?: ContactInfo;
  address?: Address;
  openingHours?: OpeningHours[];
  social?: SocialLink[];
}

/* -------------------------------------------------------------------------- */
/* Navegación                                                                 */
/* -------------------------------------------------------------------------- */

export interface NavItem extends Link {
  children?: NavItem[];
  order?: number;
}

export interface MainNavigation {
  primary: NavItem[];
  secondary?: NavItem[];
}

/* -------------------------------------------------------------------------- */
/* Contenido cultural                                                         */
/* -------------------------------------------------------------------------- */

/** Evento cultural: música en vivo, muestras, ferias, lecturas, etc. */
export interface Event {
  id: ID;
  slug: Slug;
  title: string;
  excerpt: string;
  description?: string;
  date: ISODateString;
  endDate?: ISODateString;
  image?: ImageAsset;
  category?: EventCategory;
  location?: string;
  ticketUrl?: string;
  featured?: boolean;
}

export interface AgendaEvent {
  id: ID;
  slug: Slug;
  title: string;
  description: string;
  startsAt: ISODateString;
  image: string;
  imageAlt: string;
  admission?: string;
  featured?: boolean;
  status: "demo" | "scheduled" | "cancelled";
}

export type EventCategory =
  | "musica"
  | "artes-visuales"
  | "literatura"
  | "teatro"
  | "feria"
  | "otro";

/** Artista, banda o colectivo que forma parte de la programación. */
export interface Artist {
  id: ID;
  slug: Slug;
  name: string;
  discipline: string;
  bio?: string;
  image?: ImageAsset;
  links?: Link[];
}

/* -------------------------------------------------------------------------- */
/* Carta / propuesta gastronómica                                             */
/* -------------------------------------------------------------------------- */

export interface MenuItem {
  id: ID;
  name: string;
  description?: string;
  price?: number;
  currency?: string;
  tags?: string[];
  image?: ImageAsset;
  featured?: boolean;
  available?: boolean;
}

export interface MenuCategory {
  id: ID;
  slug: Slug;
  name: string;
  description?: string;
  items: MenuItem[];
}

/* -------------------------------------------------------------------------- */
/* Contenido editorial genérico                                               */
/* -------------------------------------------------------------------------- */

export interface Page {
  id: ID;
  slug: Slug;
  title: string;
  excerpt?: string;
  content?: string;
  image?: ImageAsset;
  updatedAt?: ISODateString;
}

/* -------------------------------------------------------------------------- */
/* SEO / metadatos de página                                                  */
/* -------------------------------------------------------------------------- */

export interface SeoMeta {
  title: string;
  description?: string;
  image?: ImageAsset;
  canonical?: string;
  noindex?: boolean;
}
