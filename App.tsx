import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, OrbitControls, Html } from '@react-three/drei';
import { CLOTHING_ITEMS, INITIAL_OUTFIT, MUSIC_URL } from './constants';
import { ClothingCategory, OutfitState, VibeAnalysis } from './types';
import { Avatar } from './components/Avatar';
import { WashTag } from './components/WashTag';
import { Checkout } from './components/Checkout';
import { ScribbleArrow, ScribbleCircle } from './components/Scribbles';
import { analyzeVibe } from './services/gemini';
import { Volume2, VolumeX, ShoppingBag, ArrowRight } from 'lucide-react';

const Loader = () => (
  <Html center>
    <div className="font-mono text-xl animate-pulse font-bold tracking-widest">LOADING_ASSETS...</div>
  </Html>
);

export default function App() {
  const [outfit, setOutfit] = useState<OutfitState>(INITIAL_OUTFIT);
  const [selectedCategory, setSelectedCategory] = useState<ClothingCategory>(ClothingCategory.TOP);
  const [vibeAnalysis, setVibeAnalysis] = useState<VibeAnalysis>({ title: "INITIALIZING", description: "System startup...", score: 0 });
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  
  // Audio Logic
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio once
  useEffect(() => {
    audioRef.current = new Audio(MUSIC_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.3;
    
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle mute toggle
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const enterShop = () => {
    setHasStarted(true);
    // Trigger audio play on user interaction
    if (audioRef.current) {
      audioRef.current.play().catch(e => console.log("Audio autoplay blocked, user must interact", e));
    }
    triggerVibeAnalysis(outfit);
  };

  // Filter items by selected category
  const currentItems = CLOTHING_ITEMS.filter(item => item.category === selectedCategory);

  const handleItemChange = (item: any) => {
    const newOutfit = { ...outfit };
    if (item.category === ClothingCategory.TOP) newOutfit.top = item;
    if (item.category === ClothingCategory.BOTTOM) newOutfit.bottom = item;
    if (item.category === ClothingCategory.SHOES) newOutfit.shoes = item;
    
    setOutfit(newOutfit);
    triggerVibeAnalysis(newOutfit);
  };

  const triggerVibeAnalysis = async (currentOutfit: OutfitState) => {
    setIsAnalyzing(true);
    const result = await analyzeVibe(currentOutfit);
    setVibeAnalysis(result);
    setIsAnalyzing(false);
  };

  // Safe calculation for total to prevent NaN
  const getPrice = (item: any) => (item && typeof item.price === 'number') ? item.price : 0;
  const orderTotal = getPrice(outfit.top) + getPrice(outfit.bottom) + getPrice(outfit.shoes);

  // Intro Screen
  if (!hasStarted) {
    return (
      <div className="w-full h-screen flex flex-col items-center justify-center bg-[#f2f0e9] text-[#1a1a1a] relative overflow-hidden selection:bg-black selection:text-white">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="absolute top-10 left-10 font-mono text-xs opacity-50 border border-black p-2">
          <p>SYS.BOOT_SEQUENCE</p>
          <p>USER: GUEST</p>
        </div>
        
        <ScribbleCircle className="absolute w-[500px] h-[500px] text-black opacity-5 animate-spin-slow" />
        
        <div className="relative z-10 text-center">
          <div className="mb-6 relative inline-block">
             <div className="absolute -inset-4 bg-black transform rotate-2"></div>
             <h1 className="text-8xl font-black tracking-tighter relative text-[#f2f0e9] font-sans italic pr-4">WENZEL</h1>
          </div>
          
          <div className="font-mono text-sm max-w-md mx-auto bg-white border border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-12 transform -rotate-1">
            <p className="mb-2 font-bold uppercase border-b border-black pb-2">Mission Statement:</p>
            <p>
              Construct your identity. Interactive 3D styling environment.
              Artificial Intelligence judgment engine active.
            </p>
          </div>
          
          <button 
            onClick={enterShop}
            className="group relative px-16 py-5 bg-black text-white font-bold text-2xl tracking-widest hover:bg-[#e2e2e2] hover:text-black border-4 border-black transition-all duration-150 z-20 shadow-[10px_10px_0px_0px_rgba(0,0,0,0.2)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            ENTER ARCHIVE
            <span className="absolute -right-2 -top-2 w-4 h-4 bg-red-500 rounded-full animate-ping"></span>
          </button>
        </div>
      </div>
    );
  }

  // Main Shop Layout
  return (
    <div className="w-full h-screen flex flex-col md:flex-row bg-[#f2f0e9] text-[#1a1a1a] overflow-hidden relative">
      
      {showCheckout && (
        <Checkout total={orderTotal} onClose={() => setShowCheckout(false)} />
      )}

      {/* --- NAV HEADER --- */}
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-start z-50 pointer-events-none">
        <div className="pointer-events-auto bg-white/80 backdrop-blur border border-black px-4 py-2 shadow-sm transform -rotate-1">
           <h2 className="text-2xl font-black tracking-tighter font-sans">WENZEL // SHOP</h2>
        </div>
        
        <div className="flex gap-3 pointer-events-auto">
           <button onClick={() => setIsMuted(!isMuted)} className="w-10 h-10 flex items-center justify-center border-2 border-black bg-white hover:bg-black hover:text-white transition shadow-md">
             {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
           </button>
           <button onClick={() => setShowCheckout(true)} className="w-10 h-10 flex items-center justify-center border-2 border-black bg-white hover:bg-black hover:text-white transition shadow-md">
             <ShoppingBag size={18} />
           </button>
        </div>
      </div>

      {/* --- LEFT PANEL: 3D CANVAS --- */}
      <div className="w-full md:w-3/5 h-[50vh] md:h-full relative bg-[#e5e3db]">
        <Canvas shadows camera={{ position: [0, 0, 4.5], fov: 45 }}>
          <Suspense fallback={<Loader />}>
             <color attach="background" args={['#e5e3db']} />
             <Environment preset="city" />
             <ambientLight intensity={0.6} />
             <spotLight position={[5, 5, 5]} angle={0.25} penumbra={1} intensity={1.5} castShadow />
             <spotLight position={[-5, 5, 2]} angle={0.25} penumbra={1} intensity={0.5} />
             
             <group position={[0, -0.6, 0]}>
                <Avatar top={outfit.top} bottom={outfit.bottom} shoes={outfit.shoes} />
                <ContactShadows resolution={1024} scale={15} blur={2} opacity={0.4} far={10} color="#000" />
             </group>
             
             <OrbitControls 
               enablePan={false} 
               minPolarAngle={Math.PI / 3} 
               maxPolarAngle={Math.PI / 2}
               enableZoom={true}
               minDistance={3}
               maxDistance={6}
             />
          </Suspense>
        </Canvas>
        
        {/* Drag Hint */}
        <div className="absolute bottom-6 left-6 pointer-events-none flex items-center space-x-2 opacity-60 mix-blend-darken">
           <div className="w-8 h-8 border-2 border-black rounded-full flex items-center justify-center">
             <div className="w-1 h-1 bg-black rounded-full"></div>
           </div>
           <span className="font-mono text-xs font-bold tracking-widest">INTERACT // ROTATE</span>
        </div>
      </div>

      {/* --- RIGHT PANEL: UI --- */}
      <div className="w-full md:w-2/5 h-[50vh] md:h-full flex flex-col bg-[#f2f0e9] border-l-2 border-black shadow-2xl relative z-40">
        
        {/* SCROLLABLE CONTENT AREA */}
        <div className="flex-1 overflow-y-auto p-6 pb-0 scrollbar-hide">
          
          {/* Vibe Tag (Stays at top of scroll view) */}
          <div className="mb-8 flex justify-center transform hover:scale-[1.02] transition-transform duration-300 origin-center">
            <WashTag analysis={vibeAnalysis} isLoading={isAnalyzing} />
          </div>

          {/* Category Tabs */}
          <div className="sticky top-0 bg-[#f2f0e9]/95 backdrop-blur-sm z-20 pt-2 pb-4 mb-2 border-b-2 border-black">
             <div className="flex space-x-8 justify-center">
               {[ClothingCategory.TOP, ClothingCategory.BOTTOM, ClothingCategory.SHOES].map((cat) => (
                 <button 
                   key={cat}
                   onClick={() => setSelectedCategory(cat)}
                   className={`font-sans text-sm font-black tracking-widest uppercase transition-all duration-200 ${
                     selectedCategory === cat 
                     ? 'text-black scale-110 underline decoration-4 decoration-black underline-offset-4' 
                     : 'text-gray-400 hover:text-black'
                   }`}
                 >
                   {cat}
                 </button>
               ))}
             </div>
          </div>

          {/* Items Grid */}
          <div className="grid grid-cols-1 gap-3 pb-6">
            {currentItems.map((item) => {
              const isSelected = 
                (item.category === ClothingCategory.TOP && outfit.top.id === item.id) ||
                (item.category === ClothingCategory.BOTTOM && outfit.bottom.id === item.id) ||
                (item.category === ClothingCategory.SHOES && outfit.shoes.id === item.id);

              return (
                <button
                  key={item.id}
                  onClick={() => handleItemChange(item)}
                  className={`group relative flex items-center justify-between p-4 border-2 transition-all duration-150 text-left overflow-hidden
                    ${isSelected 
                      ? 'border-black bg-black text-white shadow-[4px_4px_0px_0px_rgba(100,100,100,1)] translate-x-1' 
                      : 'border-gray-300 hover:border-black bg-white text-black hover:translate-x-1'
                    }`}
                >
                  <div className="flex flex-col relative z-10">
                    <span className="font-sans font-black text-base uppercase leading-none tracking-tight">{item.name}</span>
                    <span className={`font-mono text-[10px] mt-1 uppercase tracking-wider ${isSelected ? 'text-gray-400' : 'text-gray-500'}`}>
                      {item.vibe_keywords.join(' + ')}
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-end relative z-10">
                     <span className="font-mono font-bold">${item.price}</span>
                  </div>

                  {/* Selection Marker */}
                  {isSelected && (
                    <ScribbleArrow className="absolute right-16 top-1/2 transform -translate-y-1/2 w-8 h-8 text-white opacity-50 rotate-180" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* FIXED FOOTER (Checkout) */}
        <div className="p-4 bg-white border-t-2 border-black shadow-[0_-4px_10px_rgba(0,0,0,0.05)] z-30 relative">
            <div className="flex justify-between items-center">
              <div className="flex flex-col">
                <span className="text-[9px] text-gray-500 font-mono uppercase tracking-widest">Order Total</span>
                <span className="text-2xl font-black font-sans tracking-tighter">
                  ${orderTotal}.00
                </span>
              </div>
              
              <button 
                onClick={() => setShowCheckout(true)}
                className="bg-black text-white px-8 py-3 font-bold uppercase hover:bg-[#333] transition-colors flex items-center gap-2 border-2 border-transparent hover:border-black hover:bg-white hover:text-black group"
              >
                Secure Checkout
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            
            {/* Gamify Element: Free Shipping Progress */}
            <div className="mt-3 w-full bg-gray-200 h-1 rounded-full overflow-hidden">
               <div 
                 className="bg-black h-full transition-all duration-500" 
                 style={{ width: `${Math.min(100, (vibeAnalysis.score || 0))}%` }}
               ></div>
            </div>
            <div className="text-[9px] text-right mt-1 font-mono text-gray-400">
               AESTHETIC METER: {vibeAnalysis.score || 0}%
            </div>
        </div>

      </div>
      
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}