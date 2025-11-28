import type { ReactNode } from "react";

export type CardType = "default" | "profile" | "info" | "featured";
export type CardSize = "small" | "medium" | "large";
export type CardShape = "rounded" | "square" | "pill";
export type CardShadow = "none" | "small" | "medium" | "large";
export type CardBorder = "none" | "thin" | "thick" | "dashed";

export interface CardProps {
  type?: CardType;
  title?: string;
  subtitle?: string;
  description?: string;
  imageUrl?: string;
  backgroundColor?: string;
  textColor?: string;
  size?: CardSize;
  shape?: CardShape;
  shadow?: CardShadow;
  border?: CardBorder;
  hoverEffect?: boolean;
  onClick?: () => void;
  children?: ReactNode;
  className?: string;
}

/* ✅ Fix: Define CardConfig here */
export interface CardConfig extends CardProps {}

/* ✅ No error now — CardConfig is defined above */
export interface CardComponentProps {
  config: CardConfig;
  onClick?: () => void;
  className?: string;
}
