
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
