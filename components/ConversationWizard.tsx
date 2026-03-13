import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Loader2, ArrowRight } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import leadBrain from '../lib/leadBrain.json';
import { trackAndRedirect } from '../lib/leadTracker';
import ImageUpload from './ImageUpload';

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
    whatsapp?: {
        phone_e164_field: string;
        message_template: string[];
    };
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

    useEffect(() => {
        leadDataRef.current = leadData;
    }, [leadData]);

    useEffect(() => {
        const timer = setTimeout(() => {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }, 150);
        return () => clearTimeout(timer);
    }, [chatHistory, isTyping, isRedirecting]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden'; // Evita scroll na página no mobile
        } else {
            document.body.style.overflow = 'unset';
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
        }
    }, [isOpen]);

    const formatTemplate = (templateArr: string[], data: any) => {
        let text = templateArr.join('\n');
        text = text.replace(/\{#if (\w+)\}([\s\S]*?)\{\/if\}/g, (_, field, content) => {
            return data[field] ? content : '';
        });
        text = text.replace(/\{(\w+)\}/g, (_, field) => {
            return data[field] || '';
        });
        return text.trim();
    };

    useEffect(() => {
        if (!isOpen) return;
        let isMounted = true;
        const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
        if (!node) return;

        const sleep = (ms: number) =>
            new Promise<void>((res) => {
                typingTimeoutRef.current = window.setTimeout(() => res(), ms);
            });

        const processNode = async () => {
            if (node.set) {
                setLeadData((prev) => ({ ...prev, ...node.set }));
            }

            if (node.text) {
                setIsTyping(true);
                const delay = Math.min(Math.max((node.text.length) * 15, 600), 1200);
                await sleep(delay);
                if (!isMounted) return;
                setIsTyping(false);

                setChatHistory((prev) => [
                    ...prev,
                    { id: `${currentNodeId}-${Date.now()}`, sender: 'bot', text: node.text! },
                ]);
            }

            if (node.type === 'compute') {
                const currentData = { ...leadDataRef.current };
                if (node.compute?.lead_summary?.template) {
                    let summaryStr: string = node.compute.lead_summary.template;
                    summaryStr = summaryStr.replace(/{(\w+)}/g, (_match: string, p1: string) => {
                        const val = currentData[p1];
                        if (val === true) return ` (sim)`;
                        if (val === false) return ` (não)`;
                        return val ? String(val) : '';
                    });
                    currentData.lead_summary = summaryStr.trim();
                }
                setLeadData(currentData);
                if (node.next) setCurrentNodeId(node.next);
                return;
            }

            if (node.type === 'message' && node.next) {
                const hasInteractive = (Array.isArray(node.choices) && node.choices.length > 0);
                if (!hasInteractive) {
                    await sleep(300);
                    if (!isMounted) return;
                    setCurrentNodeId(node.next);
                }
            }

            if (node.type === 'output') {
                await sleep(1200);
                if (!isMounted) return;
                handleWhatsAppRedirect(node);
            }
        };

        processNode();

        return () => {
            isMounted = false;
            if (typingTimeoutRef.current) {
                window.clearTimeout(typingTimeoutRef.current);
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

    const handleInputSubmit = (value: string) => {
        const trimmed = value.trim();
        const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
        if (!node?.next) return;

        if (trimmed) {
            setChatHistory((prev) => [
                ...prev,
                { id: `user-${Date.now()}`, sender: 'user', text: trimmed },
            ]);
            if (node.field) {
                setLeadData((prev) => ({ ...prev, [node.field as string]: trimmed }));
            }
        }
        setInputVal('');
        setCurrentNodeId(node.next);
    };

    const handleWhatsAppRedirect = async (node: LeadBrainNode) => {
        setIsRedirecting(true);
        const finalData = leadDataRef.current;
        const message = formatTemplate(node.whatsapp?.message_template || [], finalData);
        const serviceName = finalData.service_type === 'microondas' ? 'Micro-ondas' : 'Montagem de Móveis';
        const serviceStr = `${serviceName} - ${finalData.lead_summary || ''}`;

        await new Promise(res => setTimeout(res, 500));

        try {
            await trackAndRedirect({
                name: String(finalData.contact_name || ''),
                service: serviceStr,
                whatsapp: String(finalData.whatsapp_number || ''),
                cep: '',
                address: String(finalData.city_or_neighborhood || ''),
                photo_url: String(finalData.photo_url || ''),
            }, message);
        } catch (err) {
            console.error('Erro no redirecionamento:', err);
        } finally {
            setIsRedirecting(false);
        }
    };

    if (!isOpen) return null;

    const currentNode: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
    const isOutputNode = currentNode?.type === 'output';

    return (
        <AnimatePresence>
            {isOpen && (
                // O contêiner agora usa sm:items-end sm:justify-end para colar a caixa no canto inferior direito
                <div className="fixed inset-0 z-[100] flex flex-col justify-end items-center sm:items-end sm:justify-end sm:p-6 lg:p-8 bg-slate-900/60 sm:bg-slate-900/40 backdrop-blur-sm pointer-events-auto">

                    {/* Fundo clicável para fechar o chat */}
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={closeWizard}
                        className="absolute inset-0 cursor-pointer"
                    />

                    {/* Chat Widget Container */}
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                        // A propriedade estática style={ maxWidth: '420px' } garante de forma absoluta que NUNCA irá esticar para a tela inteira num PC
                        className="relative w-full h-full sm:h-[600px] sm:max-h-[85vh] bg-slate-50 sm:rounded-[2rem] flex flex-col shadow-2xl sm:border border-slate-200/60 overflow-hidden z-10 flex-shrink-0"
                        style={{ maxWidth: '420px' }}
                    >
                        {/* Header Premium do Chat */}
                        <div className="flex items-center justify-between p-4 md:p-5 bg-slate-950 border-b border-slate-800 shrink-0 shadow-sm cursor-default">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/20">
                                        <Bot size={22} className="text-slate-950" strokeWidth={2.5} />
                                    </div>
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-950 rounded-full"></span>
                                </div>
                                <div>
                                    <h3 className="font-black text-white text-[15px] tracking-tight leading-none mb-1">Assistente Carlos</h3>
                                    <p className="text-[10px] font-bold text-amber-500 uppercase tracking-widest leading-none">Online Agora</p>
                                </div>
                            </div>
                            <button
                                onClick={closeWizard}
                                className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full transition-all active:scale-90"
                                aria-label="Fechar Chat"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Área de Mensagens (Rolagem) */}
                        <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-5 bg-slate-50 scroll-smooth custom-scrollbar relative">
                            {chatHistory.map((msg) => {
                                const isBot = msg.sender === 'bot';
                                return (
                                    <div key={msg.id} className={`flex gap-2 items-end max-w-[85%] ${isBot ? 'self-start' : 'self-end'}`}>
                                        {isBot && (
                                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0 mb-1 shadow-sm">
                                                <Bot size={14} className="text-slate-950" />
                                            </div>
                                        )}
                                        <motion.div
                                            initial={{ opacity: 0, y: 5 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className={`p-3.5 px-4 shadow-sm text-[14px] md:text-[15px] leading-relaxed font-medium ${isBot
                                                    ? 'bg-white text-slate-700 rounded-2xl rounded-bl-none border border-slate-200/60'
                                                    : 'bg-slate-900 text-white rounded-2xl rounded-br-none'
                                                }`}
                                        >
                                            {msg.text}
                                        </motion.div>
                                    </div>
                                );
                            })}

                            {isTyping && (
                                <div className="flex gap-2 items-end self-start max-w-[85%]">
                                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0 mb-1 shadow-sm">
                                        <Bot size={14} className="text-slate-950" />
                                    </div>
                                    <motion.div
                                        initial={{ opacity: 0, y: 5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-white border border-slate-200/60 rounded-2xl rounded-bl-none p-4 shadow-sm flex items-center h-[44px] md:h-[48px]"
                                    >
                                        <div className="flex gap-1.5 items-center justify-center">
                                            <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                            <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                            <motion.span animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 bg-slate-400 rounded-full" />
                                        </div>
                                    </motion.div>
                                </div>
                            )}

                            {isRedirecting && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center py-8 text-amber-500">
                                    <Loader2 size={32} className="animate-spin mb-3" />
                                    <p className="font-black text-[11px] uppercase tracking-widest text-slate-500">Conectando...</p>
                                </motion.div>
                            )}

                            <div ref={chatEndRef} className="h-2 shrink-0" />
                        </div>

                        {/* Controles de Interação (Botões / Input) */}
                        {!isTyping && !isRedirecting && currentNode && (
                            <div className="p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:p-5 bg-white border-t border-slate-200/60 z-10 shrink-0">

                                {/* Botões (Múltipla Escolha) */}
                                {(currentNode.type === 'choice' || currentNode.type === 'message') && currentNode.choices && (
                                    <div className="flex flex-col gap-2.5">
                                        {currentNode.choices.map((choice) => (
                                            <button
                                                key={choice.id}
                                                onClick={() => handleChoiceSelect(choice)}
                                                className="w-full bg-white border border-slate-200 hover:border-amber-500 hover:bg-amber-50/50 text-slate-700 p-4 rounded-[1rem] transition-all text-left font-semibold text-[13px] md:text-sm flex items-center justify-between group shadow-sm active:scale-[0.98]"
                                            >
                                                {choice.label}
                                                <div className="w-7 h-7 rounded-full bg-slate-50 border border-slate-200 text-slate-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 group-hover:text-slate-950 transition-all shadow-sm">
                                                    <ArrowRight size={14} />
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}

                                {/* Entrada de Texto Livre */}
                                {currentNode.type === 'input' && (
                                    <div className="flex flex-col gap-3">
                                        {currentNode.field === 'photo_url' && (
                                            <div className="rounded-[1rem] overflow-hidden border border-slate-200/60 bg-slate-50 p-2 mb-1">
                                                <ImageUpload
                                                    onUploadSuccess={(url) => {
                                                        if (url) {
                                                            setInputVal(url);
                                                        }
                                                    }}
                                                />
                                            </div>
                                        )}
                                        <div className="flex items-end gap-2">
                                            <div className="flex-1 relative">
                                                <input
                                                    type="text"
                                                    value={inputVal}
                                                    autoFocus
                                                    onChange={(e) => setInputVal(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleInputSubmit(inputVal)}
                                                    placeholder={currentNode.field === 'photo_url' ? "Ou cole o link aqui..." : "Sua resposta..."}
                                                    className="w-full bg-slate-50 border border-slate-200 rounded-[1rem] px-4 py-3.5 outline-none focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all font-medium text-slate-800 placeholder:text-slate-400 text-[14px] shadow-inner"
                                                />
                                            </div>
                                            <button
                                                onClick={() => handleInputSubmit(inputVal)}
                                                disabled={!inputVal.trim() && currentNode.field !== 'photo_url'}
                                                className="h-[52px] w-[52px] bg-amber-500 text-slate-950 rounded-[1rem] font-bold hover:bg-amber-400 transition-all disabled:opacity-50 disabled:bg-slate-100 disabled:text-slate-400 disabled:border disabled:border-slate-200 flex items-center justify-center shadow-md active:scale-95 flex-shrink-0"
                                            >
                                                <Send size={18} className={inputVal.trim() ? "translate-x-[2px] -translate-y-[2px] transition-transform" : ""} />
                                            </button>
                                        </div>

                                        <button
                                            onClick={() => handleInputSubmit('')}
                                            className="text-[11px] md:text-[12px] text-slate-400 hover:text-slate-600 font-bold py-1.5 transition-colors text-center w-full uppercase tracking-widest"
                                        >
                                            Pular esta etapa
                                        </button>
                                    </div>
                                )}

                                {/* Ação de Saída (WhatsApp) */}
                                {isOutputNode && (
                                    <button
                                        onClick={() => handleWhatsAppRedirect(currentNode)}
                                        className="w-full bg-[#25D366] text-white p-4 md:p-5 rounded-[1rem] hover:bg-[#1EBE5D] transition-all font-black text-sm uppercase tracking-widest shadow-lg shadow-[#25D366]/20 flex items-center justify-center gap-3 active:scale-[0.98]"
                                    >
                                        Ir para o WhatsApp <ArrowRight size={18} />
                                    </button>
                                )}
                            </div>
                        )}
                    </motion.div>

                </div>
            )}
        </AnimatePresence>
    );
}