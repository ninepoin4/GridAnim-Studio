import { GridSize } from '../types';
import { translations, Language } from '../locales';

// Helper to define the global GIF constructor from the loaded script
declare const GIF: any;

const WORKER_URL = 'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js';

export const generateGif = async (
  image: HTMLImageElement,
  gridSize: GridSize,
  fps: number,
  frameLimit: number,
  exportSize: number,
  useMatte: boolean,
  lang: Language,
  onStatusChange: (status: string | null) => void
): Promise<void> => {
  const t = translations[lang].gif;

  try {
    onStatusChange(t.init);

    // Fetch worker code to create a blob URL (avoids cross-origin worker issues)
    const workerBlob = await fetch(WORKER_URL).then((r) => {
        if (!r.ok) throw new Error("Failed to load GIF worker");
        return r.blob();
    });
    const workerUrl = URL.createObjectURL(workerBlob);

    const gif = new GIF({
      workers: 2,
      quality: 1, // Best quality (1 is best, 10 is default). 
      width: exportSize,
      height: exportSize,
      workerScript: workerUrl,
      // If Matte is ON, we don't want transparency in the GIF file itself
      // If Matte is OFF, we allow transparency (null defaults to auto transparent logic)
      transparent: useMatte ? null : null, 
      dither: false // IMPORTANT: Disable dithering for clean pixel art
    });

    // 1. Create a "Stage" canvas at the destination size
    const canvas = document.createElement('canvas');
    canvas.width = exportSize;
    canvas.height = exportSize;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    if (!ctx) {
      throw new Error('Failed to create canvas context');
    }

    // IMPORTANT: Disable smoothing on the destination canvas
    // We try all vendor prefixes to be absolutely sure
    ctx.imageSmoothingEnabled = false;
    (ctx as any).mozImageSmoothingEnabled = false;
    (ctx as any).webkitImageSmoothingEnabled = false;
    (ctx as any).msImageSmoothingEnabled = false;

    // 2. Calculate Precise Source Metrics
    const srcCellW = image.naturalWidth / gridSize;
    const srcCellH = image.naturalHeight / gridSize;
    
    // Inset to prevent edge bleeding
    // This removes the "black lines" caused by sampling adjacent pixels
    const inset = 0.5;

    // Ensure we don't exceed actual total frames
    const totalPossibleFrames = gridSize * gridSize;
    const actualLimit = Math.min(frameLimit, totalPossibleFrames);
    const delay = 1000 / fps;

    onStatusChange(t.render(actualLimit));

    // Draw and add frames up to the limit
    for (let i = 0; i < actualLimit; i++) {
      const col = i % gridSize;
      const row = Math.floor(i / gridSize);
      
      // Calculate PRECISE source coordinates
      const srcX = col * srcCellW;
      const srcY = row * srcCellH;

      // Clear canvas
      ctx.clearRect(0, 0, exportSize, exportSize);

      // FILL BACKGROUND IF MATTE IS ON
      // This prevents "Black Box" artifacts in players that render transparency as black
      if (useMatte) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, exportSize, exportSize);
      }
      
      ctx.drawImage(
          image,
          srcX + inset, 
          srcY + inset, 
          srcCellW - (inset * 2), 
          srcCellH - (inset * 2), // Source with Inset
          0, 0, exportSize, exportSize    // Dest: Scaled Output
      );
      
      // dispose: 0 (No disposal). 
      // Since we overwrite the entire canvas with an opaque frame (or cleared frame) every time.
      gif.addFrame(ctx, { copy: true, delay: delay, dispose: 0 });
    }

    onStatusChange(t.encode);

    gif.on('finished', (blob: Blob) => {
      onStatusChange(null);
      
      // Trigger download
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `grid-anim-${exportSize}px-${gridSize}x${gridSize}-limit${actualLimit}${useMatte ? '-white' : ''}.gif`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Cleanup
      URL.revokeObjectURL(url);
      URL.revokeObjectURL(workerUrl);
    });

    gif.on('progress', (p: number) => {
      onStatusChange(t.progress(Math.round(p * 100)));
    });

    gif.render();

  } catch (error) {
    console.error('GIF Export Error:', error);
    onStatusChange(null);
    alert('Failed to export GIF. Please check your connection (required for encoder library).');
  }
};