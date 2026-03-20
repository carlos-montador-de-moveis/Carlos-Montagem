import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2, ClipboardList, MessageCircle, Wrench } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';

const steps = [
  {
    icon: MessageCircle,
    step: '01',
    title: 'Você chama e explica',
    description: 'Escolhe entre atendimento guiado ou contato direto no WhatsApp.',
  },
  {
    icon: ClipboardList,
    step: '02',
    title: 'A triagem organiza',
    description: 'As informações essenciais ficam mais claras, sem conversa confusa.',
  },
  {
    icon: CalendarCheck2,
    step: '03',
    title: 'Recebe retorno mais útil',
    description: 'O pedido já chega melhor estruturado para orçamento e orientação.',
  },
  {
    icon: Wrench,
    step: '04',
    title: 'Segue para o atendimento',
    description: 'Depois disso, o próximo passo é combinar os detalhes do serviço.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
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

const HowItWorks: React.FC = () => {
  const { openWizard } = useWizard();

  return (
    <section id="how-it-works" className="section-padding bg-slate-50 scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">Como funciona</span>
          <h2 className="section-title">
            Atendimento feito para ser{' '}
            <span className="text-amber-500">rápido, claro e confiável</span>.
          </h2>
          <p className="section-copy">
            O foco aqui é eliminar ruído. Em vez de um site confuso, a jornada leva o cliente direto para a ação com mais contexto.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {steps.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="group surface-card relative overflow-hidden"
              >
                {/* Step Number Badge */}
                <div className="absolute -right-4 -top-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 transition-colors group-hover:bg-amber-100">
                  <span className="mt-4 mr-4 text-2xl font-black text-slate-300 transition-colors group-hover:text-amber-500">
                    {item.step}
                  </span>
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5 }}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950 text-amber-400 shadow-lg transition-shadow group-hover:shadow-xl"
                >
                  <Icon size={24} />
                </motion.div>

                {/* Content */}
                <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                {/* Connection Line (not on last item) */}
                {index < steps.length - 1 && (
                  <div className="absolute -right-3 top-1/2 hidden h-0.5 w-6 bg-slate-200 xl:block" />
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-10 flex justify-center"
        >
          <motion.button
            onClick={openWizard}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="cta-primary group"
          >
            Iniciar atendimento guiado
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
