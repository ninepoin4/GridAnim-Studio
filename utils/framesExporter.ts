import { GridSize } from '../types';
import { translations, Language } from '../locales';

declare const JSZip: any;

export const generateFramesZip = async (
  image: HTMLImageElement,
  gridSize: GridSize,
  targetSize: number,
  frameLimit: number,
  lang: Language,
  onStatusChange: (status: string | null) => void
) => {
  const t = translations[lang].zip;

  try {
    if (typeof JSZip === 'undefined') {
      throw new Error('JSZip library not loaded');
    }

    onStatusChange(t.init);

    const zip = new JSZip();
    const folder = zip.folder(`frames_${gridSize}x${gridSize}`);

    const totalPossibleFrames = gridSize * gridSize;
    const actualLimit = Math.min(frameLimit, totalPossibleFrames);

    // Create a temporary canvas
    const canvas = document.createElement('canvas');
    canvas.width = targetSize;
    canvas.height = targetSize;
    const ctx = canvas.getContext('2d');

    if (!ctx) throw new Error('Cannot create canvas context');

    // Disable smoothing for sharp pixel output (optional, but good for sprites)
    ctx.imageSmoothingEnabled = false;
    (ctx as any).mozImageSmoothingEnabled = false;
    (ctx as any).webkitImageSmoothingEnabled = false;
    (ctx as any).msImageSmoothingEnabled = false;

    // Precise Float Metrics & Inset Strategy (Same as other exporters)
    const srcCellW = image.naturalWidth / gridSize;
    const srcCellH = image.naturalHeight / gridSize;
    const inset = 0.5;

    for (let i = 0; i < actualLimit; i++) {
      const col = i % gridSize;
      const row = Math.floor(i / gridSize);

      const srcX = col * srcCellW;
      const srcY = row * srcCellH;

      ctx.clearRect(0, 0, targetSize, targetSize);

      ctx.drawImage(
        image,
        srcX + inset,
        srcY + inset,
        srcCellW - (inset * 2),
        srcCellH - (inset * 2),
        0,
        0,
        targetSize,
        targetSize
      );

      // Convert to Blob and add to ZIP
      const blob = await new Promise<Blob | null>((resolve) => 
        canvas.toBlob(resolve, 'image/png')
      );

      if (blob) {
        // Filename: frame_001.png
        const fileName = `frame_${(i + 1).toString().padStart(3, '0')}.png`;
        folder.file(fileName, blob);
      }
    }

    onStatusChange(t.compress);

    // Generate ZIP file
    const content = await zip.generateAsync({ type: 'blob' });

    // Download
    const url = URL.createObjectURL(content);
    const link = document.createElement('a');
    link.href = url;
    link.download = `frames-${targetSize}px-${gridSize}x${gridSize}.zip`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onStatusChange(null);

  } catch (error) {
    console.error('ZIP Export Error:', error);
    onStatusChange(null);
    alert('Failed to export ZIP. Please ensure your network allows loading external libraries (JSZip).');
  }
};
