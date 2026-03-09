
import React from 'react';
import { motion } from 'framer-motion';
// Adicionando ShieldCheck ao import para corrigir o erro de referência
import { Zap, AlertTriangle, CheckCircle2, Thermometer, Waves, Clock, ShieldCheck } from 'lucide-react';

const MicrowaveService: React.FC = () => {
  const problems = [
    { icon: Thermometer, text: 'Não esquenta os alimentos' },
    { icon: AlertTriangle, text: 'Saindo faíscas ou estalos' },
    { icon: Zap, text: 'Não liga ou desliga sozinho' },
    { icon: Waves, text: 'Prato não gira ou barulho alto' }
  ];

  return (
    <section id="microwave" className="py-32 bg-slate-900 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-center">

          <div className="lg:w-1/2">
            <h2 className="text-amber-500 font-black tracking-[0.4em] uppercase text-xs mb-6">Assistência Técnica</h2>
            <h3 className="text-5xl md:text-6xl font-black text-white leading-tight mb-8 tracking-tighter">
              Seu Micro-ondas <br />
              <span className="text-amber-500 italic">Novo de Novo.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium max-w-xl">
              Não jogue fora! A maioria dos defeitos de micro-ondas tem conserto rápido e econômico. Realizamos a troca de magnetron, placa, membrana e fusíveis com peças originais.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {problems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-2xl">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                    <item.icon size={20} />
                  </div>
                  <span className="text-slate-300 font-bold text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6 p-6 bg-amber-500 rounded-3xl shadow-xl shadow-amber-500/20">
              <div className="p-3 bg-slate-950 rounded-2xl text-amber-500">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-slate-950 font-black uppercase text-xs tracking-widest mb-1">Urgência no Reparo</p>
                <p className="text-slate-900 font-bold leading-tight">Conserto realizado em até 24h na maioria dos casos.</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div
              {...({
                initial: { opacity: 0, x: 50 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.8 }
              } as any)}
              className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img
                src="https://www.disktvconserto.com.br/wp-content/uploads/2016/09/maxresdefault1.jpg"
                alt="Conserto de Micro-ondas"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>

              <div className="absolute bottom-10 left-10 right-10 flex gap-4">
                <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                  <CheckCircle2 className="text-amber-500 mb-3" size={24} />
                  <p className="text-white font-black uppercase text-[10px] tracking-widest">Laudo Técnico</p>
                  <p className="text-white text-xs font-medium">Diagnóstico preciso e honesto.</p>
                </div>
                <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                  <ShieldCheck className="text-amber-500 mb-3" size={24} />
                  <p className="text-white font-black uppercase text-[10px] tracking-widest">Garantia</p>
                  <p className="text-white text-xs font-medium">90 dias em todas as peças.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MicrowaveService;
