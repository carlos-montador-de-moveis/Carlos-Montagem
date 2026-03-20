import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, CheckCircle2, Clock, ShieldCheck, Thermometer, Waves, Zap } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';

const problems = [
  { icon: Thermometer, text: 'Liga, mas não esquenta', color: 'from-orange-500 to-orange-600' },
  { icon: AlertTriangle, text: 'Faíscas, estalos ou cheiro estranho', color: 'from-red-500 to-red-600' },
  { icon: Zap, text: 'Não liga ou desliga sozinho', color: 'from-yellow-500 to-yellow-600' },
  { icon: Waves, text: 'Barulho alto ou prato sem girar', color: 'from-blue-500 to-blue-600' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const MicrowaveService: React.FC = () => {
  const { openWizard } = useWizard();

  return (
    <section id="microwave" className="section-padding bg-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute -right-1/4 top-0 h-[500px] w-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
        <div className="absolute -left-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-amber-600/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:gap-12">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-kicker-dark">Assistência técnica</span>
            <h2 className="section-title-dark">
              Seu micro-ondas pede{' '}
              <span className="text-amber-400">agilidade e diagnóstico certo</span>.
            </h2>
            <p className="section-copy-dark max-w-2xl">
              Quando o defeito é urgente, a triagem precisa ser objetiva. A ideia aqui é entender o problema mais rápido e deixar a próxima conversa útil.
            </p>

            {/* Problems Grid */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              className="mt-8 grid gap-3 sm:grid-cols-2"
            >
              {problems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.text}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, y: -2 }}
                    className="group rounded-xl border border-white/10 bg-white/5 p-4 transition-all hover:border-amber-500/30 hover:bg-white/10"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg`}>
                        <Icon size={18} />
                      </div>
                      <span className="text-sm font-bold text-white">{item.text}</span>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <motion.button
                onClick={openWizard}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="cta-primary group"
              >
                Solicitar avaliação
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="cta-secondary-dark"
              >
                Preencher formulário
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="surface-card-dark overflow-hidden"
          >
            {/* Image */}
            <div className="relative overflow-hidden rounded-2xl">
              <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
                src="https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=800&h=600&fit=crop"
                alt="Conserto de micro-ondas"
                className="h-[240px] w-full object-cover md:h-[280px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
            </div>

            {/* Features */}
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
              >
                <CheckCircle2 className="text-amber-400" size={22} />
                <h3 className="mt-3 text-base font-black tracking-tight text-white">Diagnóstico objetivo</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Menos conversa solta e mais clareza sobre o defeito principal.
                </p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:bg-white/10"
              >
                <Clock className="text-amber-400" size={22} />
                <h3 className="mt-3 text-base font-black tracking-tight text-white">Resposta mais rápida</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  O atendimento começa melhor preparado para orientar o próximo passo.
                </p>
              </motion.div>
            </div>

            {/* Info Banner */}
            <motion.div
              whileHover={{ scale: 1.01 }}
              className="mt-4 rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-500/10 to-amber-600/5 p-4"
            >
              <div className="flex items-start gap-3">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-amber-400" />
                <p className="text-sm leading-relaxed text-slate-300">
                  A página prioriza conserto de micro-ondas como frente principal e deixa montagem como serviço complementar, sem confundir o usuário.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MicrowaveService;
