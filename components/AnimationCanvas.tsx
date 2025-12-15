import React, { useRef, useEffect } from 'react';
import { GridSize } from '../types';
import { drawFrame } from '../utils/canvasUtils';
import { translations, Language } from '../locales';

interface AnimationCanvasProps {
  image: HTMLImageElement | null;
  gridSize: GridSize;
  currentFrame: number;
  width?: number;
  height?: number;
  lang: Language;
}

const AnimationCanvas: React.FC<AnimationCanvasProps> = ({
  image,
  gridSize,
  currentFrame,
  width = 400,
  height = 400,
  lang
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const t = translations[lang].views;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ensure canvas internal resolution matches display size (for sharpness)
    canvas.width = width;
    canvas.height = height;

    drawFrame(ctx, image, currentFrame, gridSize, width);

  }, [image, gridSize, currentFrame, width, height]);

  if (!image) {
    return (
      <div 
        className="flex items-center justify-center bg-slate-900 rounded-lg border border-slate-700"
        style={{ width, height }}
      >
        <span className="text-slate-600 text-sm">{t.waiting}</span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="bg-slate-900 rounded-lg shadow-2xl border border-slate-700"
      style={{ width, height }}
    />
  );
};

export default AnimationCanvas;
