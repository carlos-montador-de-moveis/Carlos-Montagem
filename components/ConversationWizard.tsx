import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Loader2, ArrowRight } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import {
  carlosMontagemLeadBrain,
  CarlosLeadAnswers,
  validateCarlosLeadField,
  buildCarlosLeadSummary,
  detectCarlosLeadProfile,
  getCarlosLeadProfileLabel,
  buildCarlosMontagemWhatsAppUrl
} from '../lib/carlosMontagemLeadBrain';
import ImageUpload from './ImageUpload';

type ChatMessage = {
    id: string;
    sender: 'bot' | 'user';
    text: string | React.ReactNode;
};

export default function ConversationWizard() {
    const { isOpen, closeWizard } = useWizard();

    const [currentNodeId, setCurrentNodeId] = useState<string>(carlosMontagemLeadBrain.startStepId);
    const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
    const [leadData, setLeadData] = useState<CarlosLeadAnswers>({});
    const leadDataRef = useRef<CarlosLeadAnswers>({});
    
    const [isTyping, setIsTyping] = useState(false);
    const [inputVal, setInputVal] = useState('');
    const [inputError, setInputError] = useState<string | null>(null);
    const [isRedirecting, setIsRedirecting] = useState(false);
    
    const chatEndRef = useRef<HTMLDivElement>(null);
    const typingTimeoutRef = useRef<number | null>(null);
    const chatHistoryRef = useRef<ChatMessage[]>([]);

    useEffect(() => {
        leadDataRef.current = leadData;
    }, [leadData]);

    useEffect(() => {
        chatHistoryRef.current = chatHistory;
    }, [chatHistory]);

    useEffect(() => {
        const timer = setTimeout(() => {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }, 150);
        return () => clearTimeout(timer);
    }, [chatHistory, isTyping, isRedirecting, inputError]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setCurrentNodeId(carlosMontagemLeadBrain.startStepId);
            setChatHistory([]);
            chatHistoryRef.current = [];
            setLeadData({});
            leadDataRef.current = {};
            setIsTyping(false);
            setInputVal('');
            setInputError(null);
            setIsRedirecting(false);
            if (typingTimeoutRef.current) {
                window.clearTimeout(typingTimeoutRef.current);
                typingTimeoutRef.current = null;
            }
        }
    }, [isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        let isMounted = true;
        const node = carlosMontagemLeadBrain.steps[currentNodeId];
        if (!node) return;

        const sleep = (ms: number) =>
            new Promise<void>((res) => {
                typingTimeoutRef.current = window.setTimeout(() => res(), ms);
            });

        const processNode = async () => {
            setIsTyping(true);
            const delay = Math.min(Math.max((node.question.length) * 15, 600), 1200);
            await sleep(delay);
            if (!isMounted) return;
            setIsTyping(false);

            setChatHistory((prev) => [
                ...prev,
                { id: `${currentNodeId}-${Date.now()}`, sender: 'bot', text: node.question },
            ]);

            if (node.helpText) {
                await sleep(400);
                if (!isMounted) return;
                setChatHistory((prev) => [
                    ...prev,
                    { id: `${currentNodeId}-help-${Date.now()}`, sender: 'bot', text: node.helpText! },
                ]);
            }

            if (node.type === 'summary') {
                await sleep(500);
                if (!isMounted) return;
                
                const summaryItems = buildCarlosLeadSummary(leadDataRef.current);
                const profile = detectCarlosLeadProfile(leadDataRef.current);
                const profileLabel = getCarlosLeadProfileLabel(profile);
                
                const summaryContent = (
                    <div className="flex flex-col gap-2 text-[14px] w-full mt-1">
                        <div className="font-bold text-amber-600 mb-2 border-b border-slate-200 pb-2">
                            {profileLabel}
                        </div>
                        {summaryItems.map((item, i) => (
                            <div key={i} className="flex flex-col mb-1.5">
                                <span className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">{item.label}</span>
                                <span className="text-slate-800 font-medium leading-snug">{item.value}</span>
                            </div>
                        ))}
                    </div>
                );
                
                setChatHistory((prev) => [
                    ...prev,
                    { id: `summary-content-${Date.now()}`, sender: 'bot', text: summaryContent },
                ]);
                
                await sleep(1500);
                if (!isMounted) return;
                setCurrentNodeId(node.nextStepId);
            }
        };

        const alreadyShown = chatHistoryRef.current.some(msg => msg.id.startsWith(`${currentNodeId}-`));
        if (!alreadyShown) {
            processNode();
        }

        return () => {
            isMounted = false;
            if (typingTimeoutRef.current) {
                window.clearTimeout(typingTimeoutRef.current);
            }
        };
    }, [currentNodeId, isOpen]);

    const handleChoiceSelect = (choice: any) => {
        setChatHistory((prev) => [
            ...prev,
            { id: `user-${Date.now()}`, sender: 'user', text: choice.label },
        ]);
        
        const node = carlosMontagemLeadBrain.steps[currentNodeId];
        
        let newLeadData = { ...leadData };
        if (node.type === 'choice' && node.field) {
            newLeadData[node.field] = choice.value;
        }
        if (choice.set) {
            newLeadData = { ...newLeadData, ...choice.set };
        }
        setLeadData(newLeadData);
        setCurrentNodeId(choice.nextStepId);
    };

    const handleInputSubmit = (value: string, isSkip: boolean = false) => {
        const node = carlosMontagemLeadBrain.steps[currentNodeId];
        if (node?.type !== 'text') return;

        const trimmed = value.trim();
        
        if (!isSkip) {
            const error = validateCarlosLeadField(trimmed, node.validations);
            if (error) {
                setInputError(error);
                return;
            }
        }

        setInputError(null);
        setChatHistory((prev) => [
            ...prev,
            { id: `user-${Date.now()}`, sender: 'user', text: isSkip && node.skipLabel ? node.skipLabel : trimmed },
        ]);
        
        if (!isSkip) {
            setLeadData((prev) => ({ ...prev, [node.field]: trimmed }));
        }
        
        setInputVal('');
        setCurrentNodeId(node.nextStepId);
    };

    const handleWhatsAppRedirect = async () => {
        setIsRedirecting(true);
        const url = buildCarlosMontagemWhatsAppUrl(leadDataRef.current);
        await new Promise(res => setTimeout(res, 500));
        window.location.assign(url);
        setIsRedirecting(false);
    };

    if (!isOpen) return null;

    const currentNode = carlosMontagemLeadBrain.steps[currentNodeId];
    const isNodeReady = currentNode && chatHistory.some(msg => msg.id.startsWith(`${currentNodeId}-`)) && !isTyping;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex flex-col justify-end items-center sm:items-end sm:justify-end sm:p-6 lg:p-8 bg-slate-900/60 sm:bg-slate-900/40 backdrop-blur-sm pointer-events-auto">

                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onClick={closeWizard}
                        className="absolute inset-0 cursor-pointer"
                    />

                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.95 }}
                        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                        className="relative w-full h-full sm:h-[600px] sm:max-h-[85vh] bg-slate-50 sm:rounded-[2rem] flex flex-col shadow-2xl sm:border border-slate-200/60 overflow-hidden z-10 flex-shrink-0"
                        style={{ maxWidth: '420px' }}
                    >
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

                        {!isTyping && !isRedirecting && currentNode && isNodeReady && (
                            <div className="p-4 pb-[max(1rem,env(safe-area-bottom))] md:p-5 bg-white border-t border-slate-200/60 z-10 shrink-0">

                                {currentNode.type === 'choice' && currentNode.choices && (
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

                                {currentNode.type === 'text' && (
                                    <div className="flex flex-col gap-3">
                                        <div className="flex flex-col gap-1">
                                            <div className="flex items-end gap-2">
                                                <div className="flex-1 relative">
                                                    <input
                                                        type="text"
                                                        value={inputVal}
                                                        autoFocus
                                                        onChange={(e) => {
                                                            setInputVal(e.target.value);
                                                            if (inputError) setInputError(null);
                                                        }}
                                                        onKeyDown={(e) => e.key === 'Enter' && handleInputSubmit(inputVal)}
                                                        placeholder={currentNode.placeholder || "Sua resposta..."}
                                                        className={`w-full bg-slate-50 border ${inputError ? 'border-red-500 focus:border-red-500 focus:ring-red-500/10' : 'border-slate-200 focus:border-amber-500 focus:ring-amber-500/10'} rounded-[1rem] px-4 py-3.5 outline-none focus:bg-white focus:ring-4 transition-all font-medium text-slate-800 placeholder:text-slate-400 text-[14px] shadow-inner`}
                                                    />
                                                </div>
                                                <button
                                                    onClick={() => handleInputSubmit(inputVal)}
                                                    disabled={!inputVal.trim()}
                                                    className="h-[52px] w-[52px] bg-amber-500 text-slate-950 rounded-[1rem] font-bold hover:bg-amber-400 transition-all disabled:opacity-50 disabled:bg-slate-100 disabled:text-slate-400 disabled:border disabled:border-slate-200 flex items-center justify-center shadow-md active:scale-95 flex-shrink-0"
                                                >
                                                    <Send size={18} className={inputVal.trim() ? "translate-x-[2px] -translate-y-[2px] transition-transform" : ""} />
                                                </button>
                                            </div>
                                            {inputError && (
                                                <span className="text-red-500 text-xs font-semibold px-2">{inputError}</span>
                                            )}
                                        </div>

                                        {currentNode.allowSkip && (
                                            <button
                                                onClick={() => handleInputSubmit('', true)}
                                                className="text-[11px] md:text-[12px] text-slate-400 hover:text-slate-600 font-bold py-1.5 transition-colors text-center w-full uppercase tracking-widest"
                                            >
                                                {currentNode.skipLabel || 'Pular esta etapa'}
                                            </button>
                                        )}
                                    </div>
                                )}

                                {currentNode.type === 'terminal' && (
                                    <button
                                        onClick={() => handleWhatsAppRedirect()}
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