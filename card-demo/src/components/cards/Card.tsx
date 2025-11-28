import React from "react";
import type { CardProps } from "./cardTypes";
import {
  cardClassMap,
  sizeClassMap,
  shapeClassMap,
  borderClassMap,
  shadowClassMap,
} from "./cardStyles";

const Card: React.FC<{ config: CardProps }> = ({ config }) => {
  const {
    title,
    subtitle,
    description,
    imageUrl,
    backgroundColor = "white",
    textColor = "black",
    size = "medium",
    shape = "rounded",
    shadow = "medium",
    border = "thin",
    hoverEffect = true,
  } = config;

  const combinedClasses = [
    cardClassMap.baseCard,
    sizeClassMap[size],
    shapeClassMap[shape],
    borderClassMap[border],
    shadowClassMap[shadow],
    hoverEffect ? "transform transition duration-300 hover:scale-105" : "",
  ].join(" ");

  return (
    <div className={combinedClasses} style={{ backgroundColor, color: textColor }}>
      {imageUrl && (
        <img src={imageUrl} alt={title} className={cardClassMap.image} />
      )}
      {title && <h3 className={cardClassMap.title}>{title}</h3>}
      {subtitle && <h4 className={cardClassMap.subtitle}>{subtitle}</h4>}
      {description && <p className={cardClassMap.description}>{description}</p>}
    </div>
  );
};

export default Card;
