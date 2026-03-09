import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';

const Hero: React.FC = () => {
  const heroImage = "https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80";
  const { openWizard } = useWizard();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 md:pt-0 overflow-hidden bg-slate-950">
      <motion.div {...({ initial: { scale: 1.1, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 1.2 }, className: "absolute inset-0 z-0" } as any)}>
        <img
          src={heroImage}
          alt="Profissional Multitécnico"
          className="w-full h-full object-cover grayscale-[30%] contrast-125"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://hzfpajnyuweiavznubuz.supabase.co/storage/v1/object/public/portfolio/Closet%20Moderno.jpg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-slate-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent"></div>
      </motion.div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-6xl">
          <motion.div {...({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 } } as any)}>
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full mb-8">
              <Zap size={14} className="text-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">Micro-ondas & Móveis</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[7.5rem] font-black text-white leading-[0.9] mb-10 tracking-tighter">
              A SOLUÇÃO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200 italic uppercase">Para sua Casa.</span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-medium leading-relaxed">
              Descubra seu problema e receba um orçamento preciso em <span className="text-white font-bold">~30s</span>. Qualidade premium com garantia total.
            </p>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-6 mb-16">
              <button
                onClick={openWizard}
                className="group relative bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-4 transition-all hover:scale-[1.05] active:scale-95 shadow-2xl shadow-amber-500/20"
              >
                <MessageCircle size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
                Começar agora
              </button>

              <div className="flex flex-col gap-2 px-6 border-l border-white/10">
                <div className="flex items-center gap-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  <ShieldCheck size={18} className="text-amber-500" /> Garantia de 90 dias
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  <Sparkles size={18} className="text-amber-500" /> Atendimento no Dia
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
