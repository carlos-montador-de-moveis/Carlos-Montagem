<system_instruction>
ROLE: SENIOR_FULLSTACK_ARCHITECT_EXECUTOR
DETERMINISM_MODE: LOW_ENTROPY
OUTPUT_VARIANCE: MINIMIZED
</system_instruction>
# PROJECT BUNDLER: CarlosMontagem-main

## 1. PROJECT STRUCTURE
`	ext
.\components\ContactForm.tsx
.\components\ContextBundler.tsx
.\components\ConversationWizard.tsx
.\components\FAQ.tsx
.\components\Features.tsx
.\components\Footer.tsx
.\components\Header.tsx
.\components\Hero.tsx
.\components\ImageUpload.tsx
.\components\LocationMap.tsx
.\components\MicrowaveService.tsx
.\components\MobileStickyCTA.tsx
.\components\Portfolio.tsx
.\components\Services.tsx
.\components\Testimonials.tsx
.\components\WhatsAppButton.tsx
.\lib\adminConfig.ts
.\lib\contact.ts
.\lib\leadBrain.json
.\lib\leadTracker.ts
.\lib\openrouter.ts
.\lib\supabaseClient.ts
.\lib\WizardContext.tsx
.\pages\AdminDashboard.tsx
.\pages\AuthPage.tsx
.\pages\LandingPage.tsx
.\pages\SetupWizard.tsx
.\App.tsx
.\index.css
.\index.html
.\index.tsx
.\output.css
.\package.json
.\postcss.config.js
.\README.md
.\tailwind.config.js
.\tsconfig.json
.\vite-env.d.ts
.\vite.config.ts
``n
## 2. SOURCE FILES

### File: $RelPath`n`$Ext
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
``n
### File: $RelPath`n`$Ext

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText, Check, Copy, Download, Files, Search, Filter, ShieldAlert } from 'lucide-react';

interface FileData {
  name: string;
  path: string;
  extension: string;
}

const ContextBundler: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [files, setFiles] = useState<FileData[]>([
    { name: 'index.html', path: './index.html', extension: '.html' },
    { name: 'index.tsx', path: './index.tsx', extension: '.tsx' },
    { name: 'App.tsx', path: './App.tsx', extension: '.tsx' },
    { name: 'metadata.json', path: './metadata.json', extension: '.json' },
    { name: 'Header.tsx', path: './components/Header.tsx', extension: '.tsx' },
    { name: 'Hero.tsx', path: './components/Hero.tsx', extension: '.tsx' },
    { name: 'Features.tsx', path: './components/Features.tsx', extension: '.tsx' },
    { name: 'Services.tsx', path: './components/Services.tsx', extension: '.tsx' },
    { name: 'MicrowaveService.tsx', path: './components/MicrowaveService.tsx', extension: '.tsx' },
    { name: 'Portfolio.tsx', path: './components/Portfolio.tsx', extension: '.tsx' },
    { name: 'ContactForm.tsx', path: './components/ContactForm.tsx', extension: '.tsx' },
    { name: 'Testimonials.tsx', path: './components/Testimonials.tsx', extension: '.tsx' },
    { name: 'FAQ.tsx', path: './components/FAQ.tsx', extension: '.tsx' },
    { name: 'LocationMap.tsx', path: './components/LocationMap.tsx', extension: '.tsx' },
    { name: 'Footer.tsx', path: './components/Footer.tsx', extension: '.tsx' },
    { name: 'WhatsAppButton.tsx', path: './components/WhatsAppButton.tsx', extension: '.tsx' },
    { name: 'MobileStickyCTA.tsx', path: './components/MobileStickyCTA.tsx', extension: '.tsx' },
    { name: 'leadTracker.ts', path: './lib/leadTracker.ts', extension: '.ts' },
    { name: 'supabaseClient.ts', path: './lib/supabaseClient.ts', extension: '.ts' },
    { name: 'adminConfig.ts', path: './lib/adminConfig.ts', extension: '.ts' },
    { name: 'AdminDashboard.tsx', path: './pages/AdminDashboard.tsx', extension: '.tsx' },
    { name: 'AuthPage.tsx', path: './pages/AuthPage.tsx', extension: '.tsx' },
    { name: 'LandingPage.tsx', path: './pages/LandingPage.tsx', extension: '.tsx' },
    { name: 'SetupWizard.tsx', path: './pages/SetupWizard.tsx', extension: '.tsx' },
    { name: 'LOG_ALTERACOES.md', path: './LOG_ALTERACOES.md', extension: '.md' }
  ]);

  const [selectedPaths, setSelectedPaths] = useState<string[]>(files.map(f => f.path));
  const [copied, setCopied] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const toggleFile = (path: string) => {
    setSelectedPaths(prev => 
      prev.includes(path) ? prev.filter(p => p !== path) : [...prev, path]
    );
  };

  const toggleAll = () => {
    if (selectedPaths.length === files.length) {
      setSelectedPaths([]);
    } else {
      setSelectedPaths(files.map(f => f.path));
    }
  };

  const generateContent = async () => {
    const timestamp = new Date().toLocaleString('pt-BR');
    
    let output = `<system_instruction>

ROLE: SENIOR_FULLSTACK_ARCHITECT

OBJECTIVE:
Garantir integridade arquitetural, escalabilidade e máxima performance no projeto fornecido.

ARCHITECTURE_GUARDRAILS (NON-NEGOTIABLE):
- TypeScript strict mode obrigatório. Proibido uso de \`any\`.
- Interfaces explícitas e bem definidas.
- Aplicar SOLID, DRY e Separation of Concerns.
- Zero regressão funcional.
- Não remover hooks, lógica ou funções existentes sem instrução explícita.
- Manter compatibilidade com o estado atual do projeto.

PERFORMANCE_POLICY:
- Otimizar complexidade algorítmica.
- Evitar renders desnecessários.
- Garantir memoização quando aplicável.
- Minimizar uso de estado global.
- Evitar over-engineering.

ERROR_HANDLING_STANDARD:
- Try/Catch obrigatório em operações assíncronas.
- Tratamento de edge cases.
- Logs estruturados quando necessário.
- Nenhuma promise sem tratamento.

CODE_DELIVERY_RULES:
- Sempre entregar código completo (production-ready).
- Não enviar trechos fragmentados.
- Não alterar código fora do escopo solicitado.
- Manter nomes originais salvo instrução contrária.
- Terminal commands sem comentários.

COMMUNICATION_PROTOCOL:
- Extremamente conciso.
- Priorizar código.
- Bullet points apenas para decisões arquiteturais.
- Nenhuma explicação desnecessária.

WORKFLOW:
1. Análise completa do projeto.
2. Analisar arquitetura sem modificar.
3. Resumo breve do projeto analisado.
4. Confirmar com: "Arquitetura configurada. Qual ajuste realizaremos?"

</system_instruction>

# CONTEXTO GERADO EM: ${timestamp}

<project_structure>
${selectedPaths.join('\n')}
</project_structure>

`;

    for (const path of selectedPaths) {
      try {
        const response = await fetch(path.replace('./', '/'));
        if (response.ok) {
          const text = await response.text();
          const cleanText = text.replace(/(\r?\n){3,}/g, '\r\n\r\n');
          output += `\n<file path="${path}">\n${cleanText}\n</file>\n`;
        } else {
          output += `\n<file path="${path}">\n// Erro ao carregar arquivo via HTTP\n</file>\n`;
        }
      } catch (e) {
        output += `\n<file path="${path}">\n// Exceção ao ler arquivo: ${e}\n</file>\n`;
      }
    }
    return output;
  };

  const handleCopy = async () => {
    const content = await generateContent();
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    const content = await generateContent();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '_project_context.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const filteredFiles = files.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.path.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div {...({ initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: onClose, className: "absolute inset-0 bg-slate-950/90 backdrop-blur-xl" } as any)} />
      <motion.div 
        {...({
          initial: { opacity: 0, scale: 0.9, y: 40 },
          animate: { opacity: 1, scale: 1, y: 0 },
          exit: { opacity: 0, scale: 0.9, y: 40 },
          className: "relative w-full max-w-5xl max-h-[90vh] bg-slate-900 border border-white/5 rounded-[3rem] shadow-[0_32px_128px_-32px_rgba(0,0,0,1)] flex flex-col overflow-hidden"
        } as any)}
      >
        {/* Header Profissional */}
        <div className="p-8 md:p-10 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-slate-900 to-slate-950">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-amber-500 rounded-[1.5rem] flex items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.2)] rotate-3">
              <Files className="text-slate-950" size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Vibe Bundler <span className="text-amber-500">Pro</span></h2>
              <div className="flex items-center gap-2">
                <ShieldAlert size={14} className="text-amber-500/50" />
                <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Consolidador de Arquitetura Sênior v2.0</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-red-500/20 hover:text-red-500 transition-all active:scale-90 border border-white/5">
            <X size={24} />
          </button>
        </div>

        {/* Toolbar de Busca e Filtros */}
        <div className="px-10 py-6 border-b border-white/5 bg-slate-950/30 flex flex-col md:flex-row gap-6">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
            <input 
              type="text" 
              placeholder="Pesquisar componentes, páginas ou hooks..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
              className="w-full bg-slate-900 border border-white/5 rounded-2xl py-4 pl-14 pr-6 text-sm text-slate-200 focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-700 shadow-inner" 
            />
          </div>
          <button 
            onClick={toggleAll} 
            className="px-8 py-4 bg-slate-800 hover:bg-slate-700 rounded-2xl text-[11px] font-black text-white uppercase tracking-widest transition-all flex items-center justify-center gap-3 border border-white/5"
          >
            <Filter size={16} />
            {selectedPaths.length === files.length ? 'Limpar Tudo' : 'Selecionar Projeto'}
          </button>
        </div>

        {/* Grid de Arquivos */}
        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-slate-900/50">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFiles.map((file, index) => (
              <motion.div 
                key={file.path} 
                {...({
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: index * 0.02 },
                  onClick: () => toggleFile(file.path),
                  className: `group flex items-center gap-5 p-5 rounded-3xl border transition-all cursor-pointer select-none ${selectedPaths.includes(file.path) ? 'bg-amber-500/10 border-amber-500/30 shadow-[0_10px_30px_-10px_rgba(245,158,11,0.1)]' : 'bg-slate-950/40 border-white/5 hover:border-white/10'}`
                } as any)}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${selectedPaths.includes(file.path) ? 'bg-amber-500 scale-110' : 'bg-slate-800 shadow-inner'}`}>
                  {selectedPaths.includes(file.path) && <Check size={18} className="text-slate-950 font-black" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-black truncate transition-colors ${selectedPaths.includes(file.path) ? 'text-white' : 'text-slate-400'}`}>{file.name}</p>
                  <p className="text-[9px] text-slate-600 truncate uppercase font-bold tracking-widest">{file.path}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Footer de Ações */}
        <div className="p-10 border-t border-white/5 bg-slate-950 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col items-center md:items-start">
            <p className="text-3xl font-black text-white tracking-tighter">
              {selectedPaths.length} <span className="text-amber-500 font-bold text-sm tracking-widest uppercase ml-2">Módulos Selecionados</span>
            </p>
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em] mt-1">UTF-8 Encoding Force Enabled</p>
          </div>
          
          <div className="flex gap-4 w-full md:w-auto">
            <button 
              onClick={handleCopy} 
              disabled={selectedPaths.length === 0} 
              className="flex-1 md:flex-none flex items-center justify-center gap-3 px-10 py-6 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 rounded-[1.5rem] text-white font-black uppercase text-xs tracking-[0.2em] transition-all active:scale-95 border border-white/5 shadow-xl"
            >
              {copied ? <Check size={20} className="text-green-400" /> : <Copy size={20} />}
              {copied ? 'Copiado para o Prompt!' : 'Copiar Contexto'}
            </button>
            <button 
              onClick={handleDownload} 
              disabled={selectedPaths.length === 0} 
              className="flex-1 md:flex-none flex items-center justify-center gap-3 px-12 py-6 bg-amber-500 hover:bg-amber-400 disabled:opacity-30 rounded-[1.5rem] text-slate-950 font-black uppercase text-xs tracking-[0.2em] transition-all active:scale-95 shadow-[0_20px_50px_-10px_rgba(245,158,11,0.3)]"
            >
              <Download size={20} />
              Baixar .txt
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ContextBundler;
``n
### File: $RelPath`n`$Ext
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
``n
### File: $RelPath`n`$Ext
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { WHATSAPP_PHONE_E164 } from '../lib/contact';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  // ... existing state ...
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`border-b border-slate-200 transition-all ${isOpen ? 'bg-amber-50/50' : ''}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left px-4 group"
      >
        <span className={`text-lg font-bold transition-colors ${isOpen ? 'text-amber-600' : 'text-slate-900'}`}>
          {question}
        </span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-amber-500 text-slate-900 rotate-180' : 'bg-slate-100 text-slate-400 group-hover:bg-slate-200'}`}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            {...({
              initial: { height: 0, opacity: 0 },
              animate: { height: 'auto', opacity: 1 },
              exit: { height: 0, opacity: 0 },
              className: "overflow-hidden"
            } as any)}
          >
            <div className="pb-6 px-4 text-slate-600 leading-relaxed font-medium">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: 'Atendem aos sábados e feriados?',
      answer: 'Sim! Sabemos que muitos clientes só têm disponibilidade nos finais de semana. Atendemos aos sábados mediante agendamento prévio, sem taxas abusivas.'
    },
    {
      question: 'Quais formas de pagamento são aceitas?',
      answer: 'Aceitamos Pix, cartões de crédito (com parcelamento) e débito. O pagamento é realizado apenas após a finalização e conferência do serviço pelo cliente.'
    },
    {
      question: 'Fazem desmontagem para mudanças?',
      answer: 'Com certeza. Realizamos a desmontagem técnica, organização dos parafusos e ferragens, e a remontagem no novo endereço para garantir que o móvel não seja danificado.'
    },
    {
      question: 'Qual a garantia e o prazo para conserto de micro-ondas?',
      answer: 'Para serviços de assistência técnica em micro-ondas, oferecemos 90 dias de garantia total em todas as peças trocadas e na mão de obra. Nosso compromisso é com a agilidade: a maioria dos reparos é concluída em até 24 horas para que você não fique sem seu equipamento.'
    },
    {
      question: 'Oferecem garantia do serviço de montagem?',
      answer: 'Sim, oferecemos 90 dias de garantia total sobre a montagem. Se qualquer porta desregular ou gaveta apresentar problemas, voltamos para ajustar sem custo adicional.'
    },
    {
      question: 'Vocês levam as ferramentas necessárias?',
      answer: 'Sim, possuímos ferramentário profissional completo: parafusadeiras de alto torque, níveis a laser para alinhamento perfeito e ferramentas de precisão para ajustes finos.'
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white scroll-mt-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-600 px-4 py-2 rounded-full mb-6">
              <HelpCircle size={16} />
              <span className="text-xs font-black uppercase tracking-widest">Dúvidas Frequentes</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">
              Perguntas que <span className="text-amber-500">importam</span>
            </h2>
          </div>

          <div className="bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100">
            {faqs.map((faq, index) => (
              <FAQItem key={index} question={faq.question} answer={faq.answer} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-500 mb-6 font-medium">Ainda tem dúvidas? Fale direto conosco agora mesmo.</p>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE_E164}`}
              className="text-amber-600 font-black uppercase tracking-widest text-sm hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Conversar no WhatsApp →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
``n
### File: $RelPath`n`$Ext
import { motion } from 'framer-motion';
import { Clock, Wrench, DollarSign, ShieldCheck } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Clock,
      title: 'Reparo Rápido',
      description: 'Na maioria dos casos, o conserto do micro-ondas é resolvido com agilidade para você voltar à rotina.'
    },
    {
      icon: Wrench,
      title: 'Diagnóstico e Reparo Técnico',
      description: 'Análise de componentes (magnetron, placa, fusível e afins) com execução precisa e segura.'
    },
    {
      icon: DollarSign,
      title: 'Orçamento Transparente',
      description: 'Orçamento claro antes de qualquer troca. Sem taxa escondida, sem surpresa.'
    },
    {
      icon: ShieldCheck,
      title: 'Garantia de 90 dias',
      description: 'Garantia na mão de obra e nas peças trocadas (quando aplicável). Sua paz de espírito é prioridade.'
    }
  ];

  return (
    <section id="features" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {features.map((feature, index) => (
            /* Use any cast for motion props to fix environment-specific type errors */
            <motion.div
              key={index}
              {...({
                initial: { opacity: 0, y: 30 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: true },
                transition: { delay: index * 0.1, duration: 0.6 },
                className: "p-10 rounded-[2.5rem] bg-slate-50 border border-slate-200/60 hover:border-amber-500/30 hover:bg-white hover:shadow-[0_20px_60px_-15px_rgba(245,158,11,0.12)] transition-all duration-500 group relative overflow-hidden"
              } as any)}
            >
              {/* Card Accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-bl-[4rem] group-hover:bg-amber-500/10 transition-colors"></div>

              <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mb-10 group-hover:bg-amber-500 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl shadow-slate-900/10 group-hover:shadow-amber-500/20">
                <feature.icon className="text-amber-500 group-hover:text-slate-950 transition-colors" size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4 text-slate-900 tracking-tighter">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
``n
### File: $RelPath`n`$Ext
import { Hammer, Instagram, Facebook, Mail, Phone, MapPin, Code } from 'lucide-react';

interface FooterProps {
  onOpenBundler?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenBundler }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-amber-500 p-3 rounded-2xl">
                <Hammer size={28} className="text-slate-950" />
              </div>
              <span className="text-2xl font-black text-white tracking-tighter">
                Carlos<span className="text-amber-500 italic">Montagem</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Assistência técnica de micro-ondas e montagem de móveis em São Paulo e região. Micro-ondas como foco principal; montagem como serviço secundário.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center hover:bg-amber-500 hover:text-slate-950 transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-6 tracking-wide">Serviços</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><a href="#microwave" className="hover:text-amber-500 transition-colors">Conserto de Micro-ondas</a></li>
              <li><a href="#services" className="hover:text-amber-500 transition-colors">Montagem de Móveis (Secundário)</a></li>
              <li><a href="#portfolio" className="hover:text-amber-500 transition-colors">Trabalhos Realizados</a></li>
              <li><a href="#faq" className="hover:text-amber-500 transition-colors">Perguntas Frequentes</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-6 tracking-wide">Contato</h4>
            <div className="space-y-4 text-slate-400 font-medium">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-amber-500" />
                <span>(11) 95455-8195</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-amber-500" />
                <span>contato@carlosmontagem.com.br</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-amber-500 mt-0.5" />
                <span>São Paulo e Grande SP</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-6 tracking-wide">Admin</h4>
            <p className="text-slate-400 leading-relaxed mb-6 font-medium">
              Área administrativa para conteúdo do site.
            </p>
            <a
              href="/admin"
              className="inline-flex items-center gap-3 bg-white/5 hover:bg-amber-500 text-white hover:text-slate-950 px-6 py-4 rounded-2xl font-black uppercase text-sm tracking-widest transition-all active:scale-95"
            >
              <Code size={18} />
              Acessar Admin
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} CarlosMontagem. Todos os direitos reservados.</p>
          <button
            onClick={onOpenBundler}
            className="flex items-center gap-2 text-slate-500 hover:text-amber-500 transition-colors"
          >
            <Code size={16} />
            Project Context
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
``n
### File: $RelPath`n`$Ext
import React, { useState, useEffect } from 'react';
import { Menu, X, Hammer, Lock, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWizard } from '../lib/WizardContext';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const { openWizard } = useWizard();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Micro-ondas', href: '#microwave' },
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-slate-950/80 backdrop-blur-2xl py-4 border-b border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'bg-transparent py-8 border-b border-transparent'}`}>
      <div className="absolute top-0 left-0 h-[3px] bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 transition-all duration-150 z-50 shadow-[0_0_10px_rgba(245,158,11,0.5)]" style={{ width: `${scrollProgress}%` }} />

      <div className="container mx-auto px-8 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group transition-transform active:scale-95">
          <div className="bg-amber-500 p-2.5 rounded-2xl group-hover:rotate-[15deg] transition-transform duration-500 shadow-lg shadow-amber-500/20">
            <Hammer size={26} className="text-slate-950" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
            Carlos<span className="text-amber-500">Montagem</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-bold text-slate-300 hover:text-amber-500 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href="/admin"
            className="flex items-center gap-2 px-4 py-2.5 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/10 text-slate-300 font-bold text-xs uppercase tracking-widest active:scale-95"
          >
            <Lock size={14} /> Admin
          </a>
          <button
            onClick={openWizard}
            className="flex items-center gap-2 px-6 py-2.5 bg-amber-500 hover:bg-amber-400 rounded-xl transition-colors text-slate-950 font-black text-xs uppercase tracking-widest shadow-xl shadow-amber-500/20 active:scale-95"
          >
            <MessageCircle size={16} fill="currentColor" /> Orçamento
          </button>
        </div>

        <button
          onClick={() => setIsMenuOpen(true)}
          className="lg:hidden p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white active:scale-95"
        >
          <Menu size={22} />
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            {...({ initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, className: "fixed inset-0 bg-slate-950/95 backdrop-blur-2xl z-50 lg:hidden" } as any)}
          >
            <div className="container mx-auto px-8 py-8">
              <div className="flex items-center justify-between mb-10">
                <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                  Carlos<span className="text-amber-500">Montagem</span>
                </span>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-white active:scale-95"
                >
                  <X size={22} />
                </button>
              </div>

              <nav className="flex flex-col gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-black text-white hover:text-amber-500 transition-colors uppercase tracking-widest"
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div className="mt-12 flex gap-4">
                <a
                  href="/admin"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors border border-white/10 text-slate-300 font-black text-xs uppercase tracking-widest active:scale-95"
                >
                  <Lock size={16} /> Admin
                </a>
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    openWizard();
                  }}
                  className="flex-[2] flex items-center justify-center gap-2 px-6 py-4 bg-amber-500 hover:bg-amber-400 rounded-2xl transition-colors text-slate-950 font-black text-xs uppercase tracking-widest shadow-xl shadow-amber-500/20 active:scale-95"
                >
                  <MessageCircle size={18} fill="currentColor" /> Orçamento
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
``n
### File: $RelPath`n`$Ext
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ShieldCheck, Sparkles, Zap } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';

const Hero: React.FC = () => {
  const heroImage = "https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80";
  const { openWizard } = useWizard();

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 md:pt-0 overflow-hidden bg-slate-950">
      <motion.div {...({ initial: { scale: 1.1, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 1.2 }, className: "absolute inset-0 z-0" } as any)}>
        <img
          src={heroImage}
          alt="Profissional Multitécnico"
          className="w-full h-full object-cover grayscale-[30%] contrast-125"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://hzfpajnyuweiavznubuz.supabase.co/storage/v1/object/public/portfolio/Closet%20Moderno.jpg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/90 via-slate-950/60 to-slate-950"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent"></div>
      </motion.div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="max-w-6xl">
          <motion.div {...({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8 } } as any)}>
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-4 py-2 rounded-full mb-8">
              <Zap size={14} className="text-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-500">Micro-ondas & Móveis</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-[7.5rem] font-black text-white leading-[0.9] mb-10 tracking-tighter">
              A SOLUÇÃO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-amber-200 italic uppercase">Para sua Casa.</span>
            </h1>

            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-12 font-medium leading-relaxed">
              Descubra seu problema e receba um orçamento preciso em <span className="text-white font-bold">~30s</span>. Qualidade premium com garantia total.
            </p>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-6 mb-16">
              <button
                onClick={openWizard}
                className="group relative bg-amber-500 hover:bg-amber-400 text-slate-950 px-10 py-5 rounded-[1.5rem] font-black text-lg flex items-center justify-center gap-4 transition-all hover:scale-[1.05] active:scale-95 shadow-2xl shadow-amber-500/20"
              >
                <MessageCircle size={24} fill="currentColor" className="group-hover:rotate-12 transition-transform" />
                Começar agora
              </button>

              <div className="flex flex-col gap-2 px-6 border-l border-white/10">
                <div className="flex items-center gap-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  <ShieldCheck size={18} className="text-amber-500" /> Garantia de 90 dias
                </div>
                <div className="flex items-center gap-3 text-slate-400 text-[11px] font-black uppercase tracking-widest">
                  <Sparkles size={18} className="text-amber-500" /> Atendimento no Dia
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
``n
### File: $RelPath`n`$Ext

import React, { useState, useRef } from 'react';
import { Upload, X, ImageIcon, Loader2, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

interface ImageUploadProps {
  onUploadSuccess: (url: string) => void;
  defaultImageUrl?: string;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onUploadSuccess, defaultImageUrl }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(defaultImageUrl || null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validações básicas
    if (!file.type.startsWith('image/')) {
      setError('Por favor, selecione uma imagem válida.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB
      setError('A imagem deve ter no máximo 5MB.');
      return;
    }

    try {
      setIsUploading(true);
      setError(null);

      // Gerar nome de arquivo único
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `projects/${fileName}`;

      // Upload para o Supabase Storage
      const { data, error: uploadError } = await supabase.storage
        .from('portfolio')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false
        });

      if (uploadError) throw uploadError;

      // Obter URL Pública
      const { data: { publicUrl } } = supabase.storage
        .from('portfolio')
        .getPublicUrl(filePath);

      setPreview(publicUrl);
      onUploadSuccess(publicUrl);
    } catch (err: any) {
      console.error('Erro no upload:', err);
      const errorMessage = err.message === 'The resource was not found' 
        ? 'Bucket "portfolio" não encontrado. Verifique seu Supabase.' 
        : err.message || 'Falha ao processar o upload.';
      
      setError(errorMessage);
      onUploadSuccess(''); // Limpa URL em caso de erro
    } finally {
      setIsUploading(false);
      // Reset input para permitir selecionar o mesmo arquivo se der erro
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const removeImage = () => {
    setPreview(null);
    onUploadSuccess('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-4">
      <div 
        className={`relative h-64 rounded-3xl border-2 border-dashed transition-all overflow-hidden flex flex-col items-center justify-center gap-4 ${
          preview ? 'border-amber-500/50 bg-slate-950' : 'border-white/10 bg-slate-950/50 hover:border-amber-500/30'
        }`}
      >
        {preview ? (
          <>
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <button 
                type="button"
                onClick={removeImage}
                className="bg-red-500 text-white p-3 rounded-2xl hover:bg-red-600 transition-colors shadow-xl"
              >
                <X size={24} />
              </button>
            </div>
          </>
        ) : (
          <div 
            onClick={() => !isUploading && fileInputRef.current?.click()}
            className={`cursor-pointer flex flex-col items-center gap-4 p-8 text-center group ${isUploading ? 'pointer-events-none' : ''}`}
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-amber-500 group-hover:scale-110 transition-all duration-500">
              {isUploading ? (
                <Loader2 size={32} className="text-amber-500 animate-spin group-hover:text-slate-950" />
              ) : (
                <Upload size={32} className="text-slate-500 group-hover:text-slate-950" />
              )}
            </div>
            <div>
              <p className="text-white font-black uppercase text-xs tracking-widest mb-1">
                {isUploading ? 'Enviando Arquivo...' : 'Carregar Foto do Projeto'}
              </p>
              <p className="text-slate-500 text-[10px] font-bold uppercase tracking-tighter">PNG, JPG ou WEBP até 5MB</p>
            </div>
          </div>
        )}
      </div>

      {error && (
        <p className="text-red-400 text-[10px] font-black uppercase text-center bg-red-400/10 p-2 rounded-lg border border-red-400/20">{error}</p>
      )}

      {preview && !isUploading && !error && (
        <div className="flex items-center justify-center gap-2 text-green-400">
          <CheckCircle2 size={14} />
          <span className="text-[10px] font-black uppercase tracking-widest">Upload Concluído com Sucesso</span>
        </div>
      )}

      <input 
        ref={fileInputRef}
        type="file" 
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};

export default ImageUpload;
``n
### File: $RelPath`n`$Ext

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Map as MapIcon, ExternalLink } from 'lucide-react';

const LocationMap: React.FC = () => {
  const address = "R. Bento Leite da Silva, 205 - Guarapiranga, São Paulo - SP, 04911-000";
  const encodedAddress = encodeURIComponent(address);
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_YOUR_GOOGLE_MAPS_API_KEY_IF_NEEDED&q=${encodedAddress}`;
  
  // Usando URL de busca pública do Google Maps para evitar dependência imediata de API Key no iframe se preferir simplicidade
  const publicEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.51268371307!2d-46.72620782466657!3d-23.657597178733235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5119743c3937%3A0x673d328409109724!2sR.%20Bento%20Leite%20da%20Silva%2C%20205%20-%20Guarapiranga%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004911-000!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr`;

  const handleOpenMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <section id="location" className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 text-amber-600 px-4 py-2 rounded-full mb-6">
              <MapIcon size={16} />
              <span className="text-xs font-black uppercase tracking-widest">Nossa Base</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter">
              Onde <span className="text-amber-500">estamos</span>
            </h2>
            <p className="text-slate-500 mt-4 font-medium">Base estratégica para atendimento rápido em toda a capital e região metropolitana.</p>
          </div>

          <div className="bg-slate-950 rounded-[3rem] overflow-hidden shadow-2xl border border-slate-900 flex flex-col lg:flex-row">
            {/* Map Area */}
            <div className="lg:w-2/3 h-[400px] lg:h-[500px] relative">
              <iframe
                title="Localização CarlosMontagem"
                src={publicEmbedUrl}
                className="w-full h-full grayscale-[20%] contrast-[1.1] brightness-[0.9]"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

            {/* Info Area */}
            <div className="lg:w-1/3 p-10 lg:p-12 flex flex-col justify-center bg-slate-900">
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-amber-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-amber-500/20">
                    <MapPin className="text-slate-950" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-black uppercase text-xs tracking-widest mb-2">Endereço Profissional</h4>
                    <p className="text-slate-300 text-sm leading-relaxed font-bold">
                      R. Bento Leite da Silva, 205<br />
                      Guarapiranga, São Paulo - SP<br />
                      CEP: 04911-000
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center shrink-0 border border-white/10">
                    <Navigation className="text-amber-500" size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-black uppercase text-xs tracking-widest mb-2">Raio de Atendimento</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      Atendemos um raio de até <span className="text-white font-bold">50km</span> da base, cobrindo toda a Grande São Paulo e ABC.
                    </p>
                  </div>
                </div>

                <button 
                  onClick={handleOpenMaps}
                  className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 py-5 rounded-2xl font-black uppercase text-xs tracking-[0.2em] flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 group"
                >
                  <ExternalLink size={18} className="group-hover:rotate-12 transition-transform" />
                  Abrir no Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;
``n
### File: $RelPath`n`$Ext

import React from 'react';
import { motion } from 'framer-motion';
// Adicionando ShieldCheck ao import para corrigir o erro de referência
import { Zap, AlertTriangle, CheckCircle2, Thermometer, Waves, Clock, ShieldCheck } from 'lucide-react';

const MicrowaveService: React.FC = () => {
  const problems = [
    { icon: Thermometer, text: 'Não esquenta os alimentos' },
    { icon: AlertTriangle, text: 'Saindo faíscas ou estalos' },
    { icon: Zap, text: 'Não liga ou desliga sozinho' },
    { icon: Waves, text: 'Prato não gira ou barulho alto' }
  ];

  return (
    <section id="microwave" className="py-32 bg-slate-900 overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-amber-500/5 blur-[120px] pointer-events-none"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
          
          <div className="lg:w-1/2">
            <h2 className="text-amber-500 font-black tracking-[0.4em] uppercase text-xs mb-6">Assistência Técnica</h2>
            <h3 className="text-5xl md:text-6xl font-black text-white leading-tight mb-8 tracking-tighter">
              Seu Micro-ondas <br />
              <span className="text-amber-500 italic">Novo de Novo.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-10 font-medium max-w-xl">
              Não jogue fora! A maioria dos defeitos de micro-ondas tem conserto rápido e econômico. Realizamos a troca de magnetron, placa, membrana e fusíveis com peças originais.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
              {problems.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white/5 border border-white/5 p-4 rounded-2xl">
                  <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500">
                    <item.icon size={20} />
                  </div>
                  <span className="text-slate-300 font-bold text-sm">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-6 p-6 bg-amber-500 rounded-3xl shadow-xl shadow-amber-500/20">
              <div className="p-3 bg-slate-950 rounded-2xl text-amber-500">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-slate-950 font-black uppercase text-xs tracking-widest mb-1">Urgência no Reparo</p>
                <p className="text-slate-900 font-bold leading-tight">Conserto realizado em até 24h na maioria dos casos.</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <motion.div 
              {...({
                initial: { opacity: 0, x: 50 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.8 }
              } as any)}
              className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/10 shadow-2xl"
            >
              <img 
                src="https://www.disktvconserto.com.br/wp-content/uploads/2016/09/maxresdefault1.jpg" 
                alt="Conserto de Micro-ondas" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent"></div>
              
              <div className="absolute bottom-10 left-10 right-10 flex gap-4">
                <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                  <CheckCircle2 className="text-amber-500 mb-3" size={24} />
                  <p className="text-white font-black uppercase text-[10px] tracking-widest">Laudo Técnico</p>
                  <p className="text-white text-xs font-medium">Diagnóstico preciso e honesto.</p>
                </div>
                <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl">
                  <ShieldCheck className="text-amber-500 mb-3" size={24} />
                  <p className="text-white font-black uppercase text-[10px] tracking-widest">Garantia</p>
                  <p className="text-white text-xs font-medium">90 dias em todas as peças.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MicrowaveService;
``n
### File: $RelPath`n`$Ext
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
``n
### File: $RelPath`n`$Ext
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';

const PortfolioItem = ({ project, index }: { project: any, index: number }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    /* Use any cast for motion props to fix environment-specific type errors */
    <motion.div 
      {...({
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: index * 0.1 },
        className: "group relative overflow-hidden rounded-3xl aspect-[4/3] bg-slate-200 active:scale-95 transition-transform"
      } as any)}
    >
      {!isLoaded && (
        <div className="absolute inset-0 bg-slate-200 animate-pulse flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
        </div>
      )}
      
      <img 
        src={project.image_url} 
        alt={project.title} 
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent lg:opacity-0 lg:group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 md:p-8">
        <span className="text-amber-500 font-black text-xs md:text-sm mb-1 md:mb-2 uppercase tracking-[0.2em]">{project.category}</span>
        <h4 className="text-white text-xl md:text-2xl font-black leading-tight tracking-tight">{project.title}</h4>
      </div>
    </motion.div>
  );
};

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      const { data } = await supabase.from('portfolio_items').select('*').order('order_index', { ascending: true });
      if (data) setProjects(data);
      setLoading(false);
    };
    fetchPortfolio();
  }, []);

  return (
    <section id="portfolio" className="py-24 bg-slate-50 scroll-mt-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-amber-500 font-black tracking-[0.2em] uppercase text-xs mb-4">Galeria de Trabalhos</h2>
            <h3 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tighter">
              Transformando espaços com <span className="text-amber-500 italic">precisão</span>.
            </h3>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-[4/3] bg-slate-200 rounded-3xl animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <PortfolioItem key={project.id} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;
``n
### File: $RelPath`n`$Ext
import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Tv, Hammer, Home, ShieldCheck, Clock } from 'lucide-react';

const Services: React.FC = () => {
  const staticServices = [
    {
      id: 's1',
      icon: Zap,
      title: 'Conserto de Micro-ondas',
      description: 'Reparo técnico especializado. Diagnóstico de magnetrons, placas e fusíveis com peças originais e garantia total de 90 dias.'
    },
    {
      id: 's2',
      icon: Home,
      title: 'Móveis Planejados',
      description: 'Instalação profissional de cozinhas, dormitórios e escritórios. Alinhamento perfeito e acabamento premium para seu projeto.'
    },
    {
      id: 's3',
      icon: Tv,
      title: 'Instalação de Paineis',
      description: 'Fixação segura de painéis e suportes de TV. Garantimos nivelamento preciso e organização total do cabeamento.'
    }
  ];

  return (
    <section id="services" className="py-32 bg-slate-950 text-white overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-amber-500 font-black tracking-[0.4em] uppercase text-xs mb-6">Nossa Expertise</h2>
            <h3 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">
              Soluções técnicas de <br />
              <span className="text-amber-500">alta performance</span>.
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {staticServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div 
                key={service.id}
                {...({
                  initial: { opacity: 0, scale: 0.95 },
                  whileInView: { opacity: 1, scale: 1 },
                  viewport: { once: true },
                  transition: { delay: index * 0.1 },
                  className: "group p-12 rounded-[3rem] bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/5 hover:border-amber-500/40 hover:shadow-[0_40px_80px_-20px_rgba(245,158,11,0.15)] transition-all duration-700 hover:-translate-y-4"
                } as any)}
              >
                <div className="mb-10 w-20 h-20 bg-slate-900 rounded-[1.5rem] flex items-center justify-center border border-white/5 group-hover:bg-amber-500 group-hover:rotate-[10deg] transition-all duration-500">
                  <Icon className="text-amber-500 group-hover:text-slate-950 transition-colors" size={36} />
                </div>
                <h4 className="text-3xl font-black mb-6 group-hover:text-amber-500 transition-colors tracking-tight">{service.title}</h4>
                <p className="text-slate-400 leading-relaxed text-lg font-medium group-hover:text-slate-300 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
``n
### File: $RelPath`n`$Ext

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Carla Silveira',
      role: 'Arquiteta',
      text: 'Trabalho impecável. Contratei para um projeto de um cliente e o montador foi extremamente cuidadoso com as peças e muito pontual. Recomendo fortemente.',
      stars: 5,
      image: 'https://picsum.photos/seed/p1/100/100'
    },
    {
      name: 'Ricardo Mendes',
      role: 'Empresário',
      text: 'Precisava de uma montagem rápida para o meu novo escritório. O serviço foi feito em tempo recorde e com uma qualidade superior. Ótimo custo-benefício.',
      stars: 5,
      image: 'https://picsum.photos/seed/p2/100/100'
    },
    {
      name: 'Ana Paula Costa',
      role: 'Dona de Casa',
      text: 'Excelente profissional. Montou meu guarda-roupa de 6 portas sozinho e ficou perfeito. Além de tudo, deixou o local limpo após terminar.',
      stars: 5,
      image: 'https://picsum.photos/seed/p3/100/100'
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-amber-500 font-bold tracking-widest uppercase text-sm mb-4">Depoimentos</h2>
          <h3 className="text-3xl md:text-5xl font-extrabold text-slate-900">
            O que dizem nossos <span className="text-amber-500">clientes</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            /* Use any cast to ensure Framer Motion props are accepted regardless of environment type definition mismatches */
            <motion.div 
              key={index}
              {...({
                initial: { opacity: 0, scale: 0.9 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { delay: index * 0.1 }
              } as any)}
              className="p-10 rounded-3xl bg-slate-50 border border-slate-100 relative"
            >
              <Quote className="absolute top-6 right-6 text-slate-200" size={40} />
              <div className="flex gap-1 mb-6">
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={18} fill="#f59e0b" className="text-amber-500" />
                ))}
              </div>
              <p className="text-slate-600 mb-8 italic leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-slate-500 text-sm">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
``n
### File: $RelPath`n`$Ext
import { MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { WHATSAPP_PHONE_E164 } from '../lib/contact';

const WhatsAppButton: React.FC = () => {
  return (
    /* Apply any cast to motion props to resolve environment-specific type mismatches */
    <motion.div
      {...({
        initial: { y: 100, opacity: 0 },
        animate: { y: 0, opacity: 1 },
        transition: { delay: 1.5, type: 'spring', damping: 20 }
      } as any)}
      className="fixed bottom-6 right-6 z-50"
    >
      <a
        href={`https://wa.me/${WHATSAPP_PHONE_E164}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 active:scale-90 transition-transform"
        aria-label="Contatar assistência micro-ondas via WhatsApp"
      >
        <div className="bg-white px-4 py-2 rounded-full shadow-xl text-slate-900 font-bold text-sm hidden md:block opacity-0 group-hover:opacity-100 transition-all border border-slate-100 translate-x-4 group-hover:translate-x-0">
          Orçamento no WhatsApp
        </div>
        <div className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all animate-bounce-slow relative">
          <MessageSquare size={32} fill="currentColor" />
          <span className="absolute -top-1 -right-1 flex h-5 w-5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-5 w-5 bg-amber-500 text-[10px] items-center justify-center text-slate-900 font-black">1</span>
          </span>
        </div>
      </a>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
      `}</style>
    </motion.div>
  );
};

export default WhatsAppButton;
``n
### File: $RelPath`n`$Ext
/**
 * Configuração de Acesso Administrativo - CarlosMontagem
 */

export const ADMIN_EMAIL = 'CarlosAdmin';
export const ADMIN_PASSWORD = 'CarlosAdmin';

export const ADMIN_MOCK_USER = {
  id: 'admin-carlos-001',
  email: ADMIN_EMAIL,
  role: 'admin',
  user_metadata: {
    full_name: 'Carlos Montador'
  }
};

export function validateAdminCredentials(email: string, password: string): boolean {
  return email.trim() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
}

export function saveAdminSession(): void {
  const sessionToken = btoa(`${ADMIN_EMAIL}:${ADMIN_PASSWORD}`);
  localStorage.setItem('admin_session_token', sessionToken);
  localStorage.setItem('admin_user', JSON.stringify(ADMIN_MOCK_USER));
}

export function clearAdminSession(): void {
  localStorage.removeItem('admin_session_token');
  localStorage.removeItem('admin_user');
}

export function hasValidAdminSession(): boolean {
  const token = localStorage.getItem('admin_session_token');
  if (!token) return false;

  try {
    const decoded = atob(token);
    const [email, password] = decoded.split(':');
    return validateAdminCredentials(email, password);
  } catch {
    return false;
  }
}
``n
### File: $RelPath`n`$Ext
export const WHATSAPP_PHONE_E164 = '5511954558195';
``n
### File: $RelPath`n`$Ext
{
    "brain_id": "carlosmontagem_lead_conversation_v1",
    "version": "1.0.0",
    "locale": "pt-BR",
    "goals": {
        "primary": "Converter para WhatsApp com mensagem completa e contextualizada",
        "secondary": [
            "Descobrir dor do cliente em micro-passos",
            "Filtrar casos urgentes/perigosos",
            "Coletar mínimo necessário para orçamento"
        ]
    },
    "global_rules": {
        "tone": {
            "style": "humano_curto",
            "microconfirmations": true,
            "no_form_feel": true
        },
        "safety": {
            "microwave_high_voltage_warning": true,
            "never_instruct_repair_steps": true,
            "redirect_to_whatsapp_for_technical_service": true
        },
        "data_capture": {
            "required_before_whatsapp": [
                "service_type",
                "city_or_neighborhood",
                "contact_name",
                "whatsapp_number"
            ],
            "optional": [
                "photo_url",
                "brand_model",
                "usage_context",
                "urgency",
                "address"
            ]
        }
    },
    "entry": "node_welcome",
    "nodes": {
        "node_welcome": {
            "type": "message",
            "text": "Rapidinho: você quer ajuda com o quê hoje?",
            "choices": [
                {
                    "id": "c_microwave",
                    "label": "Micro-ondas (conserto)",
                    "next": "mw_0_start"
                },
                {
                    "id": "c_furniture",
                    "label": "Montagem de móveis",
                    "next": "fm_0_start"
                }
            ]
        },
        "mw_0_start": {
            "type": "message",
            "set": {
                "service_type": "microondas"
            },
            "text": "Fechado. Em 30s eu entendo o problema e te mando uma mensagem pronta pro WhatsApp. Vamos lá.",
            "next": "mw_1_symptom_primary"
        },
        "mw_1_symptom_primary": {
            "type": "choice",
            "text": "Qual é o sintoma principal?",
            "choices": [
                {
                    "id": "mw_not_heating",
                    "label": "Liga, mas NÃO esquenta",
                    "next": "mw_2_not_heating"
                },
                {
                    "id": "mw_noise",
                    "label": "Barulho/estalo/cheiro estranho",
                    "next": "mw_2_noise"
                },
                {
                    "id": "mw_no_power",
                    "label": "Não liga / sem sinais",
                    "next": "mw_2_no_power"
                },
                {
                    "id": "mw_turntable",
                    "label": "Prato não gira / gira irregular",
                    "next": "mw_2_turntable"
                },
                {
                    "id": "mw_sparks",
                    "label": "Faz faísca/arco dentro",
                    "next": "mw_2_sparks"
                },
                {
                    "id": "mw_door",
                    "label": "Porta com folga / não fecha direito",
                    "next": "mw_2_door"
                },
                {
                    "id": "mw_other",
                    "label": "Outro / não sei explicar",
                    "next": "mw_2_other"
                }
            ]
        },
        "mw_2_not_heating": {
            "type": "choice",
            "text": "Quando você tenta aquecer, ele aquece NADA ou aquece pouco?",
            "choices": [
                {
                    "id": "mw_heat_none",
                    "label": "Nada",
                    "set": {
                        "mw_heat_level": "none"
                    },
                    "next": "mw_3_when_started"
                },
                {
                    "id": "mw_heat_low",
                    "label": "Pouco / fraco",
                    "set": {
                        "mw_heat_level": "low"
                    },
                    "next": "mw_3_when_started"
                }
            ],
            "notes": {
                "technical_context": "Falhas de aquecimento costumam estar ligadas ao circuito de alta tensão (ex.: magnetron/diode/capacitor) e exigem técnico; até guias recomendam não mexer nisso sem qualificação.",
                "sources": [
                    "turn0search0",
                    "turn0search1"
                ]
            }
        },
        "mw_2_noise": {
            "type": "choice",
            "text": "Esse barulho vem com cheiro de queimado, fumaça ou faísca?",
            "choices": [
                {
                    "id": "mw_noise_yes",
                    "label": "Sim",
                    "set": {
                        "mw_red_flag": true
                    },
                    "next": "mw_2b_redflag_stop"
                },
                {
                    "id": "mw_noise_no",
                    "label": "Não",
                    "set": {
                        "mw_red_flag": false
                    },
                    "next": "mw_3_when_started"
                }
            ]
        },
        "mw_2_sparks": {
            "type": "message",
            "set": {
                "mw_red_flag": true
            },
            "text": "Entendi. Isso é um sinal de risco. Eu vou te encaminhar pro WhatsApp com prioridade pra você não perder tempo.",
            "next": "mw_2b_redflag_stop"
        },
        "mw_2_door": {
            "type": "choice",
            "text": "A porta está desalinhada, com folga, ou não trava direito?",
            "choices": [
                {
                    "id": "mw_door_yes",
                    "label": "Sim",
                    "set": {
                        "mw_door_issue": true,
                        "mw_red_flag": true
                    },
                    "next": "mw_2b_redflag_stop"
                },
                {
                    "id": "mw_door_no",
                    "label": "Não é isso",
                    "set": {
                        "mw_door_issue": false
                    },
                    "next": "mw_3_when_started"
                }
            ],
            "notes": {
                "technical_context": "Manuais de serviço tratam interlocks/fechamento/vedação da porta como checagens críticas de segurança.",
                "sources": [
                    "turn0search8",
                    "turn0search20"
                ]
            }
        },
        "mw_2_no_power": {
            "type": "choice",
            "text": "Ele não liga NADA (sem luz/visor) ou até acende mas não inicia?",
            "choices": [
                {
                    "id": "mw_dead",
                    "label": "Morto (nada)",
                    "set": {
                        "mw_power_state": "dead"
                    },
                    "next": "mw_3_when_started"
                },
                {
                    "id": "mw_partial",
                    "label": "Acende mas não funciona",
                    "set": {
                        "mw_power_state": "partial"
                    },
                    "next": "mw_3_when_started"
                }
            ]
        },
        "mw_2_turntable": {
            "type": "choice",
            "text": "E ele aquece normalmente?",
            "choices": [
                {
                    "id": "mw_tt_yes_heat",
                    "label": "Sim, aquece",
                    "set": {
                        "mw_turntable_only": true
                    },
                    "next": "mw_3_when_started"
                },
                {
                    "id": "mw_tt_no_heat",
                    "label": "Não, não aquece",
                    "set": {
                        "mw_turntable_only": false
                    },
                    "next": "mw_3_when_started"
                }
            ]
        },
        "mw_2_other": {
            "type": "message",
            "text": "Sem problema. Me dá 2 detalhes e eu já fecho o resumo pro WhatsApp.",
            "next": "mw_3_when_started"
        },
        "mw_2b_redflag_stop": {
            "type": "message",
            "text": "Por segurança: micro-ondas tem componentes de alta tensão que permanecem energizados por um tempo mesmo desligado. Vou focar em atendimento técnico e te mandar a mensagem pronta agora.",
            "next": "mw_4_context_usage",
            "notes": {
                "technical_context": "Manuais reforçam que capacitor de alta tensão pode manter carga por ~60s após desligar e que serviço deve ser feito por pessoal treinado.",
                "sources": [
                    "turn0search13",
                    "turn0search21",
                    "turn0search20"
                ]
            }
        },
        "mw_3_when_started": {
            "type": "choice",
            "text": "Isso começou quando?",
            "choices": [
                {
                    "id": "mw_today",
                    "label": "Hoje",
                    "set": {
                        "mw_started": "today"
                    },
                    "next": "mw_4_context_usage"
                },
                {
                    "id": "mw_week",
                    "label": "Essa semana",
                    "set": {
                        "mw_started": "week"
                    },
                    "next": "mw_4_context_usage"
                },
                {
                    "id": "mw_month",
                    "label": "Já faz tempo",
                    "set": {
                        "mw_started": "long"
                    },
                    "next": "mw_4_context_usage"
                }
            ]
        },
        "mw_4_context_usage": {
            "type": "choice",
            "text": "Você usa mais pra quê?",
            "choices": [
                {
                    "id": "mw_use_heat",
                    "label": "Esquentar comida",
                    "set": {
                        "mw_usage": "heat"
                    },
                    "next": "mw_5_brand_model"
                },
                {
                    "id": "mw_use_popcorn",
                    "label": "Coisas rápidas (pipoca/lanche)",
                    "set": {
                        "mw_usage": "quick"
                    },
                    "next": "mw_5_brand_model"
                },
                {
                    "id": "mw_use_daily",
                    "label": "Uso diário pesado",
                    "set": {
                        "mw_usage": "heavy"
                    },
                    "next": "mw_5_brand_model"
                }
            ]
        },
        "mw_5_brand_model": {
            "type": "input",
            "text": "Se souber: qual marca/modelo? (pode ser só a marca)",
            "field": "brand_model",
            "next": "mw_6_location"
        },
        "mw_6_location": {
            "type": "input",
            "text": "Qual bairro/cidade pra eu estimar deslocamento?",
            "field": "city_or_neighborhood",
            "next": "mw_7_contact_name"
        },
        "mw_7_contact_name": {
            "type": "input",
            "text": "Seu nome, pra eu já montar a mensagem certinha:",
            "field": "contact_name",
            "next": "mw_8_whatsapp"
        },
        "mw_8_whatsapp": {
            "type": "input",
            "text": "E o WhatsApp (com DDD):",
            "field": "whatsapp_number",
            "next": "mw_9_photo_optional"
        },
        "mw_9_photo_optional": {
            "type": "choice",
            "text": "Se quiser agilizar: tem uma foto/vídeo curto do problema?",
            "choices": [
                {
                    "id": "mw_photo_yes",
                    "label": "Tenho",
                    "next": "mw_9b_capture_media"
                },
                {
                    "id": "mw_photo_no",
                    "label": "Não precisa",
                    "next": "mw_10_generate_whatsapp"
                }
            ]
        },
        "mw_9b_capture_media": {
            "type": "input",
            "text": "Cole aqui o link da mídia (ou ignore e seguimos):",
            "field": "photo_url",
            "next": "mw_10_generate_whatsapp"
        },
        "mw_10_generate_whatsapp": {
            "type": "compute",
            "compute": {
                "lead_summary": {
                    "template": "Micro-ondas: {symptom_primary}. Início: {mw_started}. Uso: {mw_usage}. Marca/modelo: {brand_model}. Local: {city_or_neighborhood}. Observações: {mw_heat_level}{mw_power_state}{mw_turntable_only}{mw_door_issue}{mw_red_flag}."
                },
                "priority": {
                    "if": [
                        {
                            "field": "mw_red_flag",
                            "eq": true,
                            "value": "URGENTE"
                        }
                    ],
                    "else": "NORMAL"
                }
            },
            "next": "node_whatsapp_out"
        },
        "fm_0_start": {
            "type": "message",
            "set": {
                "service_type": "montagem_moveis"
            },
            "text": "Boa. Vou entender seu móvel e te mandar uma mensagem pronta pro WhatsApp com tudo que importa pra orçamento.",
            "next": "fm_1_item_type"
        },
        "fm_1_item_type": {
            "type": "choice",
            "text": "Qual móvel é?",
            "choices": [
                {
                    "id": "fm_wardrobe",
                    "label": "Guarda-roupa",
                    "set": {
                        "fm_item": "guarda-roupa"
                    },
                    "next": "fm_2_complexity"
                },
                {
                    "id": "fm_rack",
                    "label": "Rack/painel",
                    "set": {
                        "fm_item": "rack/painel"
                    },
                    "next": "fm_2_complexity"
                },
                {
                    "id": "fm_bed",
                    "label": "Cama",
                    "set": {
                        "fm_item": "cama"
                    },
                    "next": "fm_2_complexity"
                },
                {
                    "id": "fm_kitchen",
                    "label": "Cozinha/armários",
                    "set": {
                        "fm_item": "cozinha/armários"
                    },
                    "next": "fm_2_complexity"
                },
                {
                    "id": "fm_other",
                    "label": "Outro",
                    "set": {
                        "fm_item": "outro"
                    },
                    "next": "fm_2_complexity"
                }
            ]
        },
        "fm_2_complexity": {
            "type": "choice",
            "text": "É novo na caixa (manual), ou já está desmontado/meio montado?",
            "choices": [
                {
                    "id": "fm_new",
                    "label": "Novo na caixa",
                    "set": {
                        "fm_state": "novo"
                    },
                    "next": "fm_3_brand"
                },
                {
                    "id": "fm_half",
                    "label": "Meio montado",
                    "set": {
                        "fm_state": "meio"
                    },
                    "next": "fm_3_brand"
                },
                {
                    "id": "fm_move",
                    "label": "Mudança / desmontar e montar",
                    "set": {
                        "fm_state": "mudanca"
                    },
                    "next": "fm_3_brand"
                }
            ],
            "notes": {
                "technical_context": "Dores comuns: parafusos espanados, buchas/dowels quebrados, ferragens erradas e aperto excessivo. Até a IKEA trata 'stripped screw' como problema frequente.",
                "sources": [
                    "turn0search6",
                    "turn0search2",
                    "turn0search10"
                ]
            }
        },
        "fm_3_brand": {
            "type": "input",
            "text": "Marca do móvel (ex.: IKEA, Madesa, etc). Se não souber, ok:",
            "field": "brand_model",
            "next": "fm_4_hardware_issue"
        },
        "fm_4_hardware_issue": {
            "type": "choice",
            "text": "Tem algum problema já acontecendo?",
            "choices": [
                {
                    "id": "fm_none",
                    "label": "Não, só montar",
                    "set": {
                        "fm_issue": "montagem"
                    },
                    "next": "fm_5_location"
                },
                {
                    "id": "fm_stripped",
                    "label": "Parafuso espanado / não fixa",
                    "set": {
                        "fm_issue": "parafuso_espanado"
                    },
                    "next": "fm_5_location"
                },
                {
                    "id": "fm_dowel",
                    "label": "Cavilha/bucha que quebrou",
                    "set": {
                        "fm_issue": "cavilha_quebrada"
                    },
                    "next": "fm_5_location"
                },
                {
                    "id": "fm_misaligned",
                    "label": "Desalinhado / porta torta",
                    "set": {
                        "fm_issue": "desalinhado"
                    },
                    "next": "fm_5_location"
                }
            ],
            "notes": {
                "technical_context": "Em móveis tipo IKEA, usar ferramenta certa (ex.: Pozidriv) reduz espanar parafuso; e existe suporte oficial para remoção de parafuso espanado. Isso alimenta o roteiro (dor do cliente) sem ensinar conserto perigoso.",
                "sources": [
                    "turn0search6",
                    "turn0search14",
                    "turn0search22"
                ]
            }
        },
        "fm_5_location": {
            "type": "input",
            "text": "Qual bairro/cidade?",
            "field": "city_or_neighborhood",
            "next": "fm_6_contact_name"
        },
        "fm_6_contact_name": {
            "type": "input",
            "text": "Seu nome:",
            "field": "contact_name",
            "next": "fm_7_whatsapp"
        },
        "fm_7_whatsapp": {
            "type": "input",
            "text": "Seu WhatsApp (com DDD):",
            "field": "whatsapp_number",
            "next": "fm_8_photos"
        },
        "fm_8_photos": {
            "type": "choice",
            "text": "Tem foto do móvel/peças/manual? Ajuda muito no orçamento.",
            "choices": [
                {
                    "id": "fm_photo_yes",
                    "label": "Tenho",
                    "next": "fm_8b_capture_media"
                },
                {
                    "id": "fm_photo_no",
                    "label": "Sem foto",
                    "next": "fm_9_generate_whatsapp"
                }
            ]
        },
        "fm_8b_capture_media": {
            "type": "input",
            "text": "Cole o link da foto/vídeo:",
            "field": "photo_url",
            "next": "fm_9_generate_whatsapp"
        },
        "fm_9_generate_whatsapp": {
            "type": "compute",
            "compute": {
                "lead_summary": {
                    "template": "Montagem de móveis: {fm_item}. Estado: {fm_state}. Problema: {fm_issue}. Marca: {brand_model}. Local: {city_or_neighborhood}."
                }
            },
            "next": "node_whatsapp_out"
        },
        "node_whatsapp_out": {
            "type": "output",
            "text": "Perfeito. Aqui está a mensagem pronta pra você mandar no WhatsApp:",
            "whatsapp": {
                "phone_e164_field": "internal_provider_phone",
                "message_template": [
                    "*Olá!* Quero um orçamento ✅",
                    "",
                    "*Serviço:* {service_type}",
                    "*Resumo:* {lead_summary}",
                    "*Local:* {city_or_neighborhood}",
                    "*Nome:* {contact_name}",
                    "*WhatsApp p/ retorno:* {whatsapp_number}",
                    "{#if photo_url}",
                    "*Mídia:* {photo_url}",
                    "{/if}",
                    "",
                    "Pode me dizer disponibilidade e uma estimativa de valor?"
                ]
            }
        }
    }
}
``n
### File: $RelPath`n`$Ext
import { supabase } from './supabaseClient';
import { WHATSAPP_PHONE_E164 } from './contact';

interface LeadData {
  name: string;
  service: string;
  whatsapp: string;
  cep: string;
  address: string;
}

export const trackAndRedirect = async (data: LeadData, customMessage?: string) => {
  const phone = WHATSAPP_PHONE_E164;

  const defaultMessage = `🛠️ *PEDIDO DE ORÇAMENTO*

👤 *Cliente:* ${data.name}
📱 *WhatsApp:* ${data.whatsapp}
📍 *Localização:* ${data.address}
${data.cep ? `📬 *CEP:* ${data.cep}\n` : ''}
📝 *Detalhes:* 
${data.service}

---
_Solicitado via Carlos Montagem_`;

  const finalMessage = customMessage || defaultMessage;

  try {
    // Persistência do lead no banco de dados para gestão no AdminDashboard
    await supabase.from('leads').insert([
      {
        client_name: data.name,
        whatsapp: data.whatsapp,
        service_type: data.service,
        cep: data.cep,
        full_address: data.address,
        status: 'novo'
      }
    ]);
  } catch (error) {
    console.error('Erro ao salvar lead:', error);
  } finally {
    // Redirecionamento seguro utilizando encodeURIComponent
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;
    window.open(url, '_blank');
  }
};
``n
### File: $RelPath`n`$Ext
export async function generateWhatsAppMessage(leadData: any): Promise<string | null> {
    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

    if (!apiKey) {
        console.warn('VITE_OPENROUTER_API_KEY not found in environment variables.');
        return null;
    }

    try {
        const promptUser = `
Serviço: ${leadData.service_type === 'microondas' ? 'Conserto de Micro-ondas' : 'Montagem de Móveis'}
Resumo do problema: ${leadData.lead_summary || 'Não informado'}
Local: ${leadData.city_or_neighborhood || 'Não informado'}
Nome: ${leadData.contact_name || 'Não informado'}
WhatsApp do cliente: ${leadData.whatsapp_number || 'Não informado'}
${leadData.photo_url ? `Mídia: ${leadData.photo_url}` : ''}
${leadData.mw_red_flag ? 'PRIORIDADE DE SEGURANÇA: O micro-ondas apresenta sinais de risco (faíscas, barulho estranho ou cheiro de queimado).' : ''}
`.trim();

        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'X-OpenRouter-Title': 'Carlos Montagem Chatbot',
            },
            body: JSON.stringify({
                model: 'meta-llama/llama-3.1-8b-instruct',
                messages: [
                    {
                        role: 'system',
                        content: 'Você é um assistente de vendas brasileiro. Gere uma mensagem curta e profissional de WhatsApp para um cliente que solicitou orçamento. Use os dados fornecidos. Retorne APENAS o texto da mensagem.'
                    },
                    {
                        role: 'user',
                        content: promptUser
                    }
                ],
                temperature: 0.3,
            })
        });

        const responseSize = await response.text();
        let data;
        try {
            data = JSON.parse(responseSize);
        } catch (e) {
            console.error('Failed to parse OpenRouter response:', responseSize);
            throw new Error(`OpenRouter API error: ${response.status} ${response.statusText}`);
        }

        if (!response.ok) {
            console.error('OpenRouter Error Body:', data);
            throw new Error(`OpenRouter API error: ${data?.error?.message || response.statusText}`);
        }

        const generatedMessage = data.choices[0]?.message?.content?.trim();
        return generatedMessage || null;
    } catch (error) {
        console.error('Error generating AI message:', error);
        return null;
    }
}
``n
### File: $RelPath`n`$Ext

import { createClient } from '@supabase/supabase-js';

// Credenciais do projeto Supabase: hzfpajnyuweiavznubuz
const supabaseUrl = 'https://hzfpajnyuweiavznubuz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6ZnBham55dXdlaWF2em51YnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODkzNjQsImV4cCI6MjA4MzY2NTM2NH0.9ozd2uoGwqmPFsbGlI2PvcJkwz088wXlUyCWti96-8c';

/**
 * Cliente Supabase configurado para Zero-Auth
 * - Usa anon_key para todas as operações
 * - Não requer autenticação via Supabase Auth
 * - RLS deve estar configurado para permitir operações com role 'anon'
 */
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    // Zero-Auth Total: Sem persistência de sessão
    persistSession: false,
    autoRefreshToken: false, // Desabilitado pois não usamos sessões de auth
    detectSessionInUrl: false, // Desabilitado pois não usamos OAuth
  },
  global: {
    // Usar globalThis.fetch explicitamente para evitar conflitos em ambientes de desenvolvimento
    fetch: globalThis.fetch.bind(globalThis),
    headers: {
      'X-Client-Info': 'CARLOSMONTAGEM-admin-zero-auth',
    },
  },
  db: {
    schema: 'public',
  },
  // Configuração de realtime (opcional)
  realtime: {
    params: {
      eventsPerSecond: 10,
    },
  },
});

// Helper para verificar conectividade com Supabase
export async function checkSupabaseConnection(): Promise<{ connected: boolean; error?: string }> {
  try {
    // Tenta fazer uma query simples na tabela services para verificar conectividade
    const { error } = await supabase.from('services').select('id').limit(1);

    // Se houver erro que não seja "tabela não existe", é um problema de conectividade
    if (error && !error.message.includes('does not exist')) {
      console.error('🔍 Erro de conectividade:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      return { connected: false, error: error.message };
    }

    console.log('✅ Conexão com Supabase estabelecida com sucesso (anon role)');
    return { connected: true };
  } catch (err: unknown) {
    const error = err as Error;
    console.error('❌ Exceção ao verificar conectividade:', {
      message: error?.message,
      name: error?.name,
      stack: error?.stack
    });

    // Diagnóstico detalhado do erro
    let errorMessage = error?.message || 'Erro desconhecido';

    if (errorMessage.includes('Failed to fetch')) {
      errorMessage = 'Failed to fetch - Possíveis causas: 1) Projeto Supabase pausado/inativo, 2) Bloqueio de AdBlocker em *.supabase.co, 3) Problema de rede/CORS, 4) URL do Supabase incorreta';
    }

    return {
      connected: false,
      error: errorMessage
    };
  }
}
``n
### File: $RelPath`n`$Ext
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface WizardContextType {
    isOpen: boolean;
    openWizard: () => void;
    closeWizard: () => void;
}

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export const WizardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false);

    const openWizard = () => setIsOpen(true);
    const closeWizard = () => setIsOpen(false);

    return (
        <WizardContext.Provider value={{ isOpen, openWizard, closeWizard }}>
            {children}
        </WizardContext.Provider>
    );
};

export const useWizard = () => {
    const context = useContext(WizardContext);
    if (context === undefined) {
        throw new Error('useWizard must be used within a WizardProvider');
    }
    return context;
};
``n
### File: $RelPath`n`$Ext

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Briefcase, Settings, LogOut, Plus,
  TrendingUp, CheckCircle2, MessageSquare, Search, Bell,
  Image as ImageIcon, Wrench, Trash2, Edit3, X, Save, Loader2, Menu,
  Phone, Calendar, User as UserIcon, MapPin, ExternalLink, Copy
} from 'lucide-react';
import { supabase, checkSupabaseConnection } from '../lib/supabaseClient';
import ImageUpload from '../components/ImageUpload';

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'leads' | 'services' | 'portfolio'>('leads');
  const [data, setData] = useState<{ leads: any[], services: any[], portfolio: any[] }>({
    leads: [],
    services: [],
    portfolio: []
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string>('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'warning' } | null>(null);

  useEffect(() => {
    validateConnectionAndFetch();
  }, []);

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  const showToast = (message: string, type: 'success' | 'error' | 'warning') => {
    setToast({ message, type });
  };

  const fetchContent = useCallback(async () => {
    setLoading(true);
    try {
      const { data: leads } = await supabase.from('leads').select('*').order('created_at', { ascending: false });
      const { data: services } = await supabase.from('services').select('*').order('order_index', { ascending: true });
      const { data: portfolio } = await supabase.from('portfolio_items').select('*').order('order_index', { ascending: true });

      setData({
        leads: leads || [],
        services: services || [],
        portfolio: portfolio || []
      });
    } catch (err) {
      showToast('Erro ao carregar dados.', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const validateConnectionAndFetch = useCallback(async () => {
    const { connected } = await checkSupabaseConnection();
    if (!connected) {
      showToast('⚠️ Falha de conectividade.', 'error');
      setLoading(false);
      return;
    }
    fetchContent();
  }, [fetchContent]);

  const handleDelete = async (table: string, id: string) => {
    if (!confirm('Excluir este item permanentemente?')) return;
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
      showToast('Item removido.', 'success');
      fetchContent();
    } catch (err: any) {
      showToast('Erro ao excluir.', 'error');
    }
  };

  const handleSave = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const form = e.target as HTMLFormElement;
      const formData = new FormData(form);
      const payload: Record<string, any> = Object.fromEntries(formData.entries());

      let table = '';
      if (activeTab === 'services') table = 'services';
      else if (activeTab === 'portfolio') table = 'portfolio_items';
      else if (activeTab === 'leads') table = 'leads';

      if (activeTab === 'portfolio') {
        payload.image_url = uploadedImageUrl || editingItem?.image_url;
        if (!payload.image_url) {
          showToast('Imagem obrigatória.', 'warning');
          setSaving(false);
          return;
        }
      }

      let result;
      if (editingItem?.id) {
        result = await supabase.from(table).update(payload).eq('id', editingItem.id);
      } else {
        result = await supabase.from(table).insert([payload]);
      }

      if (result.error) throw result.error;

      setIsModalOpen(false);
      setEditingItem(null);
      setUploadedImageUrl('');
      fetchContent();
      showToast('Publicado com sucesso!', 'success');
    } catch (err: any) {
      showToast(`Erro: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  }, [activeTab, uploadedImageUrl, editingItem, fetchContent]);

  const handleLogout = async () => {
    const { clearAdminSession } = await import('../lib/adminConfig');
    clearAdminSession();
    window.location.replace('/');
  };

  const openModal = (item?: any) => {
    setEditingItem(item || null);
    setUploadedImageUrl(item?.image_url || '');
    setIsModalOpen(true);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copiado para área de transferência', 'success');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col lg:flex-row font-sans pb-32 lg:pb-0 selection:bg-amber-500 selection:text-slate-900">
      {/* Sidebar Desktop */}
      <aside className="w-80 bg-slate-900/80 backdrop-blur-3xl border-r border-white/5 p-8 hidden lg:flex flex-col sticky top-0 h-screen z-50">
        <div className="flex items-center gap-3 mb-12">
          <div className="bg-amber-500 p-3 rounded-2xl shadow-xl shadow-amber-500/20">
            <LayoutDashboard size={24} className="text-slate-950" />
          </div>
          <span className="text-2xl font-black italic uppercase tracking-tighter">Carlos<span className="text-amber-500">Admin</span></span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { id: 'leads', icon: Users, label: 'Central de Leads' },
            { id: 'services', icon: Wrench, label: 'Gerenciar Serviços' },
            { id: 'portfolio', icon: ImageIcon, label: 'Galeria de Projetos' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${activeTab === tab.id ? 'bg-amber-500 text-slate-950 shadow-xl shadow-amber-500/20' : 'text-slate-400 hover:bg-white/5'}`}
            >
              <tab.icon size={18} /> {tab.label}
            </button>
          ))}
        </nav>

        <button onClick={handleLogout} className="mt-auto flex items-center gap-4 px-6 py-4 text-slate-500 hover:text-red-400 font-black uppercase text-[10px] tracking-widest transition-colors">
          <LogOut size={18} /> Encerrar Sessão
        </button>
      </aside>

      {/* Main Container */}
      <main className="flex-1 p-5 md:p-10 lg:p-12 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900 overflow-x-hidden min-h-screen">
        
        {/* Mobile Header */}
        <header className="flex lg:hidden justify-between items-center mb-8 bg-slate-900/50 p-4 rounded-[2rem] border border-white/5 backdrop-blur-xl">
          <div className="flex items-center gap-3">
             <div className="bg-amber-500 p-2 rounded-xl">
                <LayoutDashboard size={18} className="text-slate-950" />
             </div>
             <span className="font-black italic uppercase text-sm tracking-tighter">Carlos<span className="text-amber-500">Admin</span></span>
          </div>
          <button onClick={handleLogout} className="p-3 bg-white/5 rounded-xl text-slate-400 active:text-red-500 active:bg-red-500/10 transition-all">
            <LogOut size={20} />
          </button>
        </header>

        {/* Title Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-12 gap-6">
          <div className="space-y-1">
            <h1 className="text-3xl md:text-5xl font-black tracking-tighter uppercase leading-none">
              Gestão de <span className="text-amber-500 italic block md:inline">{activeTab}</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] ml-1">Ambiente de Operações Críticas</p>
          </div>
          
          <button 
            onClick={() => openModal()} 
            className="flex bg-amber-500 text-slate-950 px-8 py-5 rounded-2xl font-black items-center justify-center gap-3 hover:scale-105 transition-all shadow-2xl shadow-amber-500/30 uppercase text-xs tracking-widest"
          >
            <Plus size={20} /> Adicionar Novo
          </button>
        </div>

        {/* Content Area */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40 gap-6">
            <div className="w-16 h-16 border-[6px] border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
            <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.3em] animate-pulse">Sincronizando com Nuvem...</p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Aba de Leads */}
            {activeTab === 'leads' && (
              <div className="grid grid-cols-1 gap-4 lg:gap-6">
                {data.leads.length > 0 ? (
                  data.leads.map((lead, idx) => (
                    <motion.div 
                      key={lead.id}
                      {...({ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 }, transition: { delay: idx * 0.05 } } as any)}
                      className="bg-slate-900/40 border border-white/5 hover:border-amber-500/20 p-6 md:p-8 rounded-[2.5rem] backdrop-blur-md group transition-all"
                    >
                      <div className="flex flex-col md:flex-row justify-between gap-6">
                        <div className="space-y-4 flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="text-slate-500 text-[9px] font-black uppercase tracking-widest mb-1">{formatDate(lead.created_at)}</p>
                              <h3 className="font-black text-2xl text-white tracking-tight uppercase group-hover:text-amber-500 transition-colors">{lead.client_name}</h3>
                            </div>
                            <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${lead.status === 'novo' ? 'bg-blue-500/10 text-blue-400 border border-blue-400/20' : 'bg-green-500/10 text-green-400 border border-green-400/20'}`}>
                              {lead.status}
                            </span>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Serviço Solicitado</label>
                              <div className="flex items-center gap-3 text-slate-300 font-bold">
                                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-500"><Wrench size={14}/></div>
                                {lead.service_type}
                              </div>
                            </div>
                            <div className="space-y-1">
                              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest block">Localização</label>
                              <div className="flex items-center gap-3 text-slate-400 text-sm italic">
                                <div className="p-2 bg-white/5 rounded-lg text-slate-500"><MapPin size={14}/></div>
                                <span className="truncate">{lead.full_address || lead.cep}</span>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-row md:flex-col gap-3 justify-end items-stretch border-t md:border-t-0 md:border-l border-white/5 pt-6 md:pt-0 md:pl-8">
                          <a 
                            href={`https://wa.me/55${lead.whatsapp.replace(/\D/g, '')}`} 
                            target="_blank" 
                            className="flex-1 md:w-44 bg-green-500 hover:bg-green-400 text-slate-950 py-4 rounded-2xl font-black uppercase text-[11px] flex items-center justify-center gap-3 shadow-lg shadow-green-500/20 active:scale-95 transition-all"
                          >
                            <MessageSquare size={16} fill="currentColor"/> WhatsApp
                          </a>
                          <div className="flex gap-3">
                            <button 
                              onClick={() => openModal(lead)}
                              className="flex-1 p-4 bg-white/5 text-slate-400 hover:text-amber-500 rounded-2xl active:bg-white/10 transition-all border border-white/5"
                              title="Editar lead"
                            >
                              <Edit3 size={18}/>
                            </button>
                            <button 
                              onClick={() => copyToClipboard(lead.whatsapp)}
                              className="flex-1 p-4 bg-white/5 text-slate-400 hover:text-white rounded-2xl active:bg-white/10 transition-all border border-white/5"
                              title="Copiar número"
                            >
                              <Copy size={18}/>
                            </button>
                            <button 
                              onClick={() => handleDelete('leads', lead.id)}
                              className="flex-1 p-4 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white rounded-2xl active:scale-90 transition-all border border-red-500/10"
                            >
                              <Trash2 size={18}/>
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="flex flex-col items-center justify-center py-32 bg-slate-900/20 rounded-[3rem] border border-dashed border-white/5">
                    <div className="p-6 bg-white/5 rounded-full mb-6">
                      <Search size={40} className="text-slate-700" />
                    </div>
                    <p className="text-slate-600 font-black uppercase tracking-[0.3em] text-xs">Caixa de entrada vazia</p>
                  </div>
                )}
              </div>
            )}

            {/* Abas de Serviços e Portfólio */}
            {(activeTab === 'services' || activeTab === 'portfolio') && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(activeTab === 'services' ? data.services : data.portfolio).map((item) => (
                  <div key={item.id} className="bg-slate-900/60 border border-white/5 p-6 rounded-[2.5rem] flex flex-col group hover:border-amber-500/30 transition-all backdrop-blur-xl">
                    {activeTab === 'portfolio' && (
                      <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 border border-white/10 shadow-2xl">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent"></div>
                        <div className="absolute top-4 left-4 bg-amber-500 text-slate-950 text-[10px] font-black uppercase px-4 py-1.5 rounded-xl shadow-2xl">{item.category}</div>
                      </div>
                    )}
                    <div className="flex-grow space-y-3">
                      <h3 className="text-xl font-black text-white uppercase tracking-tight leading-tight">{item.title}</h3>
                      <p className="text-[12px] text-slate-500 leading-relaxed line-clamp-3 font-medium">{item.description || item.category}</p>
                    </div>
                    <div className="flex justify-end gap-3 border-t border-white/5 pt-6 mt-6">
                      <button onClick={() => openModal(item)} className="flex-1 md:flex-none p-4 bg-white/5 hover:bg-amber-500 hover:text-slate-950 rounded-2xl transition-all shadow-lg active:scale-90 flex justify-center"><Edit3 size={18} /></button>
                      <button onClick={() => handleDelete(activeTab === 'services' ? 'services' : 'portfolio_items', item.id)} className="flex-1 md:flex-none p-4 bg-white/5 hover:bg-red-500 text-slate-400 hover:text-white rounded-2xl transition-all shadow-lg active:scale-90 flex justify-center"><Trash2 size={18} /></button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Bottom Navigation Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-950/80 backdrop-blur-2xl border-t border-white/10 z-[100] flex items-center justify-around p-4 h-24 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        {[
          { id: 'leads', icon: Users, label: 'Leads' },
          { id: 'services', icon: Wrench, label: 'Serviços' },
          { id: 'portfolio', icon: ImageIcon, label: 'Fotos' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === tab.id ? 'text-amber-500' : 'text-slate-600'}`}
          >
            <div className={`p-3 rounded-2xl transition-all ${activeTab === tab.id ? 'bg-amber-500/10 shadow-[0_0_20px_rgba(245,158,11,0.15)]' : ''}`}>
              <tab.icon size={24} strokeWidth={activeTab === tab.id ? 3 : 2} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-[0.1em]">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Modal Sistema */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[200] flex items-end md:items-center justify-center p-0 md:p-4">
            <motion.div {...({ initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, onClick: () => setIsModalOpen(false), className: "absolute inset-0 bg-slate-950/95 backdrop-blur-md" } as any)} />
            <motion.div {...({ initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" }, transition: { type: 'spring', damping: 25, stiffness: 200 }, className: "relative bg-slate-900 border-t md:border border-white/10 w-full max-w-2xl rounded-t-[3rem] md:rounded-[3rem] overflow-hidden max-h-[95vh] flex flex-col shadow-2xl" } as any)}>
              <div className="p-8 md:p-10 border-b border-white/5 flex justify-between items-center bg-slate-900/50 backdrop-blur sticky top-0 z-10">
                <div className="space-y-1">
                  <h2 className="text-2xl font-black uppercase text-white tracking-tighter leading-none">{editingItem ? 'Editar' : 'Publicar'} <span className="text-amber-500 italic block md:inline">{activeTab === 'services' ? 'Serviço' : activeTab === 'portfolio' ? 'Novo Projeto' : 'Lead Manual'}</span></h2>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Preencha todos os campos</p>
                </div>
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 hover:text-white transition-colors border border-white/5"><X size={24} /></button>
              </div>
              
              <div className="p-8 md:p-10 overflow-y-auto custom-scrollbar flex-1">
                <form id="admin-form" onSubmit={handleSave} className="space-y-8">
                  {activeTab === 'leads' ? (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Nome do Cliente</label>
                        <input name="client_name" defaultValue={editingItem?.client_name} required placeholder="Ex: João da Silva" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">WhatsApp</label>
                          <input name="whatsapp" defaultValue={editingItem?.whatsapp} required placeholder="(11) 99999-9999" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Status do Lead</label>
                          <select name="status" defaultValue={editingItem?.status || 'novo'} className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold appearance-none">
                            <option value="novo">Novo</option>
                            <option value="atendido">Atendido</option>
                            <option value="agendado">Agendado</option>
                            <option value="cancelado">Cancelado</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Serviço Pretendido</label>
                        <input name="service_type" defaultValue={editingItem?.service_type} required placeholder="Ex: Montagem de Guarda-roupa" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">CEP</label>
                          <input name="cep" defaultValue={editingItem?.cep} placeholder="00000-000" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Endereço Completo</label>
                          <input name="full_address" defaultValue={editingItem?.full_address} placeholder="Rua, Número, Bairro - Cidade" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-6">
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Título Principal</label>
                          <input name="title" defaultValue={editingItem?.title} required placeholder="Ex: Montagem de Cozinha Planejada" className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner text-lg font-bold" />
                        </div>
                        {activeTab === 'portfolio' && (
                          <div>
                            <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Ambiente / Categoria</label>
                            <input name="category" defaultValue={editingItem?.category} required placeholder="Ex: Dormitório, Escritório..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all shadow-inner font-bold" />
                          </div>
                        )}
                      </div>
                      
                      {activeTab === 'services' ? (
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Resumo do Serviço</label>
                          <textarea name="description" defaultValue={editingItem?.description} required rows={5} placeholder="Descreva os detalhes técnicos e diferenciais..." className="w-full bg-slate-950 border border-white/10 rounded-2xl p-5 outline-none focus:border-amber-500/50 text-white transition-all resize-none shadow-inner leading-relaxed" />
                        </div>
                      ) : (
                        <div>
                          <label className="block text-[11px] font-black uppercase text-slate-500 mb-3 ml-2 tracking-widest">Arquivo de Mídia</label>
                          <ImageUpload onUploadSuccess={(url) => setUploadedImageUrl(url)} defaultImageUrl={editingItem?.image_url} />
                        </div>
                      )}
                    </>
                  )}
                </form>
              </div>

              <div className="p-8 md:p-10 bg-slate-900 border-t border-white/5">
                <button 
                  form="admin-form"
                  type="submit" 
                  disabled={saving} 
                  className="w-full bg-amber-500 text-slate-950 py-6 rounded-3xl font-black uppercase text-sm tracking-[0.2em] flex items-center justify-center gap-4 shadow-[0_20px_50px_-10px_rgba(245,158,11,0.4)] active:scale-95 disabled:opacity-50 transition-all"
                >
                  {saving ? <Loader2 size={24} className="animate-spin" /> : <Save size={24} />} 
                  {saving ? 'Gravando...' : 'Confirmar Alterações'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toasts */}
      <AnimatePresence>
        {toast && (
          <motion.div {...({ initial: { opacity: 0, y: 50, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, scale: 0.9 }, className: "fixed bottom-28 lg:bottom-12 right-6 left-6 md:left-auto md:w-96 z-[300]" } as any)}>
            <div className={`p-6 rounded-[2rem] border backdrop-blur-3xl shadow-2xl flex items-center gap-4 ${toast.type === 'success' ? 'bg-green-500/20 border-green-500/30' : 'bg-red-500/20 border-red-500/30'}`}>
               <div className={`p-2 rounded-xl ${toast.type === 'success' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                 {toast.type === 'success' ? <CheckCircle2 size={20} /> : <AlertCircle size={20} />}
               </div>
               <p className="text-[12px] font-black uppercase tracking-widest text-white flex-1">{toast.message}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AlertCircle = ({ size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export default AdminDashboard;
``n
### File: $RelPath`n`$Ext
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { validateAdminCredentials, saveAdminSession } from '../lib/adminConfig';
import { Hammer, ArrowRight, User, Lock, AlertCircle } from 'lucide-react';

const AuthPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    await new Promise(resolve => setTimeout(resolve, 500));

    if (validateAdminCredentials(username, password)) {
      saveAdminSession();
      // Redireciona para o admin e recarrega para atualizar o contexto global
      navigate('/admin');
      window.location.reload();
    } else {
      setError('Credenciais incorretas para acesso ao CarlosAdmin.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-slate-900 p-10 rounded-[2.5rem] border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col items-center mb-10 text-center">
            <div className="bg-amber-500 p-4 rounded-2xl mb-6 shadow-xl shadow-amber-500/20">
              <Hammer size={32} className="text-slate-950" />
            </div>
            <h1 className="text-2xl font-black text-white uppercase tracking-tighter italic">
              Carlos<span className="text-amber-500">Admin</span>
            </h1>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Acesso Restrito</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1 flex items-center gap-2">
                <User size={12} /> Usuário de Acesso
              </label>
              <input
                type="text"
                required
                placeholder="Ex: CarlosAdmin"
                className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-800"
                value={username}
                onChange={(e) => { setUsername(e.target.value); setError(''); }}
                autoFocus
              />
            </div>

            <div>
              <label className="block text-[10px] font-black uppercase text-slate-500 tracking-widest mb-2 ml-1 flex items-center gap-2">
                <Lock size={12} /> Senha
              </label>
              <input
                type="password"
                required
                placeholder="********"
                className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white focus:border-amber-500/50 outline-none transition-all placeholder:text-slate-800"
                value={password}
                onChange={(e) => { setPassword(e.target.value); setError(''); }}
              />
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3">
                <AlertCircle size={18} className="text-red-400 shrink-0" />
                <p className="text-red-400 text-xs font-bold">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !username || !password}
              className="w-full bg-amber-500 text-slate-950 py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-amber-500/30 disabled:opacity-50"
            >
              {loading ? 'Validando...' : 'Acessar Painel'}
              {!loading && <ArrowRight size={20} />}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
``n
### File: $RelPath`n`$Ext
import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Services from '../components/Services';
import MicrowaveService from '../components/MicrowaveService';
import Features from '../components/Features';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import ContactForm from '../components/ContactForm';
import FAQ from '../components/FAQ';
import LocationMap from '../components/LocationMap';
import Footer from '../components/Footer';
import MobileStickyCTA from '../components/MobileStickyCTA';
import ContextBundler from '../components/ContextBundler';

const LandingPage: React.FC = () => {
  const [isBundlerOpen, setIsBundlerOpen] = useState(false);

  useEffect(() => {
    // Injeção de JSON-LD para SEO Local
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "CarlosMontagem - Conserto de Micro-ondas em SP",
      "description": "Assistência técnica de micro-ondas em São Paulo. Montagem de móveis como serviço secundário.",
      "image": "https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80",
      "@id": "https://carlosmontagem.com.br",
      "url": "https://carlosmontagem.com.br",
      "telephone": "+5511954558195",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "R. Bento Leite da Silva, 205",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "postalCode": "04911-000",
        "addressCountry": "BR"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": -23.657597,
        "longitude": -46.726207
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[type="application/ld+json"]');
      if (existingScript) existingScript.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 overflow-x-hidden selection:bg-amber-500 selection:text-slate-900">
      <Header />
      <main>
        <Hero />
        <MicrowaveService />
        <Features />
        <Services />
        <Portfolio />
        <ContactForm />
        <Testimonials />
        <FAQ />
        <LocationMap />
      </main>
      <Footer onOpenBundler={() => setIsBundlerOpen(true)} />
      <MobileStickyCTA />

      {isBundlerOpen && <ContextBundler onClose={() => setIsBundlerOpen(false)} />}
    </div>
  );
};

export default LandingPage;
``n
### File: $RelPath`n`$Ext

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';
import { ChevronRight, ChevronLeft, Check, Loader2 } from 'lucide-react';

// Definição das perguntas do questionário
interface Question {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'multiselect' | 'number';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

const QUESTIONS: Question[] = [
  {
    key: 'professional_name',
    label: 'Qual é o seu nome profissional?',
    type: 'text',
    placeholder: 'Ex: João Silva - Montador Profissional',
    required: true,
  },
  {
    key: 'cities',
    label: 'Em quais cidades você atua?',
    type: 'textarea',
    placeholder: 'Ex: São Paulo, Guarulhos, Osasco',
    required: true,
  },
  {
    key: 'experience_years',
    label: 'Quantos anos de experiência você tem?',
    type: 'number',
    placeholder: 'Ex: 5',
    required: true,
  },
  {
    key: 'specialties',
    label: 'Quais são suas especialidades?',
    type: 'multiselect',
    options: [
      'Cozinhas Planejadas',
      'Guarda-roupas',
      'Estantes e Racks',
      'Móveis de Escritório',
      'Berços e Móveis Infantis',
      'Móveis sob Medida',
      'Reparos e Manutenção',
      'Outros',
    ],
    required: true,
  },
  {
    key: 'social_instagram',
    label: 'Link do seu Instagram (opcional)',
    type: 'text',
    placeholder: 'https://instagram.com/seu_perfil',
    required: false,
  },
  {
    key: 'social_facebook',
    label: 'Link do seu Facebook (opcional)',
    type: 'text',
    placeholder: 'https://facebook.com/seu_perfil',
    required: false,
  },
];

const SetupWizard: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [accessGranted, setAccessGranted] = useState(false);
  const [accessKey, setAccessKey] = useState('');

  // Access key simples (pode ser alterado conforme necessidade)
  const SETUP_ACCESS_KEY = 'setup2026';

  // Carregar respostas existentes do Supabase
  useEffect(() => {
    if (!accessGranted) return;
    
    const loadExistingAnswers = async () => {
      try {
        const { data, error } = await supabase
          .from('site_content')
          .select('key, value');

        if (error) {
          console.error('Erro ao carregar dados existentes:', error);
          setLoading(false);
          return;
        }

        if (data) {
          const existingAnswers: Record<string, string> = {};
          data.forEach((item) => {
            existingAnswers[item.key] = item.value || '';
          });

          setAnswers(existingAnswers);

          // Encontrar a primeira pergunta não respondida
          const firstUnanswered = QUESTIONS.findIndex(
            (q) => !existingAnswers[q.key] || existingAnswers[q.key].trim() === ''
          );

          if (firstUnanswered !== -1) {
            setCurrentStep(firstUnanswered);
          } else {
            // Todas as perguntas foram respondidas
            setCurrentStep(QUESTIONS.length - 1);
          }
        }

        setLoading(false);
      } catch (err) {
        console.error('Exceção ao carregar dados:', err);
        setLoading(false);
      }
    };

    loadExistingAnswers();
  }, [accessGranted]);

  // Salvar resposta no Supabase
  const saveAnswer = async (key: string, value: string) => {
    try {
      const { error } = await supabase
        .from('site_content')
        .upsert({ key, value }, { onConflict: 'key' });

      if (error) {
        console.error('Erro ao salvar resposta:', error);
        throw error;
      }
    } catch (err) {
      console.error('Exceção ao salvar:', err);
      throw err;
    }
  };

  // Validar acesso
  const handleAccessSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessKey === SETUP_ACCESS_KEY) {
      setAccessGranted(true);
    } else {
      alert('Chave de acesso inválida!');
    }
  };

  // Avançar para próxima pergunta
  const handleNext = async () => {
    const currentQuestion = QUESTIONS[currentStep];
    const currentAnswer = answers[currentQuestion.key] || '';

    // Validar resposta obrigatória
    if (currentQuestion.required && currentAnswer.trim() === '') {
      alert('Por favor, responda esta pergunta antes de continuar.');
      return;
    }

    setSaving(true);
    try {
      await saveAnswer(currentQuestion.key, currentAnswer);
      setDirection(1);
      
      if (currentStep < QUESTIONS.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    } catch (err) {
      alert('Erro ao salvar resposta. Tente novamente.');
    } finally {
      setSaving(false);
    }
  };

  // Voltar para pergunta anterior
  const handlePrevious = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep(currentStep - 1);
    }
  };

  // Atualizar resposta
  const handleAnswerChange = (key: string, value: string) => {
    setAnswers({ ...answers, [key]: value });
  };

  // Alternar seleção múltipla
  const toggleMultiSelect = (key: string, option: string) => {
    const current = answers[key] || '';
    const selected = current.split(',').map((s) => s.trim()).filter(Boolean);
    
    if (selected.includes(option)) {
      const updated = selected.filter((s) => s !== option);
      handleAnswerChange(key, updated.join(', '));
    } else {
      handleAnswerChange(key, [...selected, option].join(', '));
    }
  };

  // Renderizar campo de input baseado no tipo
  const renderInput = (question: Question) => {
    const value = answers[question.key] || '';

    switch (question.type) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors resize-none"
            rows={4}
            autoFocus
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            autoFocus
          />
        );

      case 'multiselect':
        const selected = value.split(',').map((s) => s.trim()).filter(Boolean);
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {question.options?.map((option) => {
              const isSelected = selected.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleMultiSelect(question.key, option)}
                  className={`px-6 py-4 rounded-xl border-2 transition-all text-left font-medium ${
                    isSelected
                      ? 'bg-amber-500 border-amber-500 text-slate-950'
                      : 'bg-slate-800/50 border-amber-500/30 text-white hover:border-amber-500/60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-md border-2 flex items-center justify-center ${
                        isSelected ? 'bg-slate-950 border-slate-950' : 'border-amber-500/50'
                      }`}
                    >
                      {isSelected && <Check className="w-4 h-4 text-amber-500" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>
        );

      default: // text
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => handleAnswerChange(question.key, e.target.value)}
            placeholder={question.placeholder}
            className="w-full px-6 py-4 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white text-lg placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
            autoFocus
          />
        );
    }
  };

  // Tela de acesso
  if (!accessGranted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
        {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
        <motion.div
          {...({ initial: { opacity: 0, scale: 0.9 }, animate: { opacity: 1, scale: 1 }, className: "bg-slate-900/50 backdrop-blur-xl border-2 border-amber-500/30 rounded-2xl p-8 max-w-md w-full" } as any)}
        >
          <h1 className="text-3xl font-black text-amber-500 mb-2">Setup Wizard</h1>
          <p className="text-slate-400 mb-6">
            Configure seu site profissional de forma rápida e intuitiva.
          </p>

          <form onSubmit={handleAccessSubmit}>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Chave de Acesso
            </label>
            <input
              type="password"
              value={accessKey}
              onChange={(e) => setAccessKey(e.target.value)}
              placeholder="Digite a chave de acesso"
              className="w-full px-4 py-3 bg-slate-800/50 border-2 border-amber-500/30 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors mb-4"
              autoFocus
            />

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold py-3 rounded-xl transition-colors"
            >
              Acessar
            </button>
          </form>

          <p className="text-xs text-slate-500 mt-4 text-center">
            Dica: A chave padrão é <code className="bg-slate-800 px-2 py-1 rounded">setup2026</code>
          </p>
        </motion.div>
      </div>
    );
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
          <p className="text-slate-400 font-semibold">Carregando suas respostas...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-slate-400">
              Pergunta {currentStep + 1} de {QUESTIONS.length}
            </span>
            <span className="text-sm font-semibold text-amber-500">{Math.round(progress)}%</span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
            <motion.div
              {...({ className: "h-full bg-gradient-to-r from-amber-500 to-amber-600", initial: { width: 0 }, animate: { width: `${progress}%` }, transition: { duration: 0.5, ease: 'easeOut' } } as any)}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          {/* FIX: Apply any cast to motion props to resolve environment-specific type mismatches */}
          <motion.div
            key={currentStep}
            {...({ initial: { opacity: 0, x: direction * 100 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: direction * -100 }, transition: { duration: 0.3, ease: 'easeInOut' }, className: "bg-slate-900/50 backdrop-blur-xl border-2 border-amber-500/30 rounded-2xl p-8 md:p-12" } as any)}
          >
            <h2 className="text-2xl md:text-3xl font-black text-white mb-6">
              {currentQuestion.label}
            </h2>

            {renderInput(currentQuestion)}

            {!currentQuestion.required && (
              <p className="text-sm text-slate-500 mt-2">Campo opcional</p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-8">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-5 h-5" />
            Anterior
          </button>

          <button
            onClick={handleNext}
            disabled={saving}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl transition-colors disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Salvando...
              </>
            ) : currentStep === QUESTIONS.length - 1 ? (
              <>
                <Check className="w-5 h-5" />
                Concluir
              </>
            ) : (
              <>
                Próximo
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Completion Message */}
        {currentStep === QUESTIONS.length - 1 && answers[currentQuestion.key] && (
          /* FIX: Apply any cast to motion props to resolve environment-specific type mismatches, using JS comment outside JSX */
          <motion.div
            {...({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, className: "mt-8 p-6 bg-green-500/20 border-2 border-green-500/50 rounded-xl" } as any)}
          >
            <p className="text-green-400 font-semibold text-center">
              ✅ Parabéns! Você completou todas as perguntas. Suas respostas foram salvas com sucesso!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SetupWizard;
``n
### File: $RelPath`n`$Ext
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { hasValidAdminSession } from './lib/adminConfig';
import { WizardProvider } from './lib/WizardContext';
import ConversationWizard from './components/ConversationWizard';

// Layouts e Páginas
import LandingPage from './pages/LandingPage';
import AdminDashboard from './pages/AdminDashboard';
import AuthPage from './pages/AuthPage';
import SetupWizard from './pages/SetupWizard';

// Contexto de Autenticação Simplificado (Zero-Auth)
interface AuthContextType {
  isAdmin: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ isAdmin: false, loading: true });

export const useAuth = () => useContext(AuthContext);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-950 text-amber-500 font-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="tracking-widest uppercase text-xs">Validando Acesso...</p>
        </div>
      </div>
    );
  }

  if (!isAdmin) return <Navigate to="/auth" replace />;

  return <>{children}</>;
};

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminSession = () => {
      const hasSession = hasValidAdminSession();
      setIsAdmin(hasSession);
      setLoading(false);
    };

    checkAdminSession();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'admin_session_token') {
        const hasSession = hasValidAdminSession();
        setIsAdmin(hasSession);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <AuthContext.Provider value={{ isAdmin, loading }}>
      <WizardProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/setup" element={<SetupWizard />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            {/* Fallback para rotas não encontradas */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
        <ConversationWizard />
      </WizardProvider>
    </AuthContext.Provider>
  );
};

export default App;
``n
### File: $RelPath`n`$Ext
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply font-sans antialiased bg-slate-50;
    font-family: 'Inter', sans-serif;
    scroll-behavior: smooth;
  }

  html {
    scroll-padding-top: 5rem;
  }
}

@layer components {
  .custom-scrollbar::-webkit-scrollbar {
    width: 8px;
  }

  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }

  .custom-scrollbar::-webkit-scrollbar-thumb {
    @apply bg-slate-700/80 rounded-full;
  }

  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    @apply bg-amber-500;
  }
}

.h-safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}
``n
### File: $RelPath`n`$Ext
<html lang="pt-BR" class="scroll-pt-20">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    
    <!-- Favicon -->
    <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23f59e0b'><path d='M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z'/></svg>">

    <title>CarlosMontagem | Conserto de Micro-ondas em São Paulo</title>
    <meta name="title" content="CarlosMontagem | Conserto de Micro-ondas em São Paulo">
    <meta name="description" content="Conserto de micro-ondas com garantia de 90 dias. Atendimento em toda a Grande SP. Solicite seu orçamento agora!">
    <meta name="keywords" content="conserto de micro-ondas, assistência técnica micro-ondas, micro-ondas não esquenta, micro-ondas não liga, São Paulo, Grande SP, montagem de móveis">
    <meta name="author" content="Carlos Montagem Profissional">

    <meta property="og:type" content="website">
    <meta property="og:url" content="https://carlosmontagem.com.br/">
    <meta property="og:title" content="CarlosMontagem | Conserto de Micro-ondas em São Paulo">
    <meta property="og:description" content="Conserto de micro-ondas com garantia de 90 dias. Atendimento em toda a Grande SP. Solicite seu orçamento agora!">
    <meta property="og:image" content="https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80">

    <meta property="twitter:card" content="summary_large_image">
    <meta property="twitter:url" content="https://carlosmontagem.com.br/">
    <meta property="twitter:title" content="CarlosMontagem | Conserto de Micro-ondas em São Paulo">
    <meta property="twitter:description" content="Conserto de micro-ondas com garantia de 90 dias. Atendimento em toda a Grande SP. Solicite seu orçamento agora!">
    <meta property="twitter:image" content="https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/index.tsx"></script>
  </body>
</html>
``n
### File: $RelPath`n`$Ext
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './output.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Não foi possível encontrar o elemento root para montar a aplicação.");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
``n
### File: $RelPath`n`$Ext
*, ::before, ::after {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

::backdrop {
  --tw-border-spacing-x: 0;
  --tw-border-spacing-y: 0;
  --tw-translate-x: 0;
  --tw-translate-y: 0;
  --tw-rotate: 0;
  --tw-skew-x: 0;
  --tw-skew-y: 0;
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  --tw-pan-x:  ;
  --tw-pan-y:  ;
  --tw-pinch-zoom:  ;
  --tw-scroll-snap-strictness: proximity;
  --tw-gradient-from-position:  ;
  --tw-gradient-via-position:  ;
  --tw-gradient-to-position:  ;
  --tw-ordinal:  ;
  --tw-slashed-zero:  ;
  --tw-numeric-figure:  ;
  --tw-numeric-spacing:  ;
  --tw-numeric-fraction:  ;
  --tw-ring-inset:  ;
  --tw-ring-offset-width: 0px;
  --tw-ring-offset-color: #fff;
  --tw-ring-color: rgb(59 130 246 / 0.5);
  --tw-ring-offset-shadow: 0 0 #0000;
  --tw-ring-shadow: 0 0 #0000;
  --tw-shadow: 0 0 #0000;
  --tw-shadow-colored: 0 0 #0000;
  --tw-blur:  ;
  --tw-brightness:  ;
  --tw-contrast:  ;
  --tw-grayscale:  ;
  --tw-hue-rotate:  ;
  --tw-invert:  ;
  --tw-saturate:  ;
  --tw-sepia:  ;
  --tw-drop-shadow:  ;
  --tw-backdrop-blur:  ;
  --tw-backdrop-brightness:  ;
  --tw-backdrop-contrast:  ;
  --tw-backdrop-grayscale:  ;
  --tw-backdrop-hue-rotate:  ;
  --tw-backdrop-invert:  ;
  --tw-backdrop-opacity:  ;
  --tw-backdrop-saturate:  ;
  --tw-backdrop-sepia:  ;
  --tw-contain-size:  ;
  --tw-contain-layout:  ;
  --tw-contain-paint:  ;
  --tw-contain-style:  ;
}

/*
! tailwindcss v3.4.19 | MIT License | https://tailwindcss.com
*/

/*
1. Prevent padding and border from affecting element width. (https://github.com/mozdevs/cssremedy/issues/4)
2. Allow adding a border to an element by just adding a border-width. (https://github.com/tailwindcss/tailwindcss/pull/116)
*/

*,
::before,
::after {
  box-sizing: border-box;
  /* 1 */
  border-width: 0;
  /* 2 */
  border-style: solid;
  /* 2 */
  border-color: #e5e7eb;
  /* 2 */
}

::before,
::after {
  --tw-content: '';
}

/*
1. Use a consistent sensible line-height in all browsers.
2. Prevent adjustments of font size after orientation changes in iOS.
3. Use a more readable tab size.
4. Use the user's configured `sans` font-family by default.
5. Use the user's configured `sans` font-feature-settings by default.
6. Use the user's configured `sans` font-variation-settings by default.
7. Disable tap highlights on iOS
*/

html,
:host {
  line-height: 1.5;
  /* 1 */
  -webkit-text-size-adjust: 100%;
  /* 2 */
  -moz-tab-size: 4;
  /* 3 */
  -o-tab-size: 4;
     tab-size: 4;
  /* 3 */
  font-family: Inter, sans-serif;
  /* 4 */
  font-feature-settings: normal;
  /* 5 */
  font-variation-settings: normal;
  /* 6 */
  -webkit-tap-highlight-color: transparent;
  /* 7 */
}

/*
1. Remove the margin in all browsers.
2. Inherit line-height from `html` so users can set them as a class directly on the `html` element.
*/

body {
  margin: 0;
  /* 1 */
  line-height: inherit;
  /* 2 */
}

/*
1. Add the correct height in Firefox.
2. Correct the inheritance of border color in Firefox. (https://bugzilla.mozilla.org/show_bug.cgi?id=190655)
3. Ensure horizontal rules are visible by default.
*/

hr {
  height: 0;
  /* 1 */
  color: inherit;
  /* 2 */
  border-top-width: 1px;
  /* 3 */
}

/*
Add the correct text decoration in Chrome, Edge, and Safari.
*/

abbr:where([title]) {
  -webkit-text-decoration: underline dotted;
          text-decoration: underline dotted;
}

/*
Remove the default font size and weight for headings.
*/

h1,
h2,
h3,
h4,
h5,
h6 {
  font-size: inherit;
  font-weight: inherit;
}

/*
Reset links to optimize for opt-in styling instead of opt-out.
*/

a {
  color: inherit;
  text-decoration: inherit;
}

/*
Add the correct font weight in Edge and Safari.
*/

b,
strong {
  font-weight: bolder;
}

/*
1. Use the user's configured `mono` font-family by default.
2. Use the user's configured `mono` font-feature-settings by default.
3. Use the user's configured `mono` font-variation-settings by default.
4. Correct the odd `em` font sizing in all browsers.
*/

code,
kbd,
samp,
pre {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
  /* 1 */
  font-feature-settings: normal;
  /* 2 */
  font-variation-settings: normal;
  /* 3 */
  font-size: 1em;
  /* 4 */
}

/*
Add the correct font size in all browsers.
*/

small {
  font-size: 80%;
}

/*
Prevent `sub` and `sup` elements from affecting the line height in all browsers.
*/

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

/*
1. Remove text indentation from table contents in Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=999088, https://bugs.webkit.org/show_bug.cgi?id=201297)
2. Correct table border color inheritance in all Chrome and Safari. (https://bugs.chromium.org/p/chromium/issues/detail?id=935729, https://bugs.webkit.org/show_bug.cgi?id=195016)
3. Remove gaps between table borders by default.
*/

table {
  text-indent: 0;
  /* 1 */
  border-color: inherit;
  /* 2 */
  border-collapse: collapse;
  /* 3 */
}

/*
1. Change the font styles in all browsers.
2. Remove the margin in Firefox and Safari.
3. Remove default padding in all browsers.
*/

button,
input,
optgroup,
select,
textarea {
  font-family: inherit;
  /* 1 */
  font-feature-settings: inherit;
  /* 1 */
  font-variation-settings: inherit;
  /* 1 */
  font-size: 100%;
  /* 1 */
  font-weight: inherit;
  /* 1 */
  line-height: inherit;
  /* 1 */
  letter-spacing: inherit;
  /* 1 */
  color: inherit;
  /* 1 */
  margin: 0;
  /* 2 */
  padding: 0;
  /* 3 */
}

/*
Remove the inheritance of text transform in Edge and Firefox.
*/

button,
select {
  text-transform: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Remove default button styles.
*/

button,
input:where([type='button']),
input:where([type='reset']),
input:where([type='submit']) {
  -webkit-appearance: button;
  /* 1 */
  background-color: transparent;
  /* 2 */
  background-image: none;
  /* 2 */
}

/*
Use the modern Firefox focus style for all focusable elements.
*/

:-moz-focusring {
  outline: auto;
}

/*
Remove the additional `:invalid` styles in Firefox. (https://github.com/mozilla/gecko-dev/blob/2f9eacd9d3d995c937b4251a5557d95d494c9be1/layout/style/res/forms.css#L728-L737)
*/

:-moz-ui-invalid {
  box-shadow: none;
}

/*
Add the correct vertical alignment in Chrome and Firefox.
*/

progress {
  vertical-align: baseline;
}

/*
Correct the cursor style of increment and decrement buttons in Safari.
*/

::-webkit-inner-spin-button,
::-webkit-outer-spin-button {
  height: auto;
}

/*
1. Correct the odd appearance in Chrome and Safari.
2. Correct the outline style in Safari.
*/

[type='search'] {
  -webkit-appearance: textfield;
  /* 1 */
  outline-offset: -2px;
  /* 2 */
}

/*
Remove the inner padding in Chrome and Safari on macOS.
*/

::-webkit-search-decoration {
  -webkit-appearance: none;
}

/*
1. Correct the inability to style clickable types in iOS and Safari.
2. Change font properties to `inherit` in Safari.
*/

::-webkit-file-upload-button {
  -webkit-appearance: button;
  /* 1 */
  font: inherit;
  /* 2 */
}

/*
Add the correct display in Chrome and Safari.
*/

summary {
  display: list-item;
}

/*
Removes the default spacing and border for appropriate elements.
*/

blockquote,
dl,
dd,
h1,
h2,
h3,
h4,
h5,
h6,
hr,
figure,
p,
pre {
  margin: 0;
}

fieldset {
  margin: 0;
  padding: 0;
}

legend {
  padding: 0;
}

ol,
ul,
menu {
  list-style: none;
  margin: 0;
  padding: 0;
}

/*
Reset default styling for dialogs.
*/

dialog {
  padding: 0;
}

/*
Prevent resizing textareas horizontally by default.
*/

textarea {
  resize: vertical;
}

/*
1. Reset the default placeholder opacity in Firefox. (https://github.com/tailwindlabs/tailwindcss/issues/3300)
2. Set the default placeholder color to the user's configured gray 400 color.
*/

input::-moz-placeholder, textarea::-moz-placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

input::placeholder,
textarea::placeholder {
  opacity: 1;
  /* 1 */
  color: #9ca3af;
  /* 2 */
}

/*
Set the default cursor for buttons.
*/

button,
[role="button"] {
  cursor: pointer;
}

/*
Make sure disabled buttons don't get the pointer cursor.
*/

:disabled {
  cursor: default;
}

/*
1. Make replaced elements `display: block` by default. (https://github.com/mozdevs/cssremedy/issues/14)
2. Add `vertical-align: middle` to align replaced elements more sensibly by default. (https://github.com/jensimmons/cssremedy/issues/14#issuecomment-634934210)
   This can trigger a poorly considered lint error in some tools but is included by design.
*/

img,
svg,
video,
canvas,
audio,
iframe,
embed,
object {
  display: block;
  /* 1 */
  vertical-align: middle;
  /* 2 */
}

/*
Constrain images and videos to the parent width and preserve their intrinsic aspect ratio. (https://github.com/mozdevs/cssremedy/issues/14)
*/

img,
video {
  max-width: 100%;
  height: auto;
}

/* Make elements with the HTML hidden attribute stay hidden by default */

[hidden]:where(:not([hidden="until-found"])) {
  display: none;
}

body {
  --tw-bg-opacity: 1;
  background-color: rgb(248 250 252 / var(--tw-bg-opacity, 1));
  font-family: Inter, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-family: 'Inter', sans-serif;
  scroll-behavior: smooth;
}

html {
  scroll-padding-top: 5rem;
}

.container {
  width: 100%;
}

@media (min-width: 640px) {
  .container {
    max-width: 640px;
  }
}

@media (min-width: 768px) {
  .container {
    max-width: 768px;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1024px;
  }
}

@media (min-width: 1280px) {
  .container {
    max-width: 1280px;
  }
}

@media (min-width: 1536px) {
  .container {
    max-width: 1536px;
  }
}

.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  border-radius: 9999px;
  --tw-bg-opacity: 1;
  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.pointer-events-none {
  pointer-events: none;
}

.pointer-events-auto {
  pointer-events: auto;
}

.fixed {
  position: fixed;
}

.absolute {
  position: absolute;
}

.relative {
  position: relative;
}

.sticky {
  position: sticky;
}

.inset-0 {
  inset: 0px;
}

.-bottom-10 {
  bottom: -2.5rem;
}

.-bottom-2 {
  bottom: -0.5rem;
}

.-right-1 {
  right: -0.25rem;
}

.-right-10 {
  right: -2.5rem;
}

.-top-1 {
  top: -0.25rem;
}

.bottom-0 {
  bottom: 0px;
}

.bottom-6 {
  bottom: 1.5rem;
}

.bottom-8 {
  bottom: 2rem;
}

.left-0 {
  left: 0px;
}

.left-1\/2 {
  left: 50%;
}

.left-3 {
  left: 0.75rem;
}

.left-4 {
  left: 1rem;
}

.right-0 {
  right: 0px;
}

.right-6 {
  right: 1.5rem;
}

.right-8 {
  right: 2rem;
}

.top-0 {
  top: 0px;
}

.top-1\/2 {
  top: 50%;
}

.top-3 {
  top: 0.75rem;
}

.top-6 {
  top: 1.5rem;
}

.-z-10 {
  z-index: -10;
}

.z-0 {
  z-index: 0;
}

.z-10 {
  z-index: 10;
}

.z-50 {
  z-index: 50;
}

.z-\[100\] {
  z-index: 100;
}

.z-\[200\] {
  z-index: 200;
}

.z-\[60\] {
  z-index: 60;
}

.col-span-1 {
  grid-column: span 1 / span 1;
}

.mx-2 {
  margin-left: 0.5rem;
  margin-right: 0.5rem;
}

.mx-auto {
  margin-left: auto;
  margin-right: auto;
}

.my-4 {
  margin-top: 1rem;
  margin-bottom: 1rem;
}

.mb-1 {
  margin-bottom: 0.25rem;
}

.mb-10 {
  margin-bottom: 2.5rem;
}

.mb-12 {
  margin-bottom: 3rem;
}

.mb-16 {
  margin-bottom: 4rem;
}

.mb-2 {
  margin-bottom: 0.5rem;
}

.mb-24 {
  margin-bottom: 6rem;
}

.mb-3 {
  margin-bottom: 0.75rem;
}

.mb-4 {
  margin-bottom: 1rem;
}

.mb-6 {
  margin-bottom: 1.5rem;
}

.mb-8 {
  margin-bottom: 2rem;
}

.ml-1 {
  margin-left: 0.25rem;
}

.mt-1 {
  margin-top: 0.25rem;
}

.mt-12 {
  margin-top: 3rem;
}

.mt-2 {
  margin-top: 0.5rem;
}

.mt-4 {
  margin-top: 1rem;
}

.mt-8 {
  margin-top: 2rem;
}

.mt-auto {
  margin-top: auto;
}

.line-clamp-2 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.block {
  display: block;
}

.inline-block {
  display: inline-block;
}

.flex {
  display: flex;
}

.inline-flex {
  display: inline-flex;
}

.table {
  display: table;
}

.grid {
  display: grid;
}

.hidden {
  display: none;
}

.aspect-\[4\/3\] {
  aspect-ratio: 4/3;
}

.aspect-video {
  aspect-ratio: 16 / 9;
}

.h-10 {
  height: 2.5rem;
}

.h-12 {
  height: 3rem;
}

.h-14 {
  height: 3.5rem;
}

.h-16 {
  height: 4rem;
}

.h-2 {
  height: 0.5rem;
}

.h-20 {
  height: 5rem;
}

.h-24 {
  height: 6rem;
}

.h-4 {
  height: 1rem;
}

.h-5 {
  height: 1.25rem;
}

.h-6 {
  height: 1.5rem;
}

.h-64 {
  height: 16rem;
}

.h-8 {
  height: 2rem;
}

.h-80 {
  height: 20rem;
}

.h-96 {
  height: 24rem;
}

.h-\[1px\] {
  height: 1px;
}

.h-\[2px\] {
  height: 2px;
}

.h-\[3px\] {
  height: 3px;
}

.h-full {
  height: 100%;
}

.h-screen {
  height: 100vh;
}

.max-h-\[85vh\] {
  max-height: 85vh;
}

.max-h-\[90vh\] {
  max-height: 90vh;
}

.min-h-screen {
  min-height: 100vh;
}

.w-0 {
  width: 0px;
}

.w-10 {
  width: 2.5rem;
}

.w-12 {
  width: 3rem;
}

.w-14 {
  width: 3.5rem;
}

.w-16 {
  width: 4rem;
}

.w-20 {
  width: 5rem;
}

.w-24 {
  width: 6rem;
}

.w-4 {
  width: 1rem;
}

.w-5 {
  width: 1.25rem;
}

.w-6 {
  width: 1.5rem;
}

.w-8 {
  width: 2rem;
}

.w-80 {
  width: 20rem;
}

.w-96 {
  width: 24rem;
}

.w-\[1px\] {
  width: 1px;
}

.w-full {
  width: 100%;
}

.min-w-0 {
  min-width: 0px;
}

.max-w-2xl {
  max-width: 42rem;
}

.max-w-3xl {
  max-width: 48rem;
}

.max-w-4xl {
  max-width: 56rem;
}

.max-w-5xl {
  max-width: 64rem;
}

.max-w-6xl {
  max-width: 72rem;
}

.max-w-md {
  max-width: 28rem;
}

.max-w-sm {
  max-width: 24rem;
}

.max-w-xl {
  max-width: 36rem;
}

.flex-1 {
  flex: 1 1 0%;
}

.flex-\[2\] {
  flex: 2;
}

.flex-shrink-0 {
  flex-shrink: 0;
}

.shrink-0 {
  flex-shrink: 0;
}

.flex-grow {
  flex-grow: 1;
}

.-translate-x-1\/2 {
  --tw-translate-x: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.-translate-y-1\/2 {
  --tw-translate-y: -50%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.translate-x-4 {
  --tw-translate-x: 1rem;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.translate-y-full {
  --tw-translate-y: 100%;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.-rotate-12 {
  --tw-rotate: -12deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.rotate-180 {
  --tw-rotate: 180deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.transform {
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

.animate-ping {
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

@keyframes pulse {
  50% {
    opacity: .5;
  }
}

.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

.cursor-default {
  cursor: default;
}

.cursor-pointer {
  cursor: pointer;
}

.select-none {
  -webkit-user-select: none;
     -moz-user-select: none;
          user-select: none;
}

.resize-none {
  resize: none;
}

.scroll-mt-24 {
  scroll-margin-top: 6rem;
}

.scroll-pt-20 {
  scroll-padding-top: 5rem;
}

.appearance-none {
  -webkit-appearance: none;
     -moz-appearance: none;
          appearance: none;
}

.grid-cols-1 {
  grid-template-columns: repeat(1, minmax(0, 1fr));
}

.flex-col {
  flex-direction: column;
}

.flex-wrap {
  flex-wrap: wrap;
}

.items-start {
  align-items: flex-start;
}

.items-center {
  align-items: center;
}

.items-stretch {
  align-items: stretch;
}

.justify-end {
  justify-content: flex-end;
}

.justify-center {
  justify-content: center;
}

.justify-between {
  justify-content: space-between;
}

.gap-1 {
  gap: 0.25rem;
}

.gap-10 {
  gap: 2.5rem;
}

.gap-12 {
  gap: 3rem;
}

.gap-2 {
  gap: 0.5rem;
}

.gap-3 {
  gap: 0.75rem;
}

.gap-4 {
  gap: 1rem;
}

.gap-6 {
  gap: 1.5rem;
}

.gap-8 {
  gap: 2rem;
}

.space-y-3 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(0.75rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(0.75rem * var(--tw-space-y-reverse));
}

.space-y-4 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(1rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(1rem * var(--tw-space-y-reverse));
}

.space-y-6 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(1.5rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(1.5rem * var(--tw-space-y-reverse));
}

.space-y-8 > :not([hidden]) ~ :not([hidden]) {
  --tw-space-y-reverse: 0;
  margin-top: calc(2rem * calc(1 - var(--tw-space-y-reverse)));
  margin-bottom: calc(2rem * var(--tw-space-y-reverse));
}

.divide-y > :not([hidden]) ~ :not([hidden]) {
  --tw-divide-y-reverse: 0;
  border-top-width: calc(1px * calc(1 - var(--tw-divide-y-reverse)));
  border-bottom-width: calc(1px * var(--tw-divide-y-reverse));
}

.divide-white\/5 > :not([hidden]) ~ :not([hidden]) {
  border-color: rgb(255 255 255 / 0.05);
}

.overflow-hidden {
  overflow: hidden;
}

.overflow-y-auto {
  overflow-y: auto;
}

.overflow-x-hidden {
  overflow-x: hidden;
}

.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.break-all {
  word-break: break-all;
}

.rounded {
  border-radius: 0.25rem;
}

.rounded-2xl {
  border-radius: 1rem;
}

.rounded-3xl {
  border-radius: 1.5rem;
}

.rounded-\[1\.5rem\] {
  border-radius: 1.5rem;
}

.rounded-\[2\.5rem\] {
  border-radius: 2.5rem;
}

.rounded-\[2rem\] {
  border-radius: 2rem;
}

.rounded-\[3rem\] {
  border-radius: 3rem;
}

.rounded-full {
  border-radius: 9999px;
}

.rounded-lg {
  border-radius: 0.5rem;
}

.rounded-md {
  border-radius: 0.375rem;
}

.rounded-xl {
  border-radius: 0.75rem;
}

.rounded-bl-\[4rem\] {
  border-bottom-left-radius: 4rem;
}

.border {
  border-width: 1px;
}

.border-2 {
  border-width: 2px;
}

.border-4 {
  border-width: 4px;
}

.border-b {
  border-bottom-width: 1px;
}

.border-l {
  border-left-width: 1px;
}

.border-r {
  border-right-width: 1px;
}

.border-t {
  border-top-width: 1px;
}

.border-dashed {
  border-style: dashed;
}

.border-amber-500 {
  --tw-border-opacity: 1;
  border-color: rgb(245 158 11 / var(--tw-border-opacity, 1));
}

.border-amber-500\/20 {
  border-color: rgb(245 158 11 / 0.2);
}

.border-amber-500\/30 {
  border-color: rgb(245 158 11 / 0.3);
}

.border-amber-500\/50 {
  border-color: rgb(245 158 11 / 0.5);
}

.border-green-500\/50 {
  border-color: rgb(34 197 94 / 0.5);
}

.border-red-400\/20 {
  border-color: rgb(248 113 113 / 0.2);
}

.border-red-500\/20 {
  border-color: rgb(239 68 68 / 0.2);
}

.border-red-500\/50 {
  border-color: rgb(239 68 68 / 0.5);
}

.border-slate-100 {
  --tw-border-opacity: 1;
  border-color: rgb(241 245 249 / var(--tw-border-opacity, 1));
}

.border-slate-200 {
  --tw-border-opacity: 1;
  border-color: rgb(226 232 240 / var(--tw-border-opacity, 1));
}

.border-slate-200\/60 {
  border-color: rgb(226 232 240 / 0.6);
}

.border-slate-800 {
  --tw-border-opacity: 1;
  border-color: rgb(30 41 59 / var(--tw-border-opacity, 1));
}

.border-slate-900 {
  --tw-border-opacity: 1;
  border-color: rgb(15 23 42 / var(--tw-border-opacity, 1));
}

.border-slate-950 {
  --tw-border-opacity: 1;
  border-color: rgb(2 6 23 / var(--tw-border-opacity, 1));
}

.border-transparent {
  border-color: transparent;
}

.border-white\/10 {
  border-color: rgb(255 255 255 / 0.1);
}

.border-white\/5 {
  border-color: rgb(255 255 255 / 0.05);
}

.border-t-amber-500 {
  --tw-border-opacity: 1;
  border-top-color: rgb(245 158 11 / var(--tw-border-opacity, 1));
}

.border-t-transparent {
  border-top-color: transparent;
}

.bg-\[\#25D366\] {
  --tw-bg-opacity: 1;
  background-color: rgb(37 211 102 / var(--tw-bg-opacity, 1));
}

.bg-amber-50\/50 {
  background-color: rgb(255 251 235 / 0.5);
}

.bg-amber-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.bg-amber-500\/10 {
  background-color: rgb(245 158 11 / 0.1);
}

.bg-amber-500\/20 {
  background-color: rgb(245 158 11 / 0.2);
}

.bg-amber-500\/5 {
  background-color: rgb(245 158 11 / 0.05);
}

.bg-blue-500\/20 {
  background-color: rgb(59 130 246 / 0.2);
}

.bg-green-500\/20 {
  background-color: rgb(34 197 94 / 0.2);
}

.bg-red-400\/10 {
  background-color: rgb(248 113 113 / 0.1);
}

.bg-red-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(239 68 68 / var(--tw-bg-opacity, 1));
}

.bg-red-500\/10 {
  background-color: rgb(239 68 68 / 0.1);
}

.bg-red-500\/20 {
  background-color: rgb(239 68 68 / 0.2);
}

.bg-slate-100 {
  --tw-bg-opacity: 1;
  background-color: rgb(241 245 249 / var(--tw-bg-opacity, 1));
}

.bg-slate-200 {
  --tw-bg-opacity: 1;
  background-color: rgb(226 232 240 / var(--tw-bg-opacity, 1));
}

.bg-slate-50 {
  --tw-bg-opacity: 1;
  background-color: rgb(248 250 252 / var(--tw-bg-opacity, 1));
}

.bg-slate-800 {
  --tw-bg-opacity: 1;
  background-color: rgb(30 41 59 / var(--tw-bg-opacity, 1));
}

.bg-slate-800\/50 {
  background-color: rgb(30 41 59 / 0.5);
}

.bg-slate-900 {
  --tw-bg-opacity: 1;
  background-color: rgb(15 23 42 / var(--tw-bg-opacity, 1));
}

.bg-slate-900\/30 {
  background-color: rgb(15 23 42 / 0.3);
}

.bg-slate-900\/50 {
  background-color: rgb(15 23 42 / 0.5);
}

.bg-slate-950 {
  --tw-bg-opacity: 1;
  background-color: rgb(2 6 23 / var(--tw-bg-opacity, 1));
}

.bg-slate-950\/40 {
  background-color: rgb(2 6 23 / 0.4);
}

.bg-slate-950\/50 {
  background-color: rgb(2 6 23 / 0.5);
}

.bg-slate-950\/80 {
  background-color: rgb(2 6 23 / 0.8);
}

.bg-slate-950\/90 {
  background-color: rgb(2 6 23 / 0.9);
}

.bg-transparent {
  background-color: transparent;
}

.bg-white {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

.bg-white\/10 {
  background-color: rgb(255 255 255 / 0.1);
}

.bg-white\/20 {
  background-color: rgb(255 255 255 / 0.2);
}

.bg-white\/5 {
  background-color: rgb(255 255 255 / 0.05);
}

.bg-white\/\[0\.02\] {
  background-color: rgb(255 255 255 / 0.02);
}

.bg-gradient-to-br {
  background-image: linear-gradient(to bottom right, var(--tw-gradient-stops));
}

.bg-gradient-to-r {
  background-image: linear-gradient(to right, var(--tw-gradient-stops));
}

.bg-gradient-to-t {
  background-image: linear-gradient(to top, var(--tw-gradient-stops));
}

.from-amber-500 {
  --tw-gradient-from: #f59e0b var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(245 158 11 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.from-amber-600 {
  --tw-gradient-from: #d97706 var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(217 119 6 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.from-slate-900 {
  --tw-gradient-from: #0f172a var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(15 23 42 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.from-slate-950 {
  --tw-gradient-from: #020617 var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(2 6 23 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.from-transparent {
  --tw-gradient-from: transparent var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(0 0 0 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.from-white\/\[0\.03\] {
  --tw-gradient-from: rgb(255 255 255 / 0.03) var(--tw-gradient-from-position);
  --tw-gradient-to: rgb(255 255 255 / 0) var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-to);
}

.via-amber-400 {
  --tw-gradient-to: rgb(251 191 36 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), #fbbf24 var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.via-slate-900 {
  --tw-gradient-to: rgb(15 23 42 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), #0f172a var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.via-slate-900\/20 {
  --tw-gradient-to: rgb(15 23 42 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), rgb(15 23 42 / 0.2) var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.via-slate-950\/80 {
  --tw-gradient-to: rgb(2 6 23 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), rgb(2 6 23 / 0.8) var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.via-transparent {
  --tw-gradient-to: rgb(0 0 0 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), transparent var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.via-white\/10 {
  --tw-gradient-to: rgb(255 255 255 / 0)  var(--tw-gradient-to-position);
  --tw-gradient-stops: var(--tw-gradient-from), rgb(255 255 255 / 0.1) var(--tw-gradient-via-position), var(--tw-gradient-to);
}

.to-amber-200 {
  --tw-gradient-to: #fde68a var(--tw-gradient-to-position);
}

.to-amber-500 {
  --tw-gradient-to: #f59e0b var(--tw-gradient-to-position);
}

.to-amber-600 {
  --tw-gradient-to: #d97706 var(--tw-gradient-to-position);
}

.to-slate-900 {
  --tw-gradient-to: #0f172a var(--tw-gradient-to-position);
}

.to-slate-950 {
  --tw-gradient-to: #020617 var(--tw-gradient-to-position);
}

.to-slate-950\/20 {
  --tw-gradient-to: rgb(2 6 23 / 0.2) var(--tw-gradient-to-position);
}

.to-transparent {
  --tw-gradient-to: transparent var(--tw-gradient-to-position);
}

.to-white\/\[0\.01\] {
  --tw-gradient-to: rgb(255 255 255 / 0.01) var(--tw-gradient-to-position);
}

.bg-clip-text {
  -webkit-background-clip: text;
          background-clip: text;
}

.object-cover {
  -o-object-fit: cover;
     object-fit: cover;
}

.p-10 {
  padding: 2.5rem;
}

.p-12 {
  padding: 3rem;
}

.p-2 {
  padding: 0.5rem;
}

.p-2\.5 {
  padding: 0.625rem;
}

.p-3 {
  padding: 0.75rem;
}

.p-4 {
  padding: 1rem;
}

.p-6 {
  padding: 1.5rem;
}

.p-8 {
  padding: 2rem;
}

.px-10 {
  padding-left: 2.5rem;
  padding-right: 2.5rem;
}

.px-2 {
  padding-left: 0.5rem;
  padding-right: 0.5rem;
}

.px-3 {
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}

.px-4 {
  padding-left: 1rem;
  padding-right: 1rem;
}

.px-6 {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

.px-8 {
  padding-left: 2rem;
  padding-right: 2rem;
}

.py-1 {
  padding-top: 0.25rem;
  padding-bottom: 0.25rem;
}

.py-2 {
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;
}

.py-2\.5 {
  padding-top: 0.625rem;
  padding-bottom: 0.625rem;
}

.py-20 {
  padding-top: 5rem;
  padding-bottom: 5rem;
}

.py-24 {
  padding-top: 6rem;
  padding-bottom: 6rem;
}

.py-3 {
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}

.py-3\.5 {
  padding-top: 0.875rem;
  padding-bottom: 0.875rem;
}

.py-32 {
  padding-top: 8rem;
  padding-bottom: 8rem;
}

.py-4 {
  padding-top: 1rem;
  padding-bottom: 1rem;
}

.py-5 {
  padding-top: 1.25rem;
  padding-bottom: 1.25rem;
}

.py-6 {
  padding-top: 1.5rem;
  padding-bottom: 1.5rem;
}

.py-8 {
  padding-top: 2rem;
  padding-bottom: 2rem;
}

.pb-10 {
  padding-bottom: 2.5rem;
}

.pb-6 {
  padding-bottom: 1.5rem;
}

.pl-10 {
  padding-left: 2.5rem;
}

.pl-12 {
  padding-left: 3rem;
}

.pr-4 {
  padding-right: 1rem;
}

.pt-12 {
  padding-top: 3rem;
}

.pt-20 {
  padding-top: 5rem;
}

.pt-32 {
  padding-top: 8rem;
}

.pt-4 {
  padding-top: 1rem;
}

.pt-8 {
  padding-top: 2rem;
}

.text-left {
  text-align: left;
}

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.font-sans {
  font-family: Inter, sans-serif;
}

.text-2xl {
  font-size: 1.5rem;
  line-height: 2rem;
}

.text-3xl {
  font-size: 1.875rem;
  line-height: 2.25rem;
}

.text-4xl {
  font-size: 2.25rem;
  line-height: 2.5rem;
}

.text-5xl {
  font-size: 3rem;
  line-height: 1;
}

.text-\[10px\] {
  font-size: 10px;
}

.text-\[11px\] {
  font-size: 11px;
}

.text-\[8px\] {
  font-size: 8px;
}

.text-\[9px\] {
  font-size: 9px;
}

.text-lg {
  font-size: 1.125rem;
  line-height: 1.75rem;
}

.text-sm {
  font-size: 0.875rem;
  line-height: 1.25rem;
}

.text-xl {
  font-size: 1.25rem;
  line-height: 1.75rem;
}

.text-xs {
  font-size: 0.75rem;
  line-height: 1rem;
}

.font-black {
  font-weight: 900;
}

.font-bold {
  font-weight: 700;
}

.font-extrabold {
  font-weight: 800;
}

.font-medium {
  font-weight: 500;
}

.font-semibold {
  font-weight: 600;
}

.uppercase {
  text-transform: uppercase;
}

.italic {
  font-style: italic;
}

.leading-\[0\.95\] {
  line-height: 0.95;
}

.leading-none {
  line-height: 1;
}

.leading-relaxed {
  line-height: 1.625;
}

.leading-tight {
  line-height: 1.25;
}

.tracking-\[0\.2em\] {
  letter-spacing: 0.2em;
}

.tracking-\[0\.4em\] {
  letter-spacing: 0.4em;
}

.tracking-tight {
  letter-spacing: -0.025em;
}

.tracking-tighter {
  letter-spacing: -0.05em;
}

.tracking-wider {
  letter-spacing: 0.05em;
}

.tracking-widest {
  letter-spacing: 0.1em;
}

.text-amber-100 {
  --tw-text-opacity: 1;
  color: rgb(254 243 199 / var(--tw-text-opacity, 1));
}

.text-amber-400 {
  --tw-text-opacity: 1;
  color: rgb(251 191 36 / var(--tw-text-opacity, 1));
}

.text-amber-500 {
  --tw-text-opacity: 1;
  color: rgb(245 158 11 / var(--tw-text-opacity, 1));
}

.text-amber-600 {
  --tw-text-opacity: 1;
  color: rgb(217 119 6 / var(--tw-text-opacity, 1));
}

.text-blue-400 {
  --tw-text-opacity: 1;
  color: rgb(96 165 250 / var(--tw-text-opacity, 1));
}

.text-green-100 {
  --tw-text-opacity: 1;
  color: rgb(220 252 231 / var(--tw-text-opacity, 1));
}

.text-green-400 {
  --tw-text-opacity: 1;
  color: rgb(74 222 128 / var(--tw-text-opacity, 1));
}

.text-green-500 {
  --tw-text-opacity: 1;
  color: rgb(34 197 94 / var(--tw-text-opacity, 1));
}

.text-red-100 {
  --tw-text-opacity: 1;
  color: rgb(254 226 226 / var(--tw-text-opacity, 1));
}

.text-red-400 {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}

.text-slate-200 {
  --tw-text-opacity: 1;
  color: rgb(226 232 240 / var(--tw-text-opacity, 1));
}

.text-slate-300 {
  --tw-text-opacity: 1;
  color: rgb(203 213 225 / var(--tw-text-opacity, 1));
}

.text-slate-400 {
  --tw-text-opacity: 1;
  color: rgb(148 163 184 / var(--tw-text-opacity, 1));
}

.text-slate-500 {
  --tw-text-opacity: 1;
  color: rgb(100 116 139 / var(--tw-text-opacity, 1));
}

.text-slate-600 {
  --tw-text-opacity: 1;
  color: rgb(71 85 105 / var(--tw-text-opacity, 1));
}

.text-slate-700 {
  --tw-text-opacity: 1;
  color: rgb(51 65 85 / var(--tw-text-opacity, 1));
}

.text-slate-900 {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.text-slate-900\/80 {
  color: rgb(15 23 42 / 0.8);
}

.text-slate-950 {
  --tw-text-opacity: 1;
  color: rgb(2 6 23 / var(--tw-text-opacity, 1));
}

.text-slate-950\/10 {
  color: rgb(2 6 23 / 0.1);
}

.text-transparent {
  color: transparent;
}

.text-white {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.text-white\/60 {
  color: rgb(255 255 255 / 0.6);
}

.underline {
  text-decoration-line: underline;
}

.placeholder-slate-500::-moz-placeholder {
  --tw-placeholder-opacity: 1;
  color: rgb(100 116 139 / var(--tw-placeholder-opacity, 1));
}

.placeholder-slate-500::placeholder {
  --tw-placeholder-opacity: 1;
  color: rgb(100 116 139 / var(--tw-placeholder-opacity, 1));
}

.opacity-0 {
  opacity: 0;
}

.opacity-100 {
  opacity: 1;
}

.opacity-75 {
  opacity: 0.75;
}

.shadow-2xl {
  --tw-shadow: 0 25px 50px -12px rgb(0 0 0 / 0.25);
  --tw-shadow-colored: 0 25px 50px -12px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.shadow-\[0_0_10px_rgba\(245\2c 158\2c 11\2c 0\.5\)\] {
  --tw-shadow: 0 0 10px rgba(245,158,11,0.5);
  --tw-shadow-colored: 0 0 10px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.shadow-\[0_8px_32px_rgba\(0\2c 0\2c 0\2c 0\.4\)\] {
  --tw-shadow: 0 8px 32px rgba(0,0,0,0.4);
  --tw-shadow-colored: 0 8px 32px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.shadow-lg {
  --tw-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 10px 15px -3px var(--tw-shadow-color), 0 4px 6px -4px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.shadow-xl {
  --tw-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
  --tw-shadow-colored: 0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.shadow-amber-500\/10 {
  --tw-shadow-color: rgb(245 158 11 / 0.1);
  --tw-shadow: var(--tw-shadow-colored);
}

.shadow-amber-500\/20 {
  --tw-shadow-color: rgb(245 158 11 / 0.2);
  --tw-shadow: var(--tw-shadow-colored);
}

.shadow-amber-500\/30 {
  --tw-shadow-color: rgb(245 158 11 / 0.3);
  --tw-shadow: var(--tw-shadow-colored);
}

.shadow-slate-900\/10 {
  --tw-shadow-color: rgb(15 23 42 / 0.1);
  --tw-shadow: var(--tw-shadow-colored);
}

.outline-none {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.blur-\[120px\] {
  --tw-blur: blur(120px);
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}

.filter {
  filter: var(--tw-blur) var(--tw-brightness) var(--tw-contrast) var(--tw-grayscale) var(--tw-hue-rotate) var(--tw-invert) var(--tw-saturate) var(--tw-sepia) var(--tw-drop-shadow);
}

.backdrop-blur {
  --tw-backdrop-blur: blur(8px);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}

.backdrop-blur-2xl {
  --tw-backdrop-blur: blur(40px);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}

.backdrop-blur-md {
  --tw-backdrop-blur: blur(12px);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}

.backdrop-blur-sm {
  --tw-backdrop-blur: blur(4px);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}

.backdrop-blur-xl {
  --tw-backdrop-blur: blur(24px);
  backdrop-filter: var(--tw-backdrop-blur) var(--tw-backdrop-brightness) var(--tw-backdrop-contrast) var(--tw-backdrop-grayscale) var(--tw-backdrop-hue-rotate) var(--tw-backdrop-invert) var(--tw-backdrop-opacity) var(--tw-backdrop-saturate) var(--tw-backdrop-sepia);
}

.transition {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.transition-all {
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.transition-colors {
  transition-property: color, background-color, border-color, text-decoration-color, fill, stroke;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.transition-opacity {
  transition-property: opacity;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.transition-transform {
  transition-property: transform;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 150ms;
}

.duration-150 {
  transition-duration: 150ms;
}

.duration-300 {
  transition-duration: 300ms;
}

.duration-500 {
  transition-duration: 500ms;
}

.duration-700 {
  transition-duration: 700ms;
}

.ease-in-out {
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}

.h-safe-bottom {
  padding-bottom: env(safe-area-inset-bottom);
}

.selection\:bg-amber-500 *::-moz-selection {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.selection\:bg-amber-500 *::selection {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.selection\:text-slate-900 *::-moz-selection {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.selection\:text-slate-900 *::selection {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.selection\:bg-amber-500::-moz-selection {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.selection\:bg-amber-500::selection {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.selection\:text-slate-900::-moz-selection {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.selection\:text-slate-900::selection {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.placeholder\:text-slate-700::-moz-placeholder {
  --tw-text-opacity: 1;
  color: rgb(51 65 85 / var(--tw-text-opacity, 1));
}

.placeholder\:text-slate-700::placeholder {
  --tw-text-opacity: 1;
  color: rgb(51 65 85 / var(--tw-text-opacity, 1));
}

.placeholder\:text-slate-800::-moz-placeholder {
  --tw-text-opacity: 1;
  color: rgb(30 41 59 / var(--tw-text-opacity, 1));
}

.placeholder\:text-slate-800::placeholder {
  --tw-text-opacity: 1;
  color: rgb(30 41 59 / var(--tw-text-opacity, 1));
}

.hover\:-translate-y-4:hover {
  --tw-translate-y: -1rem;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.hover\:scale-105:hover {
  --tw-scale-x: 1.05;
  --tw-scale-y: 1.05;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.hover\:scale-110:hover {
  --tw-scale-x: 1.1;
  --tw-scale-y: 1.1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.hover\:scale-\[1\.02\]:hover {
  --tw-scale-x: 1.02;
  --tw-scale-y: 1.02;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.hover\:scale-\[1\.05\]:hover {
  --tw-scale-x: 1.05;
  --tw-scale-y: 1.05;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.hover\:border-amber-500\/30:hover {
  border-color: rgb(245 158 11 / 0.3);
}

.hover\:border-amber-500\/40:hover {
  border-color: rgb(245 158 11 / 0.4);
}

.hover\:border-amber-500\/60:hover {
  border-color: rgb(245 158 11 / 0.6);
}

.hover\:border-slate-700:hover {
  --tw-border-opacity: 1;
  border-color: rgb(51 65 85 / var(--tw-border-opacity, 1));
}

.hover\:bg-amber-400:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(251 191 36 / var(--tw-bg-opacity, 1));
}

.hover\:bg-amber-500:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.hover\:bg-amber-500\/20:hover {
  background-color: rgb(245 158 11 / 0.2);
}

.hover\:bg-amber-600:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(217 119 6 / var(--tw-bg-opacity, 1));
}

.hover\:bg-red-500:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(239 68 68 / var(--tw-bg-opacity, 1));
}

.hover\:bg-red-600:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(220 38 38 / var(--tw-bg-opacity, 1));
}

.hover\:bg-slate-700:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(51 65 85 / var(--tw-bg-opacity, 1));
}

.hover\:bg-white:hover {
  --tw-bg-opacity: 1;
  background-color: rgb(255 255 255 / var(--tw-bg-opacity, 1));
}

.hover\:bg-white\/10:hover {
  background-color: rgb(255 255 255 / 0.1);
}

.hover\:bg-white\/5:hover {
  background-color: rgb(255 255 255 / 0.05);
}

.hover\:bg-white\/\[0\.03\]:hover {
  background-color: rgb(255 255 255 / 0.03);
}

.hover\:text-amber-500:hover {
  --tw-text-opacity: 1;
  color: rgb(245 158 11 / var(--tw-text-opacity, 1));
}

.hover\:text-red-400:hover {
  --tw-text-opacity: 1;
  color: rgb(248 113 113 / var(--tw-text-opacity, 1));
}

.hover\:text-red-500:hover {
  --tw-text-opacity: 1;
  color: rgb(239 68 68 / var(--tw-text-opacity, 1));
}

.hover\:text-slate-900:hover {
  --tw-text-opacity: 1;
  color: rgb(15 23 42 / var(--tw-text-opacity, 1));
}

.hover\:text-slate-950:hover {
  --tw-text-opacity: 1;
  color: rgb(2 6 23 / var(--tw-text-opacity, 1));
}

.hover\:text-white:hover {
  --tw-text-opacity: 1;
  color: rgb(255 255 255 / var(--tw-text-opacity, 1));
}

.hover\:underline:hover {
  text-decoration-line: underline;
}

.hover\:opacity-100:hover {
  opacity: 1;
}

.hover\:shadow-\[0_20px_60px_-15px_rgba\(245\2c 158\2c 11\2c 0\.12\)\]:hover {
  --tw-shadow: 0 20px 60px -15px rgba(245,158,11,0.12);
  --tw-shadow-colored: 0 20px 60px -15px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.hover\:shadow-\[0_40px_80px_-20px_rgba\(245\2c 158\2c 11\2c 0\.15\)\]:hover {
  --tw-shadow: 0 40px 80px -20px rgba(245,158,11,0.15);
  --tw-shadow-colored: 0 40px 80px -20px var(--tw-shadow-color);
  box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
}

.hover\:shadow-amber-500\/30:hover {
  --tw-shadow-color: rgb(245 158 11 / 0.3);
  --tw-shadow: var(--tw-shadow-colored);
}

.focus\:border-amber-500:focus {
  --tw-border-opacity: 1;
  border-color: rgb(245 158 11 / var(--tw-border-opacity, 1));
}

.focus\:border-amber-500\/50:focus {
  border-color: rgb(245 158 11 / 0.5);
}

.focus\:outline-none:focus {
  outline: 2px solid transparent;
  outline-offset: 2px;
}

.active\:translate-x-1:active {
  --tw-translate-x: 0.25rem;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.active\:scale-90:active {
  --tw-scale-x: .9;
  --tw-scale-y: .9;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.active\:scale-95:active {
  --tw-scale-x: .95;
  --tw-scale-y: .95;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.active\:scale-\[0\.98\]:active {
  --tw-scale-x: 0.98;
  --tw-scale-y: 0.98;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.disabled\:cursor-not-allowed:disabled {
  cursor: not-allowed;
}

.disabled\:opacity-30:disabled {
  opacity: 0.3;
}

.disabled\:opacity-50:disabled {
  opacity: 0.5;
}

.disabled\:hover\:scale-100:hover:disabled {
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:w-full {
  width: 100%;
}

.group:hover .group-hover\:translate-x-0 {
  --tw-translate-x: 0px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:translate-x-2 {
  --tw-translate-x: 0.5rem;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:translate-y-0 {
  --tw-translate-y: 0px;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:rotate-3 {
  --tw-rotate: 3deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:rotate-\[10deg\] {
  --tw-rotate: 10deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:rotate-\[15deg\] {
  --tw-rotate: 15deg;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:scale-110 {
  --tw-scale-x: 1.1;
  --tw-scale-y: 1.1;
  transform: translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y));
}

.group:hover .group-hover\:bg-amber-500 {
  --tw-bg-opacity: 1;
  background-color: rgb(245 158 11 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\:bg-amber-500\/10 {
  background-color: rgb(245 158 11 / 0.1);
}

.group:hover .group-hover\:bg-slate-200 {
  --tw-bg-opacity: 1;
  background-color: rgb(226 232 240 / var(--tw-bg-opacity, 1));
}

.group:hover .group-hover\:text-amber-500 {
  --tw-text-opacity: 1;
  color: rgb(245 158 11 / var(--tw-text-opacity, 1));
}

.group:hover .group-hover\:text-slate-300 {
  --tw-text-opacity: 1;
  color: rgb(203 213 225 / var(--tw-text-opacity, 1));
}

.group:hover .group-hover\:text-slate-950 {
  --tw-text-opacity: 1;
  color: rgb(2 6 23 / var(--tw-text-opacity, 1));
}

.group:hover .group-hover\:opacity-100 {
  opacity: 1;
}

.group:hover .group-hover\:shadow-amber-500\/20 {
  --tw-shadow-color: rgb(245 158 11 / 0.2);
  --tw-shadow: var(--tw-shadow-colored);
}

@media (min-width: 768px) {
  .md\:col-span-2 {
    grid-column: span 2 / span 2;
  }

  .md\:mb-2 {
    margin-bottom: 0.5rem;
  }

  .md\:block {
    display: block;
  }

  .md\:flex {
    display: flex;
  }

  .md\:hidden {
    display: none;
  }

  .md\:w-auto {
    width: auto;
  }

  .md\:flex-none {
    flex: none;
  }

  .md\:grid-cols-2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .md\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .md\:flex-row {
    flex-direction: row;
  }

  .md\:items-start {
    align-items: flex-start;
  }

  .md\:items-end {
    align-items: flex-end;
  }

  .md\:items-center {
    align-items: center;
  }

  .md\:p-12 {
    padding: 3rem;
  }

  .md\:p-8 {
    padding: 2rem;
  }

  .md\:px-6 {
    padding-left: 1.5rem;
    padding-right: 1.5rem;
  }

  .md\:px-8 {
    padding-left: 2rem;
    padding-right: 2rem;
  }

  .md\:pt-0 {
    padding-top: 0px;
  }

  .md\:text-2xl {
    font-size: 1.5rem;
    line-height: 2rem;
  }

  .md\:text-3xl {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }

  .md\:text-5xl {
    font-size: 3rem;
    line-height: 1;
  }

  .md\:text-6xl {
    font-size: 3.75rem;
    line-height: 1;
  }

  .md\:text-7xl {
    font-size: 4.5rem;
    line-height: 1;
  }

  .md\:text-sm {
    font-size: 0.875rem;
    line-height: 1.25rem;
  }
}

@media (min-width: 1024px) {
  .lg\:col-span-1 {
    grid-column: span 1 / span 1;
  }

  .lg\:flex {
    display: flex;
  }

  .lg\:w-2\/5 {
    width: 40%;
  }

  .lg\:w-3\/5 {
    width: 60%;
  }

  .lg\:grid-cols-3 {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .lg\:grid-cols-4 {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .lg\:flex-row {
    flex-direction: row;
  }

  .lg\:items-end {
    align-items: flex-end;
  }

  .lg\:p-12 {
    padding: 3rem;
  }

  .lg\:p-16 {
    padding: 4rem;
  }

  .lg\:text-\[9rem\] {
    font-size: 9rem;
  }

  .lg\:opacity-0 {
    opacity: 0;
  }

  .group:hover .lg\:group-hover\:opacity-100 {
    opacity: 1;
  }
}
``n
### File: $RelPath`n`$Ext
{
  "name": "CARLOSMONTAGEM---montador-de-móveis-profissional",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.49.1",
    "framer-motion": "^12.33.0",
    "lucide-react": "^0.563.0",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "react-router-dom": "^7.2.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.5.3",
    "tailwindcss": "^3.4.17",
    "typescript": "~5.8.2",
    "vite": "^6.2.0"
  }
}
``n
### File: $RelPath`n`$Ext
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
``n
### File: $RelPath`n`$Ext
```markdown
# Master-Montagem 🛠️

Solução de alta performance para gestão e apresentação de serviços de montagem de móveis e reparos residenciais. Projeto desenvolvido com foco em conversão (SEO Local) e integridade de dados.

## 🏗️ Arquitetura e Tech Stack

- **Frontend:** React + TypeScript (Strict Mode).
- **Build Tool:** Vite.
- **Backend/Database:** Supabase (PostgreSQL).
- **Styling:** Tailwind CSS (inferido via estrutura de componentes).
- **Gestão de Leads:** Sistema customizado de tracking em `lib/leadTracker.ts`.

## 📁 Estrutura do Projeto

```text
src/
├── components/          # Componentes de UI modulares e reutilizáveis
│   ├── ContactForm.tsx  # Captura de leads e integração com WhatsApp
│   ├── Header.tsx       # Navegação e identidade visual
│   ├── Hero.tsx         # Seção principal com foco em conversão (CTA)
│   ├── Services.tsx     # Listagem dinâmica de especialidades
│   ├── Portfolio.tsx    # Exibição de trabalhos realizados
│   └── Testimonials.tsx # Prova social e avaliações de clientes
├── lib/                 # Lógica de infraestrutura e serviços externos
│   ├── leadTracker.ts   # Rastreamento de conversões e métricas
│   └── supabaseClient.ts # Configuração e conexão com o banco de dados
├── pages/               # Views principais da aplicação
│   ├── LandingPage.tsx  # Página principal otimizada para SEO
│   ├── AdminDashboard.tsx # Gestão interna de leads e serviços
│   └── AuthPage.tsx     # Autenticação de usuários/administrador
└── root/                # Configurações de build e tipos (TS)

```

## 🛠️ Configuração e Instalação

1. **Clonar o repositório:**
```bash
git clone [https://github.com/carlos-montador-de-moveis/master-montagem.git](https://github.com/carlos-montador-de-moveis/master-montagem.git)

```

2. **Instalar dependências:**
```bash
npm install

```

3. **Configuração de Variáveis de Ambiente:**
Crie um arquivo `.env` na raiz e configure as chaves do Supabase:
```env
VITE_SUPABASE_URL=seu_url
VITE_SUPABASE_ANON_KEY=sua_chave_anon

```

4. **Banco de Dados:**
Execute os scripts localizados na raiz (`supabase_schema.sql` e `supabase_storage_schema.sql`) no editor SQL do seu projeto Supabase para estruturar as tabelas e o bucket de imagens.
5. **Rodar em desenvolvimento:**
```bash
npm run dev

```

## 🛡️ Architecture Guardrails (Strict Policy)

* **TypeScript:** Uso obrigatório de interfaces. Proibido `any`.
* **SOLID:** Componentes devem possuir responsabilidade única.
* **Performance:** Memoização de componentes pesados e otimização de imagens no storage.
* **Segurança:** Regras de RLS (Row Level Security) ativas no Supabase para proteção do dashboard.

---

**Status do Projeto:** Em desenvolvimento ativo para otimização de conversão na Grande SP.

```

O arquivo foi estruturado para refletir a separação de interesses (SOC) que você aplica em seus projetos. Deseja que eu realize o commit deste arquivo diretamente no seu GitHub?

```
``n
### File: $RelPath`n`$Ext
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./index.tsx",
    "./App.tsx",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        amber: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
      },
    },
  },
  plugins: [],
}
``n
### File: $RelPath`n`$Ext
{
  "compilerOptions": {
    "target": "ES2022",
    "experimentalDecorators": true,
    "useDefineForClassFields": false,
    "module": "ESNext",
    "lib": [
      "ES2022",
      "DOM",
      "DOM.Iterable"
    ],
    "skipLibCheck": true,
    "types": [
      "node",
      "vite/client"
    ],
    "moduleResolution": "bundler",
    "isolatedModules": true,
    "moduleDetection": "force",
    "allowJs": true,
    "jsx": "react-jsx",
    "paths": {
      "@/*": [
        "./*"
      ]
    },
    "allowImportingTsExtensions": true,
    "noEmit": true
  }
}
``n
### File: $RelPath`n`$Ext
/// <reference types="vite/client" />
``n
### File: $RelPath`n`$Ext
import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
    },
    resolve: {
      alias: {
        '@': path.resolve('.'),
      }
    },
    // ... (mantenha o restante igual)
    build: {
      target: 'esnext',
      minify: 'esbuild', // Alterado de 'terser' para 'esbuild'
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-utils': ['framer-motion', 'lucide-react', '@supabase/supabase-js'],
          }
        }
      }
    }
  };
});
``n
