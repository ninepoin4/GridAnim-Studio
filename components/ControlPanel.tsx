import React from 'react';
import { Play, Pause, RefreshCw, Grid, Settings2, Download, Loader2, FileImage, Scaling, Scissors, PaintBucket, Images } from 'lucide-react';
import { GridSize } from '../types';
import { GRID_OPTIONS, MIN_FPS, MAX_FPS, MIN_STRIP_SIZE, MAX_STRIP_SIZE } from '../constants';
import { translations, Language } from '../locales';

interface ControlPanelProps {
  gridSize: GridSize;
  setGridSize: (size: GridSize) => void;
  fps: number;
  setFps: (fps: number) => void;
  stripSize: number;
  setStripSize: (size: number) => void;
  frameLimit: number;
  setFrameLimit: (limit: number) => void;
  useMatte: boolean;
  setUseMatte: (useMatte: boolean) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onExportGif: () => void;
  onExportStrip: () => void;
  onExportZip: () => void;
  hasImage: boolean;
  exportStatus: string | null;
  lang: Language;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  gridSize,
  setGridSize,
  fps,
  setFps,
  stripSize,
  setStripSize,
  frameLimit,
  setFrameLimit,
  useMatte,
  setUseMatte,
  isPlaying,
  onTogglePlay,
  onReset,
  onExportGif,
  onExportStrip,
  onExportZip,
  hasImage,
  exportStatus,
  lang
}) => {
  const t = translations[lang].controls;
  const totalFrames = gridSize * gridSize;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl flex flex-col gap-6 w-full lg:w-80 shrink-0">
      
      <div className="flex items-center gap-2 pb-4 border-b border-slate-700">
        <Settings2 className="w-5 h-5 text-indigo-400" />
        <h2 className="text-lg font-semibold text-white">{t.settings}</h2>
      </div>

      {/* Grid Settings */}
      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <Grid className="w-4 h-4" />
          {t.grid}
        </label>
        <div className="grid grid-cols-3 gap-2">
          {GRID_OPTIONS.map((size) => (
            <button
              key={size}
              onClick={() => setGridSize(size)}
              disabled={!!exportStatus}
              className={`py-2 px-1 rounded-lg text-sm font-medium transition-all ${
                gridSize === size
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-white'
              } ${!!exportStatus ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {size}×{size}
            </button>
          ))}
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>{t.frames}: <span className="text-slate-300">{totalFrames}</span></span>
        </div>
      </div>

      {/* Frame Limit Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Scissors className="w-4 h-4" />
            {t.limit}
          </label>
          <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-orange-400">
             {frameLimit} / {totalFrames}
          </span>
        </div>
        <p className="text-xs text-slate-500">{t.limitDesc}</p>
        <input
          type="range"
          min={1}
          max={totalFrames}
          value={frameLimit}
          disabled={!!exportStatus}
          onChange={(e) => setFrameLimit(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      {/* FPS Slider */}
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-slate-300">{t.speed}</label>
          <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-indigo-400">{fps} FPS</span>
        </div>
        <input
          type="range"
          min={MIN_FPS}
          max={MAX_FPS}
          value={fps}
          disabled={!!exportStatus}
          onChange={(e) => setFps(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <div className="flex justify-between text-xs text-slate-500">
          <span>{t.slow}</span>
          <span>{t.fast}</span>
        </div>
      </div>

      {/* Strip Export Settings */}
      <div className="space-y-3 pt-2 border-t border-slate-700">
        <div className="flex justify-between items-center">
          <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
            <Scaling className="w-4 h-4" />
            {t.stripConfig}
          </label>
          <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-sky-400">{stripSize}px</span>
        </div>
        <p className="text-xs text-slate-500">{t.pixelSize}</p>
        <input
          type="range"
          min={MIN_STRIP_SIZE}
          max={MAX_STRIP_SIZE}
          step={4}
          value={stripSize}
          disabled={!!exportStatus}
          onChange={(e) => setStripSize(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-sky-500 disabled:opacity-50 disabled:cursor-not-allowed"
        />
        
        {/* Background Matte Toggle */}
        <div className="flex items-center gap-3 pt-2">
            <button 
              onClick={() => setUseMatte(!useMatte)}
              className={`flex-1 flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  useMatte ? 'bg-indigo-600/20 text-indigo-200 border border-indigo-500/50' : 'bg-slate-700 text-slate-400 border border-transparent hover:bg-slate-600'
              }`}
            >
                <div className="flex items-center gap-2">
                    <PaintBucket className="w-3 h-3" />
                    <span>{t.matte}</span>
                </div>
                <div className={`w-3 h-3 rounded-full border ${useMatte ? 'bg-white border-white' : 'border-slate-500'}`} />
            </button>
        </div>
        <p className="text-[10px] text-slate-500 leading-tight">
            {t.matteDesc}
        </p>
      </div>

      {/* Playback & Export Controls */}
      <div className="mt-auto pt-4 border-t border-slate-700 flex flex-col gap-3">
        {/* Play */}
        <button
          onClick={onTogglePlay}
          disabled={!hasImage || !!exportStatus}
          className={`w-full py-3 px-4 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all ${
            !hasImage || !!exportStatus
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : isPlaying
              ? 'bg-rose-600 hover:bg-rose-700 text-white shadow-lg shadow-rose-900/20'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
          }`}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
          {isPlaying ? t.stop : t.start}
        </button>

        {/* Export GIF */}
        <button
          onClick={onExportGif}
          disabled={!hasImage || !!exportStatus}
          className={`w-full py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 font-medium text-sm transition-all ${
            !hasImage || !!exportStatus
              ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-500/30'
          }`}
        >
          {exportStatus ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {exportStatus}
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              {t.exportGif}
            </>
          )}
        </button>
        
        <div className="grid grid-cols-2 gap-3">
            {/* Export Strip */}
            <button
              onClick={onExportStrip}
              disabled={!hasImage || !!exportStatus}
              className={`w-full py-2.5 px-2 rounded-lg flex items-center justify-center gap-2 font-medium text-xs transition-all ${
                !hasImage || !!exportStatus
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-500/30'
              }`}
            >
              <FileImage className="w-4 h-4" />
              {t.exportStrip}
            </button>

            {/* Export ZIP */}
            <button
              onClick={onExportZip}
              disabled={!hasImage || !!exportStatus}
              className={`w-full py-2.5 px-2 rounded-lg flex items-center justify-center gap-2 font-medium text-xs transition-all ${
                !hasImage || !!exportStatus
                  ? 'bg-slate-700 text-slate-500 cursor-not-allowed'
                  : 'bg-violet-600 hover:bg-violet-500 text-white shadow-lg shadow-violet-500/30'
              }`}
            >
              <Images className="w-4 h-4" />
              {t.exportZip}
            </button>
        </div>

        {/* Reset */}
        <button
          onClick={onReset}
          disabled={!hasImage || !!exportStatus}
          className="w-full py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 text-sm font-medium text-slate-400 hover:bg-slate-700 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <RefreshCw className="w-4 h-4" />
          {t.reset}
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
