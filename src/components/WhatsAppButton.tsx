import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PhoneCall } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/contact';

const WhatsAppButton: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed bottom-6 right-6 z-50 hidden md:block"
    >
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3"
        aria-label="Abrir WhatsApp"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {/* Tooltip */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          whileHover={{ opacity: 1, x: 0 }}
          className="translate-x-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-black text-slate-900 shadow-lg opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100"
        >
          WhatsApp direto
        </motion.div>

        {/* Button */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition-shadow group-hover:shadow-2xl group-hover:shadow-[#25D366]/40">
          <MessageSquare size={28} fill="currentColor" />
          
          {/* Notification Badge */}
          <span className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-amber-500 text-slate-950">
            <PhoneCall size={11} />
          </span>

          {/* Pulse Animation */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
        </div>
      </motion.a>
    </motion.div>
  );
};

export default WhatsAppButton;
