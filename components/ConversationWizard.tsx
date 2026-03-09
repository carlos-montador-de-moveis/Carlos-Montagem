import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { X, Send, Bot, CheckCircle2, ArrowRight, Loader2, Sparkles } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import leadBrain from '../lib/leadBrain.json';
import { trackAndRedirect } from '../lib/leadTracker';
import { generateWhatsAppMessage } from '../lib/openrouter';

type ChatMessage = {
    id: string;
    sender: 'bot' | 'user';
    text: string;
};

type LeadBrainNode = {
    type?: 'message' | 'choice' | 'input' | 'compute' | 'output';
    text?: string;
    next?: string;
    field?: string;
    set?: Record<string, unknown>;
    choices?: Array<{
        id: string;
        label: string;
        next: string;
        set?: Record<string, unknown>;
    }>;
    compute?: any;
};

export default function ConversationWizard() {
    const { isOpen, closeWizard } = useWizard();

    const [currentNodeId, setCurrentNodeId] = useState<string>((leadBrain as any).entry);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [leadData, setLeadData] = useState<Record<string, any>>({});
    const leadDataRef = useRef<Record<string, any>>({});
    const [isTyping, setIsTyping] = useState(false);
    const [inputVal, setInputVal] = useState('');
    const [isRedirecting, setIsRedirecting] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const typingTimeoutRef = useRef<number | null>(null);

    // Sync ref with state
    useEffect(() => {
        leadDataRef.current = leadData;
    }, [leadData]);

    // Auto-scroll logic with a small delay for content rendering
    useEffect(() => {
        const timer = setTimeout(() => {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }, 100);
        return () => clearTimeout(timer);
    }, [chatHistory, isTyping, isRedirecting]);

    // Body scroll lock
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Reset when closing
    useEffect(() => {
        if (isOpen) return;

        setCurrentNodeId((leadBrain as any).entry);
        setChatHistory([]);
        setLeadData({});
        leadDataRef.current = {};
        setIsTyping(false);
        setInputVal('');
        setIsRedirecting(false);

        if (typingTimeoutRef.current) {
            window.clearTimeout(typingTimeoutRef.current);
            typingTimeoutRef.current = null;
        }
    }, [isOpen]);

    // Handle flow logic whenever currentNodeId changes
    useEffect(() => {
        if (!isOpen) return;

        let isMounted = true;
        const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
        if (!node) return;

        const sleep = (ms: number) =>
            new Promise<void>((res) => {
                typingTimeoutRef.current = window.setTimeout(() => res(), ms);
            });

        const pushBotMessage = (text: string) => {
            setChatHistory((prev) => [
                ...prev,
                { id: `${currentNodeId}-bot-${prev.length}-${Date.now()}`, sender: 'bot', text },
            ]);
        };

        const processNode = async () => {
            const hasBotText = Boolean(node.text);
            const hasInteractive =
                (Array.isArray(node.choices) && node.choices.length > 0) || node.type === 'input';

            if (hasBotText) {
                setIsTyping(true);
                // Humanized delay based on text length
                const delay = Math.min(Math.max((node.text?.length || 0) * 15, 400), 1200);
                await sleep(delay);
                if (!isMounted) return;
                setIsTyping(false);
            }

            if (node.set) {
                setLeadData((prev) => ({ ...prev, ...node.set }));
            }

            if (node.text) {
                pushBotMessage(node.text);
            }

            if (node.type === 'message' || !node.type) {
                if (node.next && !hasInteractive) {
                    await sleep(600);
                    if (!isMounted) return;
                    setCurrentNodeId(node.next);
                }
                return;
            }

            if (node.type === 'compute') {
                const currentData = { ...leadDataRef.current };
                if (node.compute?.lead_summary?.template) {
                    let summaryStr: string = node.compute.lead_summary.template;
                    const regex = /{(\w+)}/g;
                    summaryStr = summaryStr.replace(regex, (_match: string, p1: string) => {
                        const val = currentData[p1];
                        if (val === true) return ` (sim)`;
                        if (val === false) return ` (não)`;
                        return val ? String(val) : '';
                    });
                    summaryStr = summaryStr.replace(/\s{2,}/g, ' ').trim();
                    currentData.lead_summary = summaryStr;
                }
                setLeadData(currentData);
                if (node.next) setCurrentNodeId(node.next);
                return;
            }

            if (node.type === 'output') {
                setIsRedirecting(true);
                const finalData = leadDataRef.current;
                const serviceName = finalData.service_type === 'microondas' ? 'Micro-ondas' : 'Montagem de Móveis';
                const serviceStr = `${serviceName} - ${finalData.lead_summary || 'Sem detalhes adicionais.'}`;

                // Chamada assíncrona para a IA (OpenRouter)
                let customAiMessage: string | null = null;
                try {
                    customAiMessage = await generateWhatsAppMessage({
                        ...finalData,
                        service: serviceStr
                    });
                } catch (err) {
                    console.error('Falha ao gerar mensagem com IA:', err);
                    // Fallback automático já tratado no trackAndRedirect
                }

                await sleep(1500); // Give user time to read output
                if (!isMounted) return;

                try {
                    trackAndRedirect({
                        name: String(finalData.contact_name || finalData.name || ''),
                        service: serviceStr,
                        whatsapp: String(finalData.whatsapp_number || finalData.whatsapp || ''),
                        cep: '',
                        address: String(finalData.city_or_neighborhood || finalData.address || ''),
                    }, customAiMessage || undefined);
                } catch {
                    setIsRedirecting(false);
                    pushBotMessage('Ops, não consegui abrir o WhatsApp. Você pode falar conosco direto pelo botão flutuante!');
                }
                return;
            }
        };

        processNode();

        return () => {
            isMounted = false;
            if (typingTimeoutRef.current) {
                window.clearTimeout(typingTimeoutRef.current);
                typingTimeoutRef.current = null;
            }
        };
    }, [currentNodeId, isOpen]);

    const handleChoiceSelect = (choice: any) => {
        if (!choice?.next) return;
        setChatHistory((prev) => [
            ...prev,
            { id: `user-${Date.now()}`, sender: 'user', text: choice.label },
        ]);
        if (choice.set) setLeadData((prev) => ({ ...prev, ...choice.set }));
        setCurrentNodeId(choice.next);
    };

    const handleInputSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const trimmed = inputVal.trim();
        if (!trimmed) return;

        const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
        if (!node?.next) return;

        setChatHistory((prev) => [
            ...prev,
            { id: `user-${Date.now()}`, sender: 'user', text: trimmed },
        ]);

        if (node.field) {
            setLeadData((prev) => ({ ...prev, [node.field as string]: trimmed }));
        }

        setInputVal('');
        setCurrentNodeId(node.next);
    };

    if (!isOpen) return null;

    const currentNode: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
    const hasChoices = Array.isArray(currentNode?.choices) && (currentNode?.choices?.length ?? 0) > 0;
    const isInput = currentNode?.type === 'input';

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{ zIndex: 9999 }}
                className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
            >
                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 40, scale: 0.95 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 300, mass: 0.8 }}
                    className="w-full sm:max-w-xl h-[94vh] sm:h-[85vh] bg-slate-900 sm:rounded-[2.5rem] rounded-t-[2.5rem] border border-white/10 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col relative"
                >
                    {/* Background Shine */}
                    <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/5 bg-slate-900/40 backdrop-blur-xl z-20">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/20 transform -rotate-3 group-hover:rotate-0 transition-transform">
                                    <Bot size={24} className="text-slate-950" />
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-4 border-slate-900 shadow-sm" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <h3 className="font-bold text-white tracking-tight">Assistência Carlos</h3>
                                    <div className="bg-amber-500/10 text-amber-500 text-[10px] font-black px-2 py-0.5 rounded-full border border-amber-500/20">IA</div>
                                </div>
                                <p className="text-xs text-slate-400 font-medium tracking-wide flex items-center gap-1.5">
                                    <Sparkles size={10} className="text-amber-500/60" />
                                    Orçamento instantâneo
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={closeWizard}
                            className="w-10 h-10 flex items-center justify-center text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all active:scale-90 border border-white/5"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6 custom-scrollbar scroll-smooth">
                        <LayoutGroup>
                            {chatHistory.map((msg) => (
                                <motion.div
                                    layout
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 15, scale: 0.9 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={msg.sender === 'user' ? 'max-w-[85%]' : 'max-w-[85%] flex gap-3'}>
                                        {msg.sender === 'bot' && (
                                            <div className="w-8 h-8 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                                                <Bot size={14} className="text-amber-500" />
                                            </div>
                                        )}
                                        <div
                                            className={[
                                                'px-5 py-3.5 text-[15px] leading-[1.6] shadow-xl',
                                                msg.sender === 'user'
                                                    ? 'bg-amber-500 text-slate-950 font-bold rounded-[1.5rem] rounded-tr-none shadow-amber-500/10'
                                                    : 'bg-white/5 text-slate-200 font-medium rounded-[1.5rem] rounded-tl-none border border-white/5'
                                            ].join(' ')}
                                        >
                                            {msg.text}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}

                            {isTyping && (
                                <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex justify-start">
                                    <div className="flex gap-3 max-w-[85%]">
                                        <div className="w-8 h-8 rounded-xl bg-slate-800 border border-white/5 flex items-center justify-center shrink-0 shadow-sm">
                                            <Bot size={14} className="text-amber-500" />
                                        </div>
                                        <div className="bg-white/5 border border-white/5 px-5 py-4 rounded-[1.5rem] rounded-tl-none flex gap-1.5 items-center">
                                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-amber-500/50 rounded-full" />
                                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-amber-500/50 rounded-full" />
                                            <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-amber-500/50 rounded-full" />
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {isRedirecting && (
                                <motion.div layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center pt-4">
                                    <div className="bg-amber-500/10 border border-amber-500/20 px-6 py-4 rounded-3xl flex items-center gap-4 shadow-lg shadow-amber-500/5 backdrop-blur-sm">
                                        <div className="relative">
                                            <Loader2 size={24} className="animate-spin text-amber-500" />
                                            <ArrowRight size={12} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-amber-500" />
                                        </div>
                                        <div>
                                            <p className="text-amber-500 font-black text-xs uppercase tracking-widest">Quase lá!</p>
                                            <p className="text-slate-300 text-[13px] font-medium">Abrindo seu WhatsApp...</p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </LayoutGroup>
                        <div ref={chatEndRef} className="h-4" />
                    </div>

                    {/* Composer / Options Area */}
                    {!isTyping && !isRedirecting && currentNode && (
                        <div className="p-6 bg-slate-900/60 backdrop-blur-2xl border-t border-white/5 shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.4)]">
                            {hasChoices && (
                                <div className="flex flex-wrap gap-3">
                                    {currentNode!.choices!.map((choice: any) => (
                                        <button
                                            key={choice.id}
                                            onClick={() => handleChoiceSelect(choice)}
                                            className="group relative bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white px-5 py-3.5 rounded-2xl border border-white/5 transition-all active:scale-95 flex items-center gap-3 shadow-sm"
                                        >
                                            <span className="text-[14px] font-bold tracking-tight">{choice.label}</span>
                                            <div className="w-5 h-5 bg-amber-500 rounded-lg flex items-center justify-center opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                                <CheckCircle2 size={12} className="text-slate-950" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {isInput && (
                                <form onSubmit={handleInputSubmit} className="flex gap-3">
                                    <div className="flex-1 relative group">
                                        <input
                                            type="text"
                                            value={inputVal}
                                            onChange={(e) => setInputVal(e.target.value)}
                                            placeholder="Digite aqui..."
                                            autoFocus
                                            className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 outline-none focus:border-amber-500/50 transition-all font-medium text-[15px]"
                                        />
                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none opacity-0 group-focus-within:opacity-100 transition-opacity">
                                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Enter para enviar</span>
                                        </div>
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={!inputVal.trim()}
                                        className="w-14 h-14 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center hover:bg-amber-400 disabled:opacity-50 transition-all active:scale-90 shadow-lg shadow-amber-500/20"
                                        aria-label="Enviar"
                                    >
                                        <Send size={22} />
                                    </button>
                                </form>
                            )}
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}