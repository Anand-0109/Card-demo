import type { CardSize, CardShape, CardShadow, CardBorder } from "./cardTypes";

export const cardStyles = {
  baseCard:
    "p-5 m-4 text-center transition-all duration-200 ease-in-out bg-white text-gray-800",
  image: "w-full h-44 object-cover rounded-lg mb-3",
  title: "text-lg font-semibold mb-2",
  subtitle: "text-sm text-gray-500 mb-1",
  description: "text-sm text-gray-700",
};

export const sizeStyles: Record<CardSize, string> = {
  small: "w-64 p-3",
  medium: "w-80 p-5",
  large: "w-[28rem] p-7",
};

export const shapeStyles: Record<CardShape, string> = {
  rounded: "rounded-xl",
  square: "rounded-none",
  pill: "rounded-full",
};

export const borderStyles: Record<CardBorder, string> = {
  none: "border-0",
  thin: "border border-gray-300",
  thick: "border-2 border-gray-400",
  dashed: "border border-dashed border-gray-400",
};

export const shadowStyles: Record<CardShadow, string> = {
  none: "shadow-none",
  small: "shadow-sm",
  medium: "shadow-md",
  large: "shadow-lg",
};

export const cardClassMap = cardStyles;
export const sizeClassMap = sizeStyles;
export const shapeClassMap = shapeStyles;
export const borderClassMap = borderStyles;
export const shadowClassMap = shadowStyles;
