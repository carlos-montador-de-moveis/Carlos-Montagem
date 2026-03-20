import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hammer, MapPin, Menu, MessageCircle, PhoneCall, X, Lock } from 'lucide-react';
import { useWizard } from '../lib/WizardContext';
import { WHATSAPP_LINK } from '../lib/contact';

const navLinks = [
  { name: 'Como funciona', href: '#how-it-works' },
  { name: 'Serviços', href: '#services' },
  { name: 'Portfólio', href: '#portfolio' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contato', href: '#contact' },
];

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const { openWizard } = useWizard();

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = totalHeight > 0 ? (currentScrollY / totalHeight) * 100 : 0;

    setScrollProgress(progress);
    setIsScrolled(currentScrollY > 20);

    // Hide/show header based on scroll direction
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const closeMenu = () => setIsMenuOpen(false);

  const scrollToSection = (href: string) => {
    closeMenu();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: isVisible ? 0 : -100 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        {/* Progress Bar */}
        <div className="absolute left-0 top-0 h-[2px] w-full bg-transparent">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400"
            style={{ width: `${scrollProgress}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 pt-3 md:px-6 md:pt-4">
          <motion.div
            initial={false}
            animate={{
              backgroundColor: isScrolled ? 'rgba(2, 6, 23, 0.9)' : 'rgba(2, 6, 23, 0.6)',
              borderColor: isScrolled ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.05)',
              boxShadow: isScrolled
                ? '0 20px 60px -15px rgba(0, 0, 0, 0.5)'
                : '0 4px 20px -5px rgba(0, 0, 0, 0.2)',
            }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border backdrop-blur-xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-5">
              {/* Logo */}
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#home');
                }}
                className="flex min-w-0 items-center gap-3 group"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 3 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20 md:h-11 md:w-11"
                >
                  <Hammer size={20} className="transition-transform group-hover:rotate-12" />
                </motion.div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-black tracking-tight text-white md:text-base">
                    Carlos<span className="text-amber-400 italic">Montagem</span>
                  </div>
                  <div className="hidden items-center gap-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400 sm:flex">
                    <MapPin size={10} className="text-amber-500" />
                    São Paulo e Grande SP
                  </div>
                </div>
              </a>

              {/* Desktop Navigation */}
              <nav className="hidden items-center gap-6 xl:flex">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative text-[11px] font-black uppercase tracking-[0.15em] text-slate-300 transition-colors hover:text-white group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-amber-500 transition-all duration-300 group-hover:w-full" />
                  </motion.a>
                ))}
              </nav>

              {/* Desktop Actions */}
              <div className="hidden items-center gap-2 lg:flex">
                <motion.a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.12em] text-slate-200 transition-all hover:bg-white/10 hover:border-white/20"
                >
                  <PhoneCall size={14} />
                  WhatsApp
                </motion.a>
                <motion.button
                  onClick={openWizard}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-4 py-2.5 text-[11px] font-black uppercase tracking-[0.12em] text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:shadow-amber-500/40"
                >
                  <MessageCircle size={14} fill="currentColor" />
                  Orçamento
                </motion.button>
                <motion.a
                  href="/admin"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2.5 text-[10px] font-black uppercase tracking-[0.12em] text-slate-400 transition-all hover:text-white hover:border-white/20"
                >
                  <Lock size={12} />
                </motion.a>
              </div>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMenuOpen(true)}
                whileTap={{ scale: 0.95 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
                aria-label="Abrir menu"
              >
                <Menu size={20} />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-slate-950/98 backdrop-blur-2xl lg:hidden"
          >
            <div className="mx-auto flex h-full max-w-7xl flex-col px-4 py-5 md:px-6">
              {/* Menu Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <div>
                  <div className="text-lg font-black tracking-tight text-white">
                    Carlos<span className="text-amber-400 italic">Montagem</span>
                  </div>
                  <div className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-slate-400">
                    São Paulo e Grande SP
                  </div>
                </div>
                <motion.button
                  onClick={closeMenu}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white"
                  aria-label="Fechar menu"
                >
                  <X size={20} />
                </motion.button>
              </motion.div>

              {/* Menu Navigation */}
              <nav className="mt-8 flex flex-col gap-2">
                {[{ name: 'Início', href: '#home' }, ...navLinks].map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition-all hover:bg-white/10 hover:border-amber-500/50"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </nav>

              {/* Menu Actions */}
              <div className="mt-auto space-y-3">
                <motion.a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-black uppercase tracking-[0.12em] text-white"
                >
                  <PhoneCall size={18} />
                  WhatsApp direto
                </motion.a>
                <motion.button
                  onClick={() => {
                    closeMenu();
                    openWizard();
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 px-5 py-4 text-sm font-black uppercase tracking-[0.12em] text-slate-950 shadow-lg shadow-amber-500/25"
                >
                  <MessageCircle size={18} fill="currentColor" />
                  Orçamento guiado
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
