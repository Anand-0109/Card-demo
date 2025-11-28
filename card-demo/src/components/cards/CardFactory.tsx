import type { CardProps } from "./cardTypes";
import {
  cardStyles,
  sizeStyles,
  shapeStyles,
  shadowStyles,
  borderStyles,
} from "./cardStyles";

const DEFAULTS = {
  size: "medium",
  shape: "rounded",
  shadow: "small",
  border: "thin",
} as const;

class TailwindBuilder {
  private classes: string[] = [cardStyles.baseCard];

  applyStyle<T extends string>(
    styleMap: Record<T, string>,
    value: T | undefined,
    defaultValue: T
  ): this {
    const styleValue = value || defaultValue;
    const selectedClass = styleMap[styleValue];
    if (selectedClass) {
      this.classes.push(selectedClass);
    } else {
      console.warn(
        `Invalid style value "${styleValue}". Using default "${defaultValue}".`
      );
      this.classes.push(styleMap[defaultValue]);
    }
    return this;
  }

  applyCustom(classNames: string): this {
    if (classNames.trim()) this.classes.push(classNames);
    return this;
  }

  build(): string {
    return this.classes.join(" ").trim();
  }

  reset(): this {
    this.classes = [cardStyles.baseCard];
    return this;
  }
}

export class CardFactory {
  private static builder = new TailwindBuilder();

  static createCard(props: CardProps): string {
    const { size, shape, shadow, border, hoverEffect } = props;

    const className = this.builder
      .reset()
      .applyStyle(sizeStyles, size, DEFAULTS.size)
      .applyStyle(shapeStyles, shape, DEFAULTS.shape)
      .applyStyle(shadowStyles, shadow, DEFAULTS.shadow)
      .applyStyle(borderStyles, border, DEFAULTS.border)
      .applyCustom(hoverEffect ? "transform transition duration-300 hover:scale-105" : "")
      .build();

    return className;
  }

  static generateAriaLabel(props: CardProps): string {
    const parts: string[] = [];
    if (props.size) parts.push(props.size);
    if (props.shape) parts.push(props.shape);
    if (props.shadow) parts.push(props.shadow);
    return parts.length > 0 ? `${parts.join(" ")} card` : "card";
  }

  static getAvailableOptions<T extends string>(styleMap: Record<T, string>): T[] {
    return Object.keys(styleMap) as T[];
  }

  static getAvailableSizes() {
    return this.getAvailableOptions(sizeStyles);
  }

  static getAvailableShapes() {
    return this.getAvailableOptions(shapeStyles);
  }

  static getAvailableShadows() {
    return this.getAvailableOptions(shadowStyles);
  }

  static getAvailableBorders() {
    return this.getAvailableOptions(borderStyles);
  }
}
