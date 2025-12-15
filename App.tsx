import React, { useState, useEffect, useRef } from 'react';
import { MonitorPlay, Layers, Languages } from 'lucide-react';
import ImageUploader from './components/ImageUploader';
import ControlPanel from './components/ControlPanel';
import AnimationCanvas from './components/AnimationCanvas';
import { GridSize } from './types';
import { DEFAULT_GRID_SIZE, DEFAULT_FPS, DEFAULT_STRIP_SIZE } from './constants';
import { drawGridOverlay } from './utils/canvasUtils';
import { generateGif } from './utils/gifExporter';
import { generateStrip } from './utils/stripExporter';
import { generateFramesZip } from './utils/framesExporter';
import { translations, Language } from './locales';

const App: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageElement, setImageElement] = useState<HTMLImageElement | null>(null);
  const [gridSize, setGridSize] = useState<GridSize>(DEFAULT_GRID_SIZE);
  const [fps, setFps] = useState<number>(DEFAULT_FPS);
  const [stripSize, setStripSize] = useState<number>(DEFAULT_STRIP_SIZE);
  const [useMatte, setUseMatte] = useState<boolean>(false);
  
  // Initialize limit to max total frames of default grid size
  const [frameLimit, setFrameLimit] = useState<number>(DEFAULT_GRID_SIZE * DEFAULT_GRID_SIZE);
  
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentFrame, setCurrentFrame] = useState<number>(0);
  const [exportStatus, setExportStatus] = useState<string | null>(null);
  const [lang, setLang] = useState<Language>('en');
  
  // Refs for preview logic
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  
  const t = translations[lang];

  // Update frame limit when grid size changes
  useEffect(() => {
    const total = gridSize * gridSize;
    setFrameLimit(total);
    // Ensure current frame isn't out of bounds if grid shrinks
    if (currentFrame >= total) {
      setCurrentFrame(0);
    }
  }, [gridSize]);

  // Handle Image Upload
  const handleImageLoad = (img: HTMLImageElement, src: string) => {
    setImageElement(img);
    setImageSrc(src);
    setIsPlaying(false);
    setCurrentFrame(0);
  };

  // Reset App
  const handleReset = () => {
    setImageSrc(null);
    setImageElement(null);
    setIsPlaying(false);
    setCurrentFrame(0);
    setExportStatus(null);
    setFrameLimit(gridSize * gridSize);
  };

  // Handle GIF Export
  const handleExportGif = async () => {
    if (!imageElement) return;
    setIsPlaying(false);
    await generateGif(imageElement, gridSize, fps, frameLimit, stripSize, useMatte, lang, (status) => {
      setExportStatus(status);
    });
  };

  // Handle Strip Export
  const handleExportStrip = () => {
    if (!imageElement) return;
    generateStrip(imageElement, gridSize, stripSize, frameLimit);
  };

  // Handle ZIP Export
  const handleExportZip = async () => {
    if (!imageElement) return;
    setIsPlaying(false);
    await generateFramesZip(imageElement, gridSize, stripSize, frameLimit, lang, (status) => {
      setExportStatus(status);
    });
  };

  // Toggle Language
  const toggleLanguage = () => {
    setLang(prev => prev === 'en' ? 'zh' : 'en');
  };

  // Animation Loop
  useEffect(() => {
    if (!isPlaying || !imageElement) return;

    const intervalTime = 1000 / fps;
    
    const interval = setInterval(() => {
      setCurrentFrame((prev) => {
        const next = prev + 1;
        // Loop based on the user-selected limit
        return next >= frameLimit ? 0 : next;
      });
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isPlaying, fps, frameLimit, imageElement]);

  // Source Preview Painter (Draws the image + grid overlay)
  useEffect(() => {
    const canvas = previewCanvasRef.current;
    if (!canvas || !imageElement) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Determine aspect ratio fit
    const size = 400; // Fixed preview size
    canvas.width = size;
    canvas.height = size;

    // Draw Image (Stretch to fit square for grid logic, as per request for 1:1)
    ctx.drawImage(imageElement, 0, 0, size, size);

    // Draw Grid Overlay
    // We highlight the current frame if playing or stopped
    drawGridOverlay(ctx, size, size, gridSize, isPlaying || currentFrame > 0 ? currentFrame : -1);

  }, [imageElement, gridSize, currentFrame, isPlaying]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600 rounded-lg shadow-lg shadow-indigo-500/20">
              <MonitorPlay className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">{t.title}</h1>
              <p className="text-xs text-slate-400 font-medium">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
             <button 
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-slate-300 hover:text-white transition-colors"
             >
               <Languages className="w-3.5 h-3.5" />
               {lang === 'en' ? '中文' : 'English'}
             </button>
            <div className="hidden sm:block text-xs text-slate-500 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              v1.7.0 • {t.version}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start h-full">
          
          {/* Controls Sidebar */}
          <div className="w-full lg:w-auto order-2 lg:order-1">
            <ControlPanel
              gridSize={gridSize}
              setGridSize={setGridSize}
              fps={fps}
              setFps={setFps}
              stripSize={stripSize}
              setStripSize={setStripSize}
              frameLimit={frameLimit}
              setFrameLimit={setFrameLimit}
              useMatte={useMatte}
              setUseMatte={setUseMatte}
              isPlaying={isPlaying}
              onTogglePlay={() => setIsPlaying(!isPlaying)}
              onReset={handleReset}
              onExportGif={handleExportGif}
              onExportStrip={handleExportStrip}
              onExportZip={handleExportZip}
              hasImage={!!imageElement}
              exportStatus={exportStatus}
              lang={lang}
            />
          </div>

          {/* Visualization Area */}
          <div className="flex-1 w-full order-1 lg:order-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Source View */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-indigo-300 font-medium px-1">
                <Layers className="w-4 h-4" />
                <span>{t.views.source}</span>
              </div>
              
              <div className="aspect-square w-full max-w-[400px] mx-auto bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl relative">
                {!imageElement ? (
                  <ImageUploader onImageLoad={handleImageLoad} lang={lang} />
                ) : (
                  <canvas
                    ref={previewCanvasRef}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              {imageElement && (
                 <p className="text-center text-xs text-slate-500">
                   {t.views.hint}
                 </p>
              )}
            </div>

            {/* Output View */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-rose-300 font-medium px-1">
                <MonitorPlay className="w-4 h-4" />
                <span>{t.views.output}</span>
              </div>
              
              <div className="aspect-square w-full max-w-[400px] mx-auto flex items-center justify-center relative">
                {/* Decorative background glow */}
                {isPlaying && (
                  <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full animate-pulse" />
                )}
                
                <div className="relative z-10">
                  <AnimationCanvas 
                    image={imageElement} 
                    gridSize={gridSize} 
                    currentFrame={currentFrame}
                    width={400}
                    height={400}
                    lang={lang}
                  />
                </div>
              </div>
               {imageElement && (
                 <p className="text-center text-xs text-slate-500">
                   {t.views.frameInfo(currentFrame + 1, frameLimit)}
                 </p>
              )}
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 mt-8 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} GridAnim Studio. {t.footer}</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
