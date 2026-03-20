import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Bot, Loader2, Send, X } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import {
  leadBrain,
  type LeadAnswers,
  type LeadChoice,
  validateLeadField,
  buildLeadSummary,
  detectLeadProfile,
  getLeadProfileLabel,
  buildWhatsAppUrl,
  formatPhone,
} from '../lib/leadBrain';

type ChatMessage = {
  id: string;
  sender: 'bot' | 'user';
  text: string | React.ReactNode;
};

/**
 * Main component that manages the wizard visibility and its entry/exit animations.
 * By using a separate WizardInternal component, we ensure that all wizard-related
 * state is naturally reset when the wizard is closed (unmounted).
 */
export default function ConversationWizard() {
  const { isOpen, closeWizard } = useWizard();

  return (
    <AnimatePresence>
      {isOpen && <WizardInternal closeWizard={closeWizard} />}
    </AnimatePresence>
  );
}

function WizardInternal({ closeWizard }: { closeWizard: () => void }) {
  const [currentNodeId, setCurrentNodeId] = useState<string>(leadBrain.startStepId);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [leadData, setLeadData] = useState<LeadAnswers>({});
  const leadDataRef = useRef<LeadAnswers>({});

  const [isTyping, setIsTyping] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [inputError, setInputError] = useState<string | null>(null);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const messagesViewportRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const chatHistoryRef = useRef<ChatMessage[]>([]);

  // Lock body scroll when the wizard is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    leadDataRef.current = leadData;
  }, [leadData]);

  useEffect(() => {
    chatHistoryRef.current = chatHistory;
  }, [chatHistory]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const viewport = messagesViewportRef.current;
      if (!viewport) return;

      viewport.scrollTo({
        top: viewport.scrollHeight,
        behavior: 'smooth',
      });

      chatEndRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'end',
      });
    }, 120);

    return () => window.clearTimeout(timer);
  }, [chatHistory, isTyping, isRedirecting, inputError, currentNodeId]);

  useEffect(() => {
    let isMounted = true;
    const node = leadBrain.steps[currentNodeId];
    if (!node) return;

    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        typingTimeoutRef.current = window.setTimeout(() => resolve(), ms);
      });

    const processNode = async () => {
      setIsTyping(true);

      const questionText = typeof node.question === 'string' ? node.question : '';
      const delay = Math.min(Math.max(questionText.length * 15, 600), 1200);

      await sleep(delay);
      if (!isMounted) return;

      setIsTyping(false);

      setChatHistory((prev) => [
        ...prev,
        { id: `${currentNodeId}-${Date.now()}`, sender: 'bot', text: node.question },
      ]);

      if ('helpText' in node && node.helpText) {
        await sleep(350);
        if (!isMounted) return;

        setChatHistory((prev) => [
          ...prev,
          {
            id: `${currentNodeId}-help-${Date.now()}`,
            sender: 'bot',
            text: node.helpText,
          },
        ]);
      }

      if (node.type === 'summary') {
        await sleep(450);
        if (!isMounted) return;

        const summaryItems = buildLeadSummary(leadDataRef.current);
        const profile = detectLeadProfile(leadDataRef.current);
        const profileLabel = getLeadProfileLabel(profile);

        const summaryContent = (
          <div className="mt-1 flex w-full flex-col gap-2 text-[14px]">
            <div className="mb-2 border-b border-slate-200 pb-2 text-sm font-black text-amber-600">
              {profileLabel}
            </div>

            {summaryItems.map((item, index) => (
              <div key={`${item.label}-${index}`} className="mb-1.5 flex flex-col">
                <span className="text-[11px] font-black uppercase tracking-[0.16em] text-slate-500">
                  {item.label}
                </span>
                <span className="font-medium leading-snug text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        );

        setChatHistory((prev) => [
          ...prev,
          { id: `summary-content-${Date.now()}`, sender: 'bot', text: summaryContent },
        ]);

        await sleep(1200);
        if (!isMounted) return;

        setCurrentNodeId(node.nextStepId);
      }
    };

    const alreadyShown = chatHistoryRef.current.some((msg) =>
      msg.id.startsWith(`${currentNodeId}-`)
    );

    if (!alreadyShown) {
      void processNode();
    }

    return () => {
      isMounted = false;

      if (typingTimeoutRef.current) {
        window.clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    };
  }, [currentNodeId]);

  const handleChoiceSelect = (choice: LeadChoice) => {
    setChatHistory((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: 'user', text: choice.label },
    ]);

    const node = leadBrain.steps[currentNodeId];

    let newLeadData = { ...leadData };

    if (node.type === 'choice' && 'field' in node && node.field) {
      newLeadData[node.field] = choice.value;
    }

    if (choice.set) {
      newLeadData = { ...newLeadData, ...choice.set };
    }

    setLeadData(newLeadData);
    setCurrentNodeId(choice.nextStepId);
  };

  const handleInputSubmit = (value: string, isSkip = false) => {
    const node = leadBrain.steps[currentNodeId];
    if (node?.type !== 'text') return;

    const trimmed = value.trim();

    if (!isSkip) {
      const error = validateLeadField(trimmed, node.validations);
      if (error) {
        setInputError(error);
        return;
      }
    }

    setInputError(null);

    setChatHistory((prev) => [
      ...prev,
      {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: isSkip && node.skipLabel ? node.skipLabel : trimmed,
      },
    ]);

    if (!isSkip) {
      setLeadData((prev) => ({ ...prev, [node.field]: trimmed }));
    }

    setInputVal('');
    setCurrentNodeId(node.nextStepId);
  };

  const handleWhatsAppRedirect = async () => {
    setIsRedirecting(true);

    const url = buildWhatsAppUrl(leadDataRef.current);

    await new Promise((resolve) => setTimeout(resolve, 650));
    window.location.assign(url);
    setIsRedirecting(false);
  };

  const currentNode = leadBrain.steps[currentNodeId];
  const isNodeReady =
    Boolean(currentNode) &&
    chatHistory.some((msg) => msg.id.startsWith(`${currentNodeId}-`)) &&
    !isTyping;

  const answeredCount = chatHistory.filter((msg) => msg.sender === 'user').length;
  const progress = currentNode?.type === 'terminal' ? 100 : Math.min(18 + answeredCount * 11, 92);

  return (
    <motion.div className="fixed inset-0 z-[100] flex items-end justify-end bg-slate-900/65 backdrop-blur-sm sm:p-6 lg:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeWizard}
        className="absolute inset-0 cursor-pointer transition-colors"
      />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.98 }}
        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
        className="relative z-10 grid h-[100dvh] w-full grid-rows-[auto,minmax(0,1fr),auto] overflow-hidden bg-slate-50 shadow-2xl sm:h-[680px] sm:max-h-[88dvh] sm:max-w-[430px] sm:rounded-[2rem] sm:border sm:border-slate-200/60"
      >
        <div className="border-b border-slate-800 bg-slate-950 px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] md:px-5 md:pb-5 md:pt-5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-3">
                <div className="relative shrink-0">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20 md:h-11 md:w-11">
                    <Bot size={20} strokeWidth={2.5} />
                  </div>
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-slate-950 bg-green-500" />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-black tracking-tight text-white">
                    Assistente Carlos
                  </h3>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-amber-400">
                    Guiado • Leva cerca de 1 minuto
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={closeWizard}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-all hover:bg-white/10 active:scale-95"
              aria-label="Fechar chat"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
              <span>Progresso do atendimento</span>
              <span>{Math.round(progress)}%</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-300"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        <div className="min-h-0 overflow-hidden bg-slate-100/80">
          <div
            ref={messagesViewportRef}
            className="custom-scrollbar h-full overflow-y-auto overscroll-contain px-3 py-3 sm:px-4 sm:py-4 md:px-5"
          >
            <div className="flex min-h-full flex-col gap-4 sm:gap-5">
              {chatHistory.map((msg) => {
                const isBot = msg.sender === 'bot';

                return (
                  <div
                    key={msg.id}
                    className={`flex max-w-[90%] items-end gap-2 sm:max-w-[85%] ${
                      isBot ? 'self-start' : 'self-end'
                    }`}
                  >
                    {isBot && (
                      <div className="mb-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-sm sm:h-7 sm:w-7">
                        <Bot size={13} />
                      </div>
                    )}

                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-2xl px-3.5 py-3 text-[13px] leading-relaxed shadow-sm sm:px-4 sm:text-[14px] ${
                        isBot
                          ? 'rounded-bl-none border border-slate-200/70 bg-white text-slate-700'
                          : 'rounded-br-none bg-slate-900 text-white'
                      }`}
                    >
                      {msg.text}
                    </motion.div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex max-w-[90%] items-end gap-2 self-start sm:max-w-[85%]">
                  <div className="mb-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-sm sm:h-7 sm:w-7">
                    <Bot size={13} />
                  </div>

                  <div className="flex h-[44px] items-center rounded-2xl rounded-bl-none border border-slate-200/70 bg-white px-4 shadow-sm">
                    <div className="flex items-center gap-1.5">
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                        className="h-1.5 w-1.5 rounded-full bg-slate-400"
                      />
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                        className="h-1.5 w-1.5 rounded-full bg-slate-400"
                      />
                      <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                        className="h-1.5 w-1.5 rounded-full bg-slate-400"
                      />
                    </div>
                  </div>
                </div>
              )}

              {isRedirecting && (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Loader2 size={32} className="animate-spin text-amber-500" />
                  <p className="mt-4 text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
                    Montando sua mensagem
                  </p>
                  <p className="mt-2 max-w-[260px] text-sm leading-relaxed text-slate-600">
                    Estamos preparando o contexto para abrir o WhatsApp com o pedido organizado.
                  </p>
                </div>
              )}

              <div ref={chatEndRef} className="h-1 shrink-0" />
            </div>
          </div>
        </div>

        {!isTyping && !isRedirecting && currentNode && isNodeReady && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-t border-slate-200/70 bg-white/95 px-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur supports-[backdrop-filter]:bg-white/90 sm:px-4 md:px-5 md:py-4"
          >
            {currentNode.type === 'choice' && 'choices' in currentNode && (
              <div className="space-y-2.5">
                <div className="max-h-[38dvh] overflow-y-auto overscroll-contain pr-1 sm:max-h-[320px]">
                  <div className="flex flex-col gap-2.5">
                    {currentNode.choices.map((choice, index) => (
                      <motion.button
                        key={choice.id}
                        onClick={() => handleChoiceSelect(choice)}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04 }}
                        whileTap={{ scale: 0.99 }}
                        className="group flex min-h-[52px] w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-[13px] font-semibold text-slate-700 shadow-sm transition-all hover:border-amber-400 hover:bg-amber-50/60 sm:text-[14px]"
                      >
                        <span className="pr-3 leading-snug">{choice.label}</span>
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-400 transition-all group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:text-slate-950">
                          <ArrowRight size={14} />
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentNode.type === 'text' && (
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <input
                        type="text"
                        value={inputVal}
                        autoFocus
                        onChange={(e) => {
                          const value =
                            currentNode.field === 'phone'
                              ? formatPhone(e.target.value)
                              : e.target.value;

                          setInputVal(value);
                          if (inputError) setInputError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            handleInputSubmit(inputVal);
                          }
                        }}
                        placeholder={currentNode.placeholder || 'Sua resposta...'}
                        className={`w-full rounded-2xl border px-4 py-3.5 text-[14px] font-medium text-slate-800 outline-none transition-all ${
                          inputError
                            ? 'border-red-500 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                            : 'border-slate-200 bg-slate-50 focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10'
                        } placeholder:text-slate-400`}
                      />
                    </div>

                    <button
                      onClick={() => handleInputSubmit(inputVal)}
                      disabled={!inputVal.trim()}
                      title="Enviar mensagem"
                      aria-label="Enviar mensagem"
                      className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-slate-950 shadow-md transition-all hover:bg-amber-400 active:scale-95 disabled:cursor-not-allowed disabled:border disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      <Send
                        size={18}
                        className={
                          inputVal.trim()
                            ? 'translate-x-[2px] -translate-y-[2px] transition-transform'
                            : ''
                        }
                      />
                    </button>
                  </div>

                  {inputError && (
                    <span className="px-1 text-xs font-semibold text-red-500">{inputError}</span>
                  )}
                </div>

                {currentNode.allowSkip && (
                  <button
                    onClick={() => handleInputSubmit('', true)}
                    title={currentNode.skipLabel || 'Pular esta etapa'}
                    className="w-full py-1 text-center text-[11px] font-black uppercase tracking-[0.15em] text-slate-400 transition-colors hover:text-slate-600"
                  >
                    {currentNode.skipLabel || 'Pular esta etapa'}
                  </button>
                )}
              </div>
            )}

            {currentNode.type === 'terminal' && (
              <div className="space-y-3">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-relaxed text-slate-700">
                  Seu resumo está pronto. O próximo clique abre o WhatsApp com o contexto organizado.
                </div>

                <button
                  onClick={handleWhatsAppRedirect}
                  className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-4 py-4 text-sm font-black uppercase tracking-[0.15em] text-white shadow-lg shadow-[#25D366]/25 transition-all hover:bg-[#1EBE5D] active:scale-[0.98]"
                >
                  Ir para o WhatsApp
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}
