import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/contact';
import { useWizard } from '../lib/WizardContext';

const MobileStickyCTA: React.FC = () => {
  const { openWizard } = useWizard();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 bottom-0 z-[70] p-3 md:hidden"
      >
        <div className="mx-auto max-w-md rounded-2xl border border-white/10 bg-slate-950/92 p-2 shadow-2xl backdrop-blur-2xl">
          <div className="grid grid-cols-[0.92fr,1.08fr] gap-2">
            <motion.a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3.5 text-[10px] font-black uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/10"
            >
              <PhoneCall size={15} />
              WhatsApp
            </motion.a>
            <motion.button
              onClick={openWizard}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-3 py-3.5 text-[10px] font-black uppercase tracking-[0.14em] text-slate-950 shadow-lg shadow-amber-500/25"
            >
              <MessageCircle size={15} fill="currentColor" />
              Orçamento guiado
            </motion.button>
          </div>
        </div>
        <div className="h-safe-bottom" />
      </motion.div>
    </AnimatePresence>
  );
};

export default MobileStickyCTA;
