import { useState } from 'react';
import { Layout } from './components/Layout';
import { Preview } from './components/Preview';
import { ConfigPanel } from './components/ConfigPanel';
import { Gallery } from './components/Gallery';
import { NeumorphismState } from './types';

export default function App() {
  const [state, setState] = useState<NeumorphismState>({
    size: 300,
    radius: 50,
    distance: 20,
    intensity: 0.15,
    blur: 60,
    shape: 'flat',
    color: '#60a5fa',
  });

  const handleUpdate = (newState: Partial<NeumorphismState>) => {
    setState(prev => ({ ...prev, ...newState }));
  };

  return (
    <Layout backgroundColor={state.color}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Preview Area */}
        <div className="flex justify-center items-center py-10 lg:py-20 lg:sticky lg:top-10">
           <Preview state={state} />
        </div>

        {/* Configuration Panel */}
        <div className="bg-white/40 backdrop-blur-xl p-8 md:p-12 rounded-[40px] border border-blue-200 shadow-2xl">
           <ConfigPanel state={state} onChange={handleUpdate} />
        </div>
      </div>

      {/* New Descriptive Section */}
      <section className="mt-24 max-w-4xl mx-auto space-y-12">
        <div className="bg-white/30 backdrop-blur-md p-10 rounded-[40px] border border-blue-100 shadow-xl">
          <h2 className="text-3xl font-bold text-blue-700 mb-6 tracking-tight">Geração Inteligente de Elementos</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-blue-900/80 leading-relaxed">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-800">Modo Front-End Avançado</h3>
              <p>
                O <strong>button elements.ia</strong> utiliza algoritmos de precisão matemática para calcular a interação perfeita entre luz e sombra. No modo front-end, cada pixel é otimizado para garantir que a profundidade visual seja consistente em diferentes resoluções.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-blue-800">Design Predictivo</h3>
              <p>
                Nossa interface inteligente sugere automaticamente intensidades de sombra baseadas na luminância da cor escolhida, prevenindo designs "lavados" ou excessivamente agressivos, mantendo a estética Soft UI impecável.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { title: "Clean Code", desc: "CSS puro e otimizado pronto para produção." },
            { title: "Real-time Sync", desc: "Feedback instantâneo em cada ajuste de parâmetro." },
            { title: "AI Precision", desc: "Sombras calculadas para máxima harmonia visual." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100 text-center">
              <h4 className="font-bold text-blue-800 mb-2">{item.title}</h4>
              <p className="text-sm text-blue-700/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />
    </Layout>
  );
}
