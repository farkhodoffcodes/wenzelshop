import React, { useEffect, useState } from 'react';
import { WashSymbol, ScribbleScratch } from './Scribbles';
import { VibeAnalysis } from '../types';

interface WashTagProps {
  analysis: VibeAnalysis;
  isLoading: boolean;
}

// Tape Component for UI decoration
const Tape = ({ className }: { className?: string }) => (
  <div className={`absolute h-8 w-24 bg-[#e8e0cc] opacity-80 shadow-sm transform rotate-2 z-20 ${className}`} style={{ clipPath: 'polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%)', backdropFilter: 'blur(2px)' }}></div>
);

export const WashTag: React.FC<WashTagProps> = ({ analysis, isLoading }) => {
  const [displayScore, setDisplayScore] = useState(0);

  // Animate score count up
  useEffect(() => {
    if (isLoading) return;
    
    let start = displayScore;
    const end = analysis.score;
    const duration = 1000;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      
      setDisplayScore(Math.floor(start + (end - start) * ease));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [analysis.score, isLoading]);

  return (
    <div className="relative w-full max-w-md transform rotate-1 transition-all duration-500">
      {/* Decoration Tape */}
      <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" />
      
      <div className="bg-white shadow-xl border border-gray-300 p-5 relative overflow-hidden">
        {/* Paper Texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/rough-cloth-light.png')] opacity-40 pointer-events-none"></div>
        
        {/* Content */}
        <div className="relative z-10 flex flex-col font-mono text-xs leading-tight text-gray-900">
          
          {/* Header */}
          <div className="flex justify-between items-baseline border-b-4 border-black pb-2 mb-4">
            <div className="flex flex-col">
              <span className="font-black text-2xl tracking-tighter font-sans">WENZEL</span>
              <span className="text-[9px] tracking-widest uppercase">Archive_Module_01</span>
            </div>
            <span className="text-xs bg-black text-white px-1">ORD: #8921</span>
          </div>

          {isLoading ? (
            <div className="py-8 flex flex-col items-center justify-center animate-pulse space-y-3">
              <span className="text-sm font-bold tracking-widest">SCANNING GEOMETRY...</span>
              <ScribbleScratch className="w-48 h-6 text-black" />
            </div>
          ) : (
            <>
              <div className="mb-6">
                <h3 className="font-black text-3xl uppercase italic tracking-tighter leading-none mb-2 text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-600">
                  {analysis.title || "UNTITLED"}
                </h3>
                <div className="border-l-2 border-black pl-3 py-1">
                  <p className="text-sm font-bold uppercase opacity-90 leading-snug">
                    "{analysis.description}"
                  </p>
                </div>
              </div>
              
              <div className="flex justify-between items-end mt-2 bg-gray-100 p-3 border border-gray-200">
                 <div className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest mb-1">Aesthetic Score</span>
                    <div className="flex items-baseline">
                      <span className={`text-5xl font-black font-sans tracking-tighter ${displayScore > 90 ? 'text-green-600' : 'text-black'}`}>
                        {displayScore}
                      </span>
                      <span className="text-xl font-bold text-gray-400 ml-1">/100</span>
                    </div>
                 </div>
                 <WashSymbol className="text-black scale-125 origin-bottom-right" />
              </div>
            </>
          )}

          <div className="mt-6 flex justify-between items-center opacity-60">
             <div className="w-32 h-8 bg-black flex items-center justify-center px-1">
                <div className="w-full h-4 bg-white barcode-pattern"></div>
             </div>
             <span className="text-[8px] uppercase text-right w-32">
               Do not consume.<br/>Digital Artifact.
             </span>
          </div>
        </div>
      </div>
      
      {/* Bottom Rip */}
      <div className="absolute -bottom-1 left-0 w-full h-4 bg-white" 
           style={{
             clipPath: 'polygon(0% 0%, 5% 80%, 10% 0%, 15% 90%, 20% 0%, 25% 100%, 30% 0%, 35% 85%, 40% 0%, 45% 95%, 50% 0%, 55% 90%, 60% 0%, 65% 80%, 70% 0%, 75% 95%, 80% 0%, 85% 85%, 90% 0%, 95% 100%, 100% 0%)'
           }}>
      </div>

      <style>{`
        .barcode-pattern {
          background: repeating-linear-gradient(
            90deg,
            #000,
            #000 2px,
            #fff 2px,
            #fff 4px
          );
        }
      `}</style>
    </div>
  );
};
