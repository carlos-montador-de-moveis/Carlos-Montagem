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
