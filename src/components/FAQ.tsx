import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, HelpCircle, Minus, Plus } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/contact';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onToggle, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`rounded-2xl border transition-all duration-300 ${
        isOpen
          ? 'border-amber-300 bg-amber-50/70 shadow-soft'
          : 'border-slate-200 bg-white hover:border-slate-300'
      }`}
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span
          className={`text-base font-black tracking-tight transition-colors md:text-lg ${
            isOpen ? 'text-amber-700' : 'text-slate-950'
          }`}
        >
          {question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all ${
            isOpen ? 'bg-amber-500 text-slate-950' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-sm leading-relaxed text-slate-600 md:text-base">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Atendem aos sábados?',
      answer:
        'A disponibilidade é alinhada no atendimento. A página organiza o primeiro contato para essa conversa ficar mais rápida.',
    },
    {
      question: 'Quais formas de pagamento costumam ser aceitas?',
      answer:
        'Essa definição é combinada no atendimento, depois que o serviço fica mais claro e o contexto está organizado.',
    },
    {
      question: 'Fazem desmontagem para mudança?',
      answer:
        'Sim. Esse tipo de demanda entra no fluxo de montagem, desmontagem e remontagem conforme a necessidade.',
    },
    {
      question: 'Como funciona a garantia no conserto de micro-ondas?',
      answer:
        'A comunicação de garantia fica mais transparente quando o problema já está identificado. A página destaca 90 dias quando aplicável ao serviço.',
    },
    {
      question: 'Posso pedir orçamento sem ter todas as informações?',
      answer:
        'Pode. O fluxo foi pensado exatamente para ajudar a coletar o mínimo necessário e levar isso ao WhatsApp sem travar o usuário.',
    },
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section-padding bg-white scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.85fr,1.15fr] lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-kicker">
              <HelpCircle size={14} />
              FAQ
            </span>
            <h2 className="section-title">
              Dúvidas comuns antes de seguir para o{' '}
              <span className="text-amber-500">WhatsApp</span>.
            </h2>
            <p className="section-copy">
              Em vez de deixar a pessoa insegura, a FAQ responde o básico e empurra a conversa para a ação certa.
            </p>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="surface-card mt-8"
            >
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                Ainda prefere falar direto?
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                Dá para abrir a conversa e explicar a necessidade sem passar pelo fluxo guiado.
              </p>
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="cta-secondary mt-5 group"
              >
                Conversar agora
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </motion.a>
            </motion.div>
          </motion.div>

          {/* FAQ List */}
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onToggle={() => handleToggle(index)}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
