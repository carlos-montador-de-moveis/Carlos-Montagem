import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { WHATSAPP_PHONE_E164 } from '../lib/contact';
import { useWizard } from '../lib/WizardContext';

const MobileStickyCTA: React.FC = () => {
  const { openWizard } = useWizard();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[60] p-4 pointer-events-none">
      <div className="flex gap-3 pointer-events-auto max-w-md mx-auto">
        <a
          href={`https://wa.me/${WHATSAPP_PHONE_E164}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-slate-900 text-white py-4 rounded-2xl flex items-center justify-center gap-2 shadow-2xl font-black text-sm uppercase tracking-wider active:scale-95 transition-transform"
        >
          <MessageCircle size={18} /> WhatsApp
        </a>
        <button
          onClick={openWizard}
          className="flex-[2] bg-amber-500 text-slate-950 py-4 rounded-2xl flex items-center justify-center gap-2 shadow-2xl font-black text-sm uppercase tracking-wider active:scale-95 transition-transform"
        >
          <MessageCircle size={20} fill="currentColor" /> Orçamento
        </button>
      </div>
      <div className="h-safe-bottom" />
    </div>
  );
};

export default MobileStickyCTA;
