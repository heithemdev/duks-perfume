import type { ComponentType, CSSProperties } from "react";

export type ProductId = "barbajani" | "taghit";
export type DeliveryType = "home" | "desk";
export type OrderAnimationState = "idle" | "closing" | "done";
export type ViewMode = "desktop" | "mobile";

export type OrderStageStyle = CSSProperties & {
  "--order-left": string;
  "--order-top": string;
  "--order-width": string;
};

export type Product = {
  id: ProductId;
  name: string;
  unitPrice: number;
  price: string;
  headline: string;
  description: string;
  cta: string;
  noteImage: string;
  notes: Array<{
    stage: "top" | "heart" | "base";
    label: string;
    caption: string;
    ingredients: string[];
  }>;
  image: string;
  alt: string;
  imageClassName: string;
  activeTilt: string;
  inactiveShift: string;
  glowClassName: string;
  shadow: string;
};

export type SocialItem = {
  label: string;
  Icon: ComponentType;
};
