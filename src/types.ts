export type ShapeType = 'flat' | 'concave' | 'convex' | 'pressed';

export interface NeumorphismState {
  size: number;
  radius: number;
  distance: number;
  intensity: number;
  blur: number;
  shape: ShapeType;
  color: string;
}

export interface ColorPalette {
  main: string;
  light: string;
  dark: string;
}
