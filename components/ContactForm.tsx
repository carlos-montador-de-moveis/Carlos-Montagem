import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, MessageCircle, MapPin, Loader2, CheckCircle, Zap, X, Sparkles } from 'lucide-react';
import { trackAndRedirect } from '../lib/leadTracker';
import { useWizard } from '../lib/WizardContext';

interface ViaCepResponse {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

const ContactForm: React.FC = () => {
  const { openWizard } = useWizard();
  const [formData, setFormData] = useState({
    name: '',
    service: 'Conserto Micro-ondas (Geral)',
    whatsapp: '',
    cep: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');

  const fetchAddress = useCallback(async (cep: string) => {
    const cleanCep = cep.replace(/\D/g, '');
    if (cleanCep.length !== 8) return;

    setIsLoadingCep(true);
    setCepError('');

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data: ViaCepResponse = await response.json();

      if (data.erro) {
        setCepError('CEP não encontrado');
        setFormData(prev => ({ ...prev, address: '' }));
      } else {
        const address = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
        setFormData(prev => ({ ...prev, address }));
      }
    } catch (error) {
      setCepError('Erro ao consultar CEP');
      setFormData(prev => ({ ...prev, address: '' }));
    } finally {
      setIsLoadingCep(false);
    }
  }, []);

  useEffect(() => {
    const cleanCep = formData.cep.replace(/\D/g, '');
    if (cleanCep.length === 8) {
      fetchAddress(formData.cep);
    }
  }, [formData.cep, fetchAddress]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      await trackAndRedirect(formData);
      setShowSuccessToast(true);

      setFormData({
        name: '',
        service: 'Conserto Micro-ondas (Geral)',
        whatsapp: '',
        cep: '',
        address: ''
      });

      setTimeout(() => setShowSuccessToast(false), 5000);
    } catch (error) {
      console.error('Erro ao enviar:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="alternative-contact" className="py-24 bg-slate-950/50 relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-800/50 border border-white/5 px-4 py-2 rounded-full mb-6">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Atendimento Alternativo</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Prefere preencher um formulário?
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed mb-8">
            Se você não quer usar nosso assistente inteligente, pode preencher os dados abaixo manualmente.
          </p>

          <button
            onClick={openWizard}
            className="inline-flex items-center gap-2 text-amber-500 font-bold hover:text-amber-400 transition-colors group mb-12"
          >
            <Sparkles size={18} className="group-hover:rotate-12 transition-transform" />
            Usar Assistente Rápido (Recomendado)
          </button>
        </div>

        <div className="max-w-xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-slate-900/50 border border-white/5 rounded-[2rem] p-8 md:p-10 shadow-xl">
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Nome</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm outline-none focus:border-amber-500/30 transition-all placeholder:text-slate-700"
                    placeholder="Seu nome"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Serviço</label>
                  <div className="relative">
                    <select
                      className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3.5 px-4 text-white text-sm outline-none focus:border-amber-500/30 transition-all appearance-none cursor-pointer"
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="Conserto Micro-ondas (Geral)">Conserto de Micro-ondas</option>
                      <option value="Montagem Geral">Montagem de Móveis</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                      <Zap size={14} className="text-amber-500/50" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">WhatsApp</label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                    <input
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={e => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-4 text-white text-sm outline-none focus:border-amber-500/30 transition-all placeholder:text-slate-700"
                      placeholder="(11) 9..."
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">CEP</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={18} />
                  <input
                    type="text"
                    required
                    value={formData.cep}
                    onChange={e => setFormData({ ...formData, cep: e.target.value })}
                    className="w-full bg-slate-950/50 border border-white/5 rounded-xl py-3.5 pl-12 pr-12 text-white text-sm outline-none focus:border-amber-500/30 transition-all placeholder:text-slate-700"
                    placeholder="CEP"
                  />
                  {isLoadingCep && (
                    <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-amber-500" size={16} />
                  )}
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all active:scale-[0.98] flex items-center justify-center gap-3 border border-white/5"
              >
                {isSubmitting ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <>
                    <Send size={18} />
                    Enviar Solicitação
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            {...({
              initial: { opacity: 0, y: 30 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: 30 },
              className: "fixed bottom-8 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center gap-3"
            } as any)}
          >
            <CheckCircle size={20} />
            <span className="font-black text-sm uppercase tracking-widest">Enviado com sucesso!</span>
            <button onClick={() => setShowSuccessToast(false)} className="ml-2 hover:opacity-80">
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactForm;
