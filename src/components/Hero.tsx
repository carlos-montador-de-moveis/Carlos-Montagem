import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Clock3, MapPin, MessageCircle, Microwave, PhoneCall, ShieldCheck, Wrench, Sparkles } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import { WHATSAPP_LINK } from '../lib/contact';

const metrics = [
  { icon: MapPin, text: 'Atendimento em São Paulo e Grande SP' },
  { icon: Clock3, text: 'Fluxo guiado antes do WhatsApp' },
  { icon: ShieldCheck, text: 'Garantia de 90 dias quando aplicável' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      delay: 0.3,
    },
  },
};

const Hero: React.FC = () => {
  const { openWizard } = useWizard();

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-slate-950 pb-16 pt-24 md:pt-32">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="absolute -right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-amber-400/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-amber-600/5 blur-[80px]" />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Bottom Gradient Fade */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr,0.9fr] lg:gap-12">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="pt-8 md:pt-12"
          >
            {/* Kicker */}
            <motion.div variants={itemVariants} className="section-kicker-dark">
              <Sparkles size={14} className="text-amber-400" />
              Atendimento rápido e organizado
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-6 max-w-4xl text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Conserto de micro-ondas e montagem com{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-amber-400">visual profissional</span>
                <span className="absolute -bottom-2 left-0 h-3 w-full bg-amber-500/20 -rotate-1" />
              </span>
              , resposta rápida e atendimento direto no WhatsApp.
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400 md:text-lg"
            >
              A página foi organizada para deixar o pedido claro desde o primeiro clique: você escolhe o serviço,
              recebe uma triagem simples e segue com a conversa já estruturada.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-3 sm:flex-row">
              <motion.button
                onClick={openWizard}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="cta-primary group"
              >
                <MessageCircle size={18} fill="currentColor" className="transition-transform group-hover:scale-110" />
                Solicitar orçamento
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.button>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="cta-secondary-dark"
              >
                Ver serviços
                <ArrowRight size={16} />
              </motion.a>
            </motion.div>

            {/* Metrics */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
              {metrics.map((item, index) => (
                <motion.span
                  key={item.text}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="chip-dark group cursor-default"
                >
                  <item.icon size={14} className="text-amber-400 transition-transform group-hover:scale-110" />
                  {item.text}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Card */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="surface-card-dark overflow-hidden"
          >
            <div className="grid gap-4">
              {/* Main Service Card */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-950 p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">
                      Serviço principal
                    </p>
                    <h2 className="mt-2 text-2xl font-black tracking-tight text-white">Micro-ondas</h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      Diagnóstico para falhas de aquecimento, problemas elétricos, barulho estranho e defeitos gerais.
                    </p>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20"
                  >
                    <Microwave size={24} />
                  </motion.div>
                </div>
              </motion.div>

              {/* Secondary Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-amber-400"
                  >
                    <Wrench size={22} />
                  </motion.div>
                  <h3 className="mt-4 text-lg font-black tracking-tight text-white">Montagem residencial</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Guarda-roupa, painel, armário, cama, rack e desmontagem/remontagem.
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.02, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <motion.div
                    whileHover={{ rotate: 10 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-amber-400"
                  >
                    <MapPin size={22} />
                  </motion.div>
                  <h3 className="mt-4 text-lg font-black tracking-tight text-white">Área de atendimento</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    São Paulo e Grande SP, com conversa inicial organizada para agilizar resposta.
                  </p>
                </motion.div>
              </div>

              {/* WhatsApp CTA */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-500/10 to-emerald-600/5 p-5"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">
                  Contato direto
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Quer pular a triagem guiada? Dá para abrir o WhatsApp direto e continuar o atendimento por lá.
                </p>
                <motion.a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 inline-flex items-center gap-3 rounded-xl bg-[#25D366] px-5 py-3 text-[11px] font-black uppercase tracking-[0.15em] text-white shadow-lg shadow-[#25D366]/25 transition-all hover:bg-[#1EBE5D] hover:shadow-[#25D366]/40"
                >
                  <PhoneCall size={16} />
                  Abrir WhatsApp
                </motion.a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Scroll</span>
          <div className="h-10 w-6 rounded-full border-2 border-slate-600 p-1">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-2 w-2 rounded-full bg-amber-500"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
