import { ColorPalette, ShapeType } from "../types";

/**
 * Converts a hex color to an RGB object.
 */
export const hexToRgb = (hex: string) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
};

/**
 * Converts RGB values back to a hex string.
 */
export const rgbToHex = (r: number, g: number, b: number) => {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
};

/**
 * Lightens or darkens a color by a percentage.
 */
export const colorLuminance = (hex: string, lum: number) => {
  hex = String(hex).replace(/[^0-9a-f]/gi, "");
  if (hex.length < 6) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  lum = lum || 0;

  let rgb = "#", c, i;
  for (i = 0; i < 3; i++) {
    c = parseInt(hex.substr(i * 2, 2), 16);
    c = Math.round(Math.min(Math.max(0, c + c * lum), 255)).toString(16);
    rgb += ("00" + c).substr(c.length);
  }

  return rgb;
};

/**
 * Calculates the light and dark shadows based on the base color and intensity.
 */
export const getShadowColors = (color: string, intensity: number): ColorPalette => {
  return {
    main: color,
    light: colorLuminance(color, intensity),
    dark: colorLuminance(color, -intensity)
  };
};

/**
 * Generates the box-shadow CSS string.
 */
export const generateBoxShadow = (
  distance: number,
  blur: number,
  lightColor: string,
  darkColor: string,
  shape: ShapeType
): string => {
  if (shape === 'pressed') {
    return `inset ${distance}px ${distance}px ${blur}px ${darkColor}, inset -${distance}px -${distance}px ${blur}px ${lightColor}`;
  }
  return `${distance}px ${distance}px ${blur}px ${darkColor}, -${distance}px -${distance}px ${blur}px ${lightColor}`;
};

/**
 * Generates the background gradient based on the shape.
 */
export const generateBackground = (color: string, shape: ShapeType): string => {
  const light = colorLuminance(color, 0.07);
  const dark = colorLuminance(color, -0.1);

  switch (shape) {
    case 'concave':
      return `linear-gradient(145deg, ${dark}, ${light})`;
    case 'convex':
      return `linear-gradient(145deg, ${light}, ${dark})`;
    default:
      return color;
  }
};
