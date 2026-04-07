import React from 'react';
import { motion } from 'motion/react';
import { Search, Heart, Bell, Play } from 'lucide-react';

export const Gallery: React.FC = () => {
  return (
    <section className="mt-24 pb-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-blue-700 mb-4 tracking-tight">Modelos Prontos</h2>
        <p className="text-blue-900/60 max-w-2xl mx-auto">
          Explore componentes pré-configurados com nossa inteligência de design. 
          Clique para interagir e sentir a profundidade.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl mx-auto">
        {/* Standard Button Card */}
        <div className="bg-blue-50/30 backdrop-blur-sm p-10 rounded-[40px] border border-blue-100 flex flex-col items-center justify-center gap-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Soft Button</span>
          <button className="px-8 py-4 bg-[#bae6fd] rounded-2xl font-bold text-blue-700 transition-all active:scale-95"
            style={{
              boxShadow: '6px 6px 12px #9ec5d7, -6px -6px 12px #d6f3ff'
            }}>
            Confirmar
          </button>
        </div>

        {/* Toggle Switch Card */}
        <div className="bg-blue-50/30 backdrop-blur-sm p-10 rounded-[40px] border border-blue-100 flex flex-col items-center justify-center gap-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Neumorphic Switch</span>
          <div className="w-20 h-10 bg-[#bae6fd] rounded-full p-1 relative cursor-pointer"
            style={{
              boxShadow: 'inset 4px 4px 8px #9ec5d7, inset -4px -4px 8px #d6f3ff'
            }}>
            <motion.div 
              className="w-8 h-8 bg-[#bae6fd] rounded-full shadow-md flex items-center justify-center"
              animate={{ x: 40 }}
              style={{
                boxShadow: '3px 3px 6px #9ec5d7, -3px -3px 6px #d6f3ff'
              }}
            >
              <div className="w-2 h-2 bg-blue-400 rounded-full" />
            </motion.div>
          </div>
        </div>

        {/* Icon Buttons Card */}
        <div className="bg-blue-50/30 backdrop-blur-sm p-10 rounded-[40px] border border-blue-100 flex flex-col items-center justify-center gap-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Action Icons</span>
          <div className="flex gap-4">
            {[Heart, Bell, Play].map((Icon, i) => (
              <button key={i} className="w-12 h-12 bg-[#bae6fd] rounded-xl flex items-center justify-center text-blue-600 transition-all hover:scale-110 active:scale-90"
                style={{
                  boxShadow: '4px 4px 8px #9ec5d7, -4px -4px 8px #d6f3ff'
                }}>
                <Icon size={20} fill={i === 0 ? "currentColor" : "none"} />
              </button>
            ))}
          </div>
        </div>

        {/* Search Input Card */}
        <div className="bg-blue-50/30 backdrop-blur-sm p-10 rounded-[40px] border border-blue-100 flex flex-col items-center justify-center gap-6 shadow-sm lg:col-span-2">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Smart Search</span>
          <div className="relative w-full max-w-md">
            <input 
              type="text" 
              placeholder="Pesquisar elementos..."
              className="w-full bg-[#bae6fd] rounded-2xl py-4 px-12 outline-none text-blue-800 placeholder:text-blue-300"
              style={{
                boxShadow: 'inset 6px 6px 12px #9ec5d7, inset -6px -6px 12px #d6f3ff'
              }}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-400" size={20} />
          </div>
        </div>

        {/* Pressed State Card */}
        <div className="bg-blue-50/30 backdrop-blur-sm p-10 rounded-[40px] border border-blue-100 flex flex-col items-center justify-center gap-6 shadow-sm">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-400">Pressed State</span>
          <div className="w-24 h-24 bg-[#bae6fd] rounded-3xl flex items-center justify-center text-blue-300"
            style={{
              boxShadow: 'inset 8px 8px 16px #9ec5d7, inset -8px -8px 16px #d6f3ff'
            }}>
            <Play size={32} fill="currentColor" />
          </div>
        </div>
      </div>
    </section>
  );
};
