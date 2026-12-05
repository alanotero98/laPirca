export interface CartaVariant {
  name: string;
  price: number;
  order?: number;
  available?: boolean;
  needsReview?: boolean;
}

export interface CartaProduct extends CartaVariant {
  id: string;
  order: number;
  description?: string;
  note?: string;
  tags?: readonly string[];
  variants?: readonly CartaVariant[];
}

interface CartaGroup {
  id: string;
  name: string;
  order: number;
  products: readonly CartaProduct[];
}

export type CartaDividerKind = "stepped" | "irregular" | "ornamental";

export interface CartaCategory extends CartaGroup {
  subtitle?: string;
  groups?: readonly CartaGroup[];
  visual: {
    background: string;
    foreground: string;
    divider?: CartaDividerKind;
  };
}
