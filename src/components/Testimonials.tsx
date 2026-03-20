import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareQuote, ShieldCheck, Star, TimerReset } from 'lucide-react';

const testimonials = [
  {
    icon: TimerReset,
    title: 'Atendimento rápido',
    meta: 'Primeira conversa mais objetiva',
    text: 'A triagem deixa o cliente menos perdido e ajuda a transformar o contato inicial em algo mais útil.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: ShieldCheck,
    title: 'Mais confiança visual',
    meta: 'Layout mais sólido e profissional',
    text: 'Hierarquia melhor, contraste certo e cards mais bem resolvidos ajudam a página a parecer mais séria.',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: Star,
    title: 'Decisão mais fácil',
    meta: 'Menos dúvida antes do clique',
    text: 'Portfólio, FAQ e CTA melhor posicionados reduzem atrito e deixam claro o que fazer em seguida.',
    color: 'from-amber-500 to-amber-600',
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

const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="section-padding-tight bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">
            <MessageSquareQuote size={14} />
            Percepção do atendimento
          </span>
          <h2 className="section-title">
            O que mais pesa para o cliente na hora de{' '}
            <span className="text-amber-500">confiar e chamar</span>.
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {testimonials.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group surface-card"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 5, scale: 1.1 }}
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg transition-shadow group-hover:shadow-xl`}
                >
                  <Icon size={24} />
                </motion.div>

                {/* Content */}
                <h3 className="mt-5 text-xl font-black tracking-tight text-slate-950 transition-colors group-hover:text-amber-600">
                  {item.title}
                </h3>
                <p className="mt-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
                  {item.meta}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>

                {/* Decorative Quote */}
                <div className="mt-5 flex justify-end">
                  <MessageSquareQuote
                    size={24}
                    className="text-slate-200 transition-colors group-hover:text-amber-200"
                  />
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
