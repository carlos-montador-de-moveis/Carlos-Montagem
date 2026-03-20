import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Loader2, MapPin, MessageCircle, Send, Sparkles, User, Wrench, X, Zap } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';

interface ViaCepResponse {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

const initialFormState = {
  name: '',
  service: 'Conserto Micro-ondas (Geral)',
  whatsapp: '',
  cep: '',
  address: '',
};

const ContactForm: React.FC = () => {
  const { openWizard } = useWizard();
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [isLoadingCep, setIsLoadingCep] = useState(false);
  const [cepError, setCepError] = useState('');
  const [touched, setTouched] = useState<Record<string, boolean>>({});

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
        setFormData((prev) => ({ ...prev, address: '' }));
      } else {
        const address = `${data.logradouro}${data.logradouro ? ', ' : ''}${data.bairro} - ${data.localidade}/${data.uf}`.trim();
        setFormData((prev) => ({ ...prev, address }));
      }
    } catch (error) {
      setCepError('Erro ao consultar CEP');
      setFormData((prev) => ({ ...prev, address: '' }));
    } finally {
      setIsLoadingCep(false);
    }
  }, []);

  useEffect(() => {
    const cleanCep = formData.cep.replace(/\D/g, '');
    if (cleanCep.length === 8) {
      void fetchAddress(formData.cep);
    }
  }, [fetchAddress, formData.cep]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setShowSuccessToast(true);
    setFormData(initialFormState);
    setCepError('');
    setTouched({});
    setTimeout(() => setShowSuccessToast(false), 5000);
    setIsSubmitting(false);
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const getFieldError = (field: string, value: string): string | null => {
    if (!touched[field]) return null;

    switch (field) {
      case 'name':
        return value.length < 2 ? 'Informe seu nome completo' : null;
      case 'whatsapp':
        const digits = value.replace(/\D/g, '');
        return digits.length < 10 ? 'Informe um WhatsApp válido' : null;
      case 'cep':
        const cepDigits = value.replace(/\D/g, '');
        return cepDigits.length > 0 && cepDigits.length !== 8 ? 'CEP inválido' : null;
      default:
        return null;
    }
  };

  return (
    <section id="contact" className="section-padding bg-slate-950 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] rounded-full bg-amber-500/8 blur-[100px]" />
        <div className="absolute -right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-amber-600/5 blur-[80px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.88fr,1.12fr] lg:gap-10">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-kicker-dark">Contato</span>
            <h2 className="section-title-dark">
              Prefere preencher manualmente?{' '}
              <span className="text-amber-400">Sem problema.</span>
            </h2>
            <p className="section-copy-dark max-w-xl">
              O atendimento guiado continua sendo o caminho mais rápido, mas este formulário deixa uma alternativa limpa para quem prefere enviar tudo de uma vez.
            </p>

            <div className="mt-8 grid gap-4">
              {/* Recommended Flow Card */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="surface-card-dark p-5"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg">
                    <Sparkles size={20} />
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                      Fluxo recomendado
                    </p>
                    <p className="mt-2 text-base font-bold text-white">
                      Triagem guiada com menos retrabalho
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      Ideal para quem quer responder poucas etapas e já chegar no WhatsApp com o pedido organizado.
                    </p>
                  </div>
                </div>
                <motion.button
                  onClick={openWizard}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="cta-primary mt-5 w-full sm:w-auto"
                >
                  Usar assistente rápido
                  <ArrowRight size={16} />
                </motion.button>
              </motion.div>

              {/* Benefits Card */}
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="surface-card-dark p-5"
              >
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                  O que este formulário resolve
                </p>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  {[
                    'Coleta os dados principais sem depender do chat.',
                    'Preenche o endereço com CEP para reduzir erro manual.',
                    'Abre o WhatsApp com a mensagem mais organizada.',
                  ].map((item, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle size={18} className="mt-0.5 shrink-0 text-amber-400" />
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="surface-card p-4 md:p-6"
          >
            <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-4 md:p-6 shadow-soft">
              <div className="grid gap-5">
                {/* Name & WhatsApp */}
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                      Nome
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onBlur={() => handleBlur('name')}
                        className={`input-field pl-12 ${
                          getFieldError('name', formData.name) ? 'input-field-error' : ''
                        }`}
                        placeholder="Seu nome"
                      />
                    </div>
                    {getFieldError('name', formData.name) && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {getFieldError('name', formData.name)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                      WhatsApp
                    </label>
                    <div className="relative">
                      <MessageCircle className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        onBlur={() => handleBlur('whatsapp')}
                        className={`input-field pl-12 ${
                          getFieldError('whatsapp', formData.whatsapp) ? 'input-field-error' : ''
                        }`}
                        placeholder="(11) 9..."
                      />
                    </div>
                    {getFieldError('whatsapp', formData.whatsapp) && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {getFieldError('whatsapp', formData.whatsapp)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Service & CEP */}
                <div className="grid gap-5 md:grid-cols-[0.95fr,1.05fr]">
                  <div>
                    <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                      Serviço
                    </label>
                    <div className="relative">
                      <select
                        className="input-field appearance-none pr-12"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      >
                        <option value="Conserto Micro-ondas (Geral)">Conserto de micro-ondas</option>
                        <option value="Montagem Geral">Montagem de móveis</option>
                        <option value="Desmontagem / Remontagem">Desmontagem / remontagem</option>
                        <option value="Instalação de painel / suporte">Instalação de painel / suporte</option>
                      </select>
                      <Wrench className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-500" size={16} />
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                      CEP
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input
                        type="text"
                        value={formData.cep}
                        onChange={(e) => setFormData({ ...formData, cep: e.target.value })}
                        onBlur={() => handleBlur('cep')}
                        className={`input-field pl-12 pr-12 ${
                          cepError || getFieldError('cep', formData.cep) ? 'input-field-error' : ''
                        }`}
                        placeholder="00000-000"
                      />
                      {isLoadingCep && (
                        <Loader2 className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-amber-500" size={16} />
                      )}
                    </div>
                    {(cepError || getFieldError('cep', formData.cep)) && (
                      <p className="mt-1 text-xs font-semibold text-red-500">
                        {cepError || getFieldError('cep', formData.cep)}
                      </p>
                    )}
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                    Endereço
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-slate-400" size={18} />
                    <textarea
                      rows={4}
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="input-field resize-none pl-12"
                      placeholder="Rua, bairro e referência"
                    />
                  </div>
                </div>

                {/* Info Banner */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="rounded-xl border border-amber-200 bg-amber-50 p-4"
                >
                  <div className="flex items-start gap-3">
                    <Zap className="mt-0.5 shrink-0 text-amber-600" size={18} />
                    <p className="text-sm leading-relaxed text-slate-700">
                      Depois do envio, a mensagem segue para o WhatsApp com os dados organizados para continuar o atendimento.
                    </p>
                  </div>
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  className="cta-primary w-full disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Enviar solicitação
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success Toast */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-8 left-1/2 z-[90] flex -translate-x-1/2 items-center gap-3 rounded-2xl bg-emerald-500 px-6 py-4 text-white shadow-2xl"
          >
            <CheckCircle size={20} />
            <span className="text-sm font-black uppercase tracking-[0.15em]">
              Dados enviados com sucesso
            </span>
            <button
              onClick={() => setShowSuccessToast(false)}
              className="ml-2 opacity-80 transition-opacity hover:opacity-100"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ContactForm;
