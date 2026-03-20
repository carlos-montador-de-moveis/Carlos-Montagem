import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, DoorOpen, Microwave, Monitor, Sofa, Wrench } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useWizard } from '../lib/WizardContext';

interface ServiceRecord {
  id: string;
  title: string;
  description?: string | null;
}

const fallbackServices: ServiceRecord[] = [
  {
    id: 'fallback-1',
    title: 'Conserto de micro-ondas',
    description: 'Diagnóstico e encaminhamento técnico para problemas como falta de aquecimento, falhas elétricas e mau funcionamento geral.',
  },
  {
    id: 'fallback-2',
    title: 'Montagem de móveis',
    description: 'Montagem cuidadosa de guarda-roupa, cama, mesa, rack, armários e outros itens residenciais.',
  },
  {
    id: 'fallback-3',
    title: 'Painéis e suportes',
    description: 'Instalação de painéis, racks e estruturas que pedem nivelamento, fixação segura e acabamento limpo.',
  },
  {
    id: 'fallback-4',
    title: 'Desmontagem e remontagem',
    description: 'Apoio para mudanças, ajustes e reaproveitamento de móveis que precisam ser desmontados e montados novamente.',
  },
];

const icons = [Microwave, Sofa, Monitor, DoorOpen, Wrench];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const Services: React.FC = () => {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const { openWizard } = useWizard();

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const { data } = await supabase
          .from('services')
          .select('id,title,description')
          .order('order_index', { ascending: true });
        if (data && data.length > 0) {
          setServices(data as ServiceRecord[]);
        }
      } catch (error) {
        console.error('Erro ao buscar serviços:', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchServices();
  }, []);

  const items = useMemo(() => (services.length > 0 ? services : fallbackServices), [services]);

  return (
    <section id="services" className="section-padding bg-slate-50 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">Serviços</span>
          <h2 className="section-title">
            O que dá para resolver com{' '}
            <span className="text-amber-500">atendimento direto</span>.
          </h2>
          <p className="section-copy">
            Cada card deixa mais claro o tipo de demanda atendida, para o usuário não ter que adivinhar por onde começar.
          </p>
        </motion.div>

        {/* Services Grid */}
        {loading ? (
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[300px] animate-pulse rounded-3xl bg-slate-200"
              />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
          >
            {items.map((service, index) => {
              const Icon = icons[index % icons.length];
              return (
                <motion.article
                  key={service.id}
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group surface-card flex h-full flex-col"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <motion.div
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-amber-400 shadow-lg transition-shadow group-hover:shadow-xl"
                    >
                      <Icon size={24} />
                    </motion.div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-slate-500">
                      Serviço
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950 transition-colors group-hover:text-amber-600">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {service.description || 'Descrição disponível sob consulta no atendimento.'}
                  </p>

                  {/* CTA */}
                  <motion.button
                    onClick={openWizard}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="mt-6 inline-flex items-center gap-3 self-start rounded-xl bg-slate-950 px-5 py-3 text-[11px] font-black uppercase tracking-[0.15em] text-white transition-all hover:bg-amber-500 hover:text-slate-950"
                  >
                    Pedir orçamento
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </motion.button>
                </motion.article>
              );
            })}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Services;
