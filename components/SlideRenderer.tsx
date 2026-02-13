
import React from 'react';
import { Slide } from '../types';

interface SlideRendererProps {
  slide: Slide;
  isActive?: boolean;
  isPreview?: boolean;
}

const SlideRenderer: React.FC<SlideRendererProps> = ({ slide, isActive = true, isPreview = false }) => {
  const renderLayout = () => {
    switch (slide.layout) {
      case 'title':
        return (
          <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-gradient-to-br from-indigo-50 to-white">
            <h1 className="text-5xl font-bold text-slate-900 mb-6 leading-tight">{slide.title}</h1>
            <div className="w-24 h-1 bg-indigo-600 rounded-full mb-8"></div>
            <p className="text-xl text-slate-600 italic">"Empowering insights through AI generation"</p>
          </div>
        );

      case 'content-left':
        return (
          <div className="h-full grid grid-cols-2 gap-8 p-12 bg-white">
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-slate-900 mb-8">{slide.title}</h2>
              <ul className="space-y-4">
                {slide.content.map((point, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-indigo-600 mr-3 mt-1 font-bold">•</span>
                    <span className="text-slate-700 text-lg leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-center">
              {slide.imageUrl ? (
                <img src={slide.imageUrl} alt={slide.title} className="rounded-2xl shadow-xl object-cover aspect-[4/3] w-full" />
              ) : (
                <div className="w-full h-64 bg-slate-100 rounded-2xl animate-pulse flex items-center justify-center text-slate-400">
                  Image loading...
                </div>
              )}
            </div>
          </div>
        );

      case 'content-right':
        return (
          <div className="h-full grid grid-cols-2 gap-8 p-12 bg-white">
            <div className="flex items-center justify-center order-2 md:order-1">
              {slide.imageUrl ? (
                <img src={slide.imageUrl} alt={slide.title} className="rounded-2xl shadow-xl object-cover aspect-[4/3] w-full" />
              ) : (
                <div className="w-full h-64 bg-slate-100 rounded-2xl animate-pulse flex items-center justify-center text-slate-400">
                  Image loading...
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center order-1 md:order-2">
              <h2 className="text-4xl font-bold text-slate-900 mb-8">{slide.title}</h2>
              <ul className="space-y-4">
                {slide.content.map((point, i) => (
                  <li key={i} className="flex items-start">
                    <span className="text-indigo-600 mr-3 mt-1 font-bold">•</span>
                    <span className="text-slate-700 text-lg leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );

      case 'full-image':
        return (
          <div className="h-full relative overflow-hidden bg-slate-900">
            {slide.imageUrl ? (
              <img src={slide.imageUrl} alt={slide.title} className="absolute inset-0 w-full h-full object-cover opacity-60" />
            ) : (
              <div className="absolute inset-0 bg-slate-800 animate-pulse" />
            )}
            <div className="relative h-full flex flex-col items-center justify-center p-12 text-center text-white">
              <h2 className="text-5xl font-black mb-6 drop-shadow-lg">{slide.title}</h2>
              <div className="max-w-2xl bg-black/40 backdrop-blur-sm p-6 rounded-xl border border-white/20">
                <ul className="space-y-2">
                  {slide.content.map((point, i) => (
                    <li key={i} className="text-xl font-medium">{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Layout error</div>;
    }
  };

  return (
    <div className={`
      ${isPreview ? 'w-full h-full transform scale-[1] origin-top-left' : 'w-full aspect-[16/9] shadow-2xl rounded-xl overflow-hidden'}
      transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 absolute'}
    `}>
      {renderLayout()}
    </div>
  );
};

export default SlideRenderer;
