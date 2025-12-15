import React, { useCallback } from 'react';
import { Upload } from 'lucide-react';
import { translations, Language } from '../locales';

interface ImageUploaderProps {
  onImageLoad: (img: HTMLImageElement, src: string) => void;
  lang: Language;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageLoad, lang }) => {
  const t = translations[lang].upload;

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const src = event.target?.result as string;
        const img = new Image();
        img.onload = () => {
          onImageLoad(img, src);
        };
        img.src = src;
      };
      reader.readAsDataURL(file);
    }
  }, [onImageLoad]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-600 rounded-xl bg-slate-800/50 hover:bg-slate-800/80 hover:border-indigo-500 transition-all cursor-pointer relative group p-6">
      <input
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />
      <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Upload className="w-8 h-8 text-indigo-400" />
      </div>
      <h3 className="text-lg font-semibold text-slate-200">{t.title}</h3>
      <p className="text-sm text-slate-400 mt-2 text-center">
        {t.desc}<br />
        <span className="text-xs opacity-70">{t.rec}</span>
      </p>
    </div>
  );
};

export default ImageUploader;
