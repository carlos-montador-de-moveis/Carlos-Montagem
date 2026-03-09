import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Tv, Hammer, Home, ShieldCheck, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const staticServices = [
    {
      id: 's1',
      icon: Zap,
      title: 'Conserto de Micro-ondas',
      description: 'Reparo técnico especializado. Diagnóstico de magnetrons, placas e fusíveis com peças originais e garantia total de 90 dias.'
    },
    {
      id: 's2',
      icon: Home,
      title: 'Móveis Planejados',
      description: 'Instalação profissional de cozinhas, dormitórios e escritórios. Alinhamento perfeito e acabamento premium para seu projeto.'
    },
    {
      id: 's3',
      icon: Tv,
      title: 'Instalação de Paineis',
      description: 'Fixação segura de painéis e suportes de TV. Garantimos nivelamento preciso e organização total do cabeamento.'
    }
  ];

  return (
    <section id="services" className="py-32 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-amber-500 font-black tracking-[0.4em] uppercase text-xs mb-6">Nossa Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">
              Soluções técnicas de <br />
              <span className="text-amber-500">alta performance</span>.
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {staticServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                {...({
                  initial: { opacity: 0, scale: 0.95 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true },
                  transition: { delay: index * 0.1 },
                  className: "group p-12 rounded-[3rem] bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5 hover:border-amber-500/40 hover:shadow-[0_40px_80px_-20px_rgba(245,158,11,0.15)] transition-all duration-700 hover:-translate-y-4"
                } as any)}
              >
                <div className="mb-10 w-20 h-20 bg-slate-900 rounded-[1.5rem] flex items-center justify-center border border-white/5 group-hover:bg-amber-500 group-hover:rotate-[10deg] transition-all duration-500">
                  <Icon className="text-amber-500 group-hover:text-slate-950 transition-colors" size={36} />
                </div>
                <h4 className="text-3xl font-black mb-6 group-hover:text-amber-500 transition-colors tracking-tight">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed text-lg font-medium group-hover:text-slate-300 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;