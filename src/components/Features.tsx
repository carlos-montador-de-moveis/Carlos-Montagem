import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, Clock3, ShieldCheck, Wrench } from 'lucide-react';

const features = [
  {
    icon: Clock3,
    title: 'Resposta sem enrolação',
    description: 'Textos mais curtos, CTA mais visível e caminho mais rápido até a conversa útil.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: Wrench,
    title: 'Serviços mais fáceis de entender',
    description: 'A página separa melhor o que é conserto, montagem e fluxo de atendimento.',
    color: 'from-amber-500 to-amber-600',
  },
  {
    icon: ShieldCheck,
    title: 'Mais confiança visual',
    description: 'Hierarquia, espaçamento e contraste foram organizados para parecer mais profissional.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: BadgeCheck,
    title: 'Conversão mais direta',
    description: 'O usuário encontra o próximo passo sem precisar interpretar muito a interface.',
    color: 'from-purple-500 to-purple-600',
  },
];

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

const Features: React.FC = () => {
  return (
    <section id="features" className="section-padding-tight bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">Diferenciais</span>
          <h2 className="section-title">
            Uma experiência mais{' '}
            <span className="text-amber-500">limpa, direta e confortável</span> em qualquer tela.
          </h2>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4"
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group surface-card h-full"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-white shadow-lg transition-shadow group-hover:shadow-xl`}
                >
                  <Icon size={24} />
                </motion.div>

                {/* Content */}
                <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950 transition-colors group-hover:text-amber-600">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>

                {/* Decorative Line */}
                <div className="mt-5 h-1 w-12 rounded-full bg-slate-200 transition-all duration-300 group-hover:w-full group-hover:bg-amber-500" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
