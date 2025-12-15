import { GridSize } from '../types';

export const drawGridOverlay = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  gridSize: GridSize,
  highlightIndex: number = -1
) => {
  const cellW = width / gridSize;
  const cellH = height / gridSize;

  ctx.strokeStyle = 'rgba(99, 102, 241, 0.5)'; // Indigo-500 with opacity
  ctx.lineWidth = 1;

  // Draw Grid Lines
  for (let i = 1; i < gridSize; i++) {
    // Vertical
    ctx.beginPath();
    ctx.moveTo(i * cellW, 0);
    ctx.lineTo(i * cellW, height);
    ctx.stroke();

    // Horizontal
    ctx.beginPath();
    ctx.moveTo(0, i * cellH);
    ctx.lineTo(width, i * cellH);
    ctx.stroke();
  }

  // Draw Border
  ctx.strokeRect(0, 0, width, height);

  // Draw Cell Numbers (Optional for debug/clarity) & Highlight active cell
  ctx.font = `${Math.max(10, width / 20)}px monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let row = 0; row < gridSize; row++) {
    for (let col = 0; col < gridSize; col++) {
      const index = row * gridSize + col;
      const x = col * cellW;
      const y = row * cellH;

      if (index === highlightIndex) {
        ctx.fillStyle = 'rgba(99, 102, 241, 0.4)';
        ctx.fillRect(x, y, cellW, cellH);
      }
      
      // Draw index number faintly
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.fillText(`${index + 1}`, x + cellW / 2, y + cellH / 2);
    }
  }
};

export const drawFrame = (
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  frameIndex: number,
  gridSize: GridSize,
  canvasSize: number
) => {
  const totalFrames = gridSize * gridSize;
  const safeIndex = frameIndex % totalFrames;
  
  const col = safeIndex % gridSize;
  const row = Math.floor(safeIndex / gridSize);

  // 1. Calculate precise floating-point dimensions per cell
  const cellW = image.naturalWidth / gridSize;
  const cellH = image.naturalHeight / gridSize;
  
  // 2. Calculate precise starting position
  const srcX = col * cellW;
  const srcY = row * cellH;

  // 3. INSET STRATEGY:
  // Shrink the source rectangle by a small fraction (e.g., 0.5px) towards the center.
  // This avoids sampling the sub-pixel "seam" between cells which causes:
  // - Jitter (by sampling the neighbor)
  // - Black lines (by sampling the background)
  const inset = 0.5;

  // Disable smoothing for sharp pixel art preview
  ctx.imageSmoothingEnabled = false;
  (ctx as any).mozImageSmoothingEnabled = false;
  (ctx as any).webkitImageSmoothingEnabled = false;
  (ctx as any).msImageSmoothingEnabled = false;

  // Clear canvas
  ctx.clearRect(0, 0, canvasSize, canvasSize);

  // Draw specific slice with inset
  ctx.drawImage(
    image,
    srcX + inset,
    srcY + inset,
    cellW - (inset * 2),
    cellH - (inset * 2), // Source rectangle (shrunk)
    0,
    0,
    canvasSize,
    canvasSize // Destination rectangle (fill canvas)
  );
};