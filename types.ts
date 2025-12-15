export type GridSize = 3 | 4 | 5 | 6 | 8 | 10;

export interface AppState {
  imageSrc: string | null;
  imageElement: HTMLImageElement | null;
  gridSize: GridSize;
  fps: number;
  isPlaying: boolean;
  currentFrame: number;
}

export interface AnimationConfig {
  gridSize: GridSize;
  fps: number;
}