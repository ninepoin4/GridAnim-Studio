import { GridSize } from '../types';

export const generateStrip = (
  image: HTMLImageElement,
  gridSize: GridSize,
  targetSize: number,
  frameLimit: number
) => {
  const totalPossibleFrames = gridSize * gridSize;
  const actualLimit = Math.min(frameLimit, totalPossibleFrames);
  
  const canvas = document.createElement('canvas');
  
  // Horizontal Strip Dimensions: Width = targetSize * actualLimit, Height = targetSize
  canvas.width = targetSize * actualLimit;
  canvas.height = targetSize;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Use crisp edges for resizing if user wants pixel art style
  ctx.imageSmoothingEnabled = false;
  (ctx as any).mozImageSmoothingEnabled = false;
  (ctx as any).webkitImageSmoothingEnabled = false;
  (ctx as any).msImageSmoothingEnabled = false;

  // Precise Float Metrics
  const srcCellW = image.naturalWidth / gridSize;
  const srcCellH = image.naturalHeight / gridSize;
  
  // Inset to prevent bleeding
  const inset = 0.5;

  for (let i = 0; i < actualLimit; i++) {
    const col = i % gridSize;
    const row = Math.floor(i / gridSize);
    
    // Calculate PRECISE source coordinates
    const srcX = col * srcCellW;
    const srcY = row * srcCellH;
    
    const destX = i * targetSize;
    
    ctx.drawImage(
      image,
      srcX + inset,
      srcY + inset,
      srcCellW - (inset * 2),
      srcCellH - (inset * 2),
      destX,
      0,
      targetSize,
      targetSize
    );
  }
  
  // Trigger Download
  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = `strip-h-${targetSize}px-${gridSize}x${gridSize}-limit${actualLimit}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};