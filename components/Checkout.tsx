import React, { useState, useEffect } from 'react';
import { ScribbleScratch } from './Scribbles';

interface CheckoutProps {
  total: number;
  onClose: () => void;
}

export const Checkout: React.FC<CheckoutProps> = ({ total, onClose }) => {
  const [step, setStep] = useState<'form' | 'processing' | 'success'>('form');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => setStep('success'), 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md shadow-2xl relative transform rotate-1">
        
        {/* Receipt Jagged Top */}
        <div className="absolute -top-2 left-0 w-full h-4 bg-white" style={{ clipPath: 'polygon(0% 100%, 5% 0%, 10% 100%, 15% 0%, 20% 100%, 25% 0%, 30% 100%, 35% 0%, 40% 100%, 45% 0%, 50% 100%, 55% 0%, 60% 100%, 65% 0%, 70% 100%, 75% 0%, 80% 100%, 85% 0%, 90% 100%, 95% 0%, 100% 100%)' }}></div>

        <div className="p-8 pt-10 pb-12 font-mono text-sm">
          
          {/* Header */}
          <div className="text-center mb-8 border-b-2 border-dashed border-gray-300 pb-4">
            <h2 className="text-3xl font-black font-sans tracking-tighter mb-1">WENZEL</h2>
            <p className="text-xs uppercase tracking-widest text-gray-500">Official Archive Store</p>
            <p className="text-xs mt-1">{new Date().toLocaleDateString()} // {new Date().toLocaleTimeString()}</p>
          </div>

          {step === 'form' && (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase">Identity / Email</label>
                <input required type="email" placeholder="USER@WENZEL.ARCHIVE" className="w-full bg-gray-100 border-b-2 border-black p-2 focus:outline-none focus:bg-gray-200 transition-colors placeholder:text-gray-400" />
              </div>
              
              <div className="space-y-2">
                 <label className="block text-xs font-bold uppercase">Card Information</label>
                 <div className="flex gap-2">
                    <input required placeholder="0000 0000 0000 0000" className="flex-1 bg-gray-100 border-b-2 border-black p-2 focus:outline-none focus:bg-gray-200" />
                    <input required placeholder="MM/YY" className="w-20 bg-gray-100 border-b-2 border-black p-2 focus:outline-none focus:bg-gray-200" />
                    <input required placeholder="CVC" className="w-16 bg-gray-100 border-b-2 border-black p-2 focus:outline-none focus:bg-gray-200" />
                 </div>
              </div>

              <div className="py-4 border-y-2 border-dashed border-gray-300 my-4 flex justify-between items-center">
                <span className="font-bold uppercase">Total Due</span>
                <span className="text-2xl font-black font-sans">${total}.00</span>
              </div>

              <div className="flex gap-3 mt-6">
                <button type="button" onClick={onClose} className="flex-1 py-3 border-2 border-gray-300 font-bold hover:bg-gray-100 transition-colors uppercase text-xs">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 bg-black text-white font-bold hover:bg-gray-800 transition-colors uppercase text-xs tracking-widest shadow-md">
                  Authorize Pay
                </button>
              </div>
            </form>
          )}

          {step === 'processing' && (
            <div className="text-center py-12 space-y-4">
               <div className="inline-block w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
               <p className="animate-pulse font-bold uppercase">Contacting Bank...</p>
               <ScribbleScratch className="w-32 mx-auto text-gray-300" />
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8 relative">
               <div className="absolute inset-0 border-4 border-green-600 opacity-20 rotate-3 pointer-events-none"></div>
               
               <h3 className="text-4xl font-black text-green-600 transform -rotate-6 mb-4 border-4 border-green-600 inline-block px-4 py-1 mask-stamp">
                 APPROVED
               </h3>
               
               <p className="mb-6 font-bold uppercase">Transaction Successful</p>
               
               <div className="text-xs text-left space-y-1 text-gray-500 mb-8 bg-gray-50 p-4">
                  <div className="flex justify-between"><span>AUTH CODE:</span> <span>8X-9921</span></div>
                  <div className="flex justify-between"><span>TERMINAL:</span> <span>WENZEL_01</span></div>
                  <div className="flex justify-between"><span>ITEM_COUNT:</span> <span>3</span></div>
               </div>

               <button onClick={onClose} className="w-full py-3 bg-black text-white font-bold hover:bg-gray-800 uppercase tracking-widest text-xs">
                 Close Receipt
               </button>
            </div>
          )}

        </div>

        {/* Receipt Jagged Bottom */}
        <div className="absolute -bottom-2 left-0 w-full h-4 bg-white" style={{ clipPath: 'polygon(0% 0%, 5% 100%, 10% 0%, 15% 100%, 20% 0%, 25% 100%, 30% 0%, 35% 100%, 40% 0%, 45% 100%, 50% 0%, 55% 100%, 60% 0%, 65% 100%, 70% 0%, 75% 100%, 80% 0%, 85% 100%, 90% 0%, 95% 100%, 100% 0%)' }}></div>
      </div>
    </div>
  );
};