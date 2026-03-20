import React from 'react';
import { motion } from 'framer-motion';
import { Code, Hammer, Lock, Mail, MapPin, Phone, Wrench } from 'lucide-react';
import { WHATSAPP_LINK } from '../lib/contact';

interface FooterProps {
  onOpenBundler?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenBundler }) => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Como funciona', href: '#how-it-works' },
    { name: 'Serviços', href: '#services' },
    { name: 'Portfólio', href: '#portfolio' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contato', href: '#contact' },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-950 pb-28 pt-16 text-slate-300 md:pb-12 md:pt-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Main Grid */}
        <div className="grid gap-10 border-b border-white/10 pb-10 lg:grid-cols-[1.1fr,0.8fr,0.8fr,0.85fr]">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.1 }}
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg shadow-amber-500/20"
              >
                <Hammer size={26} />
              </motion.div>
              <div>
                <div className="text-2xl font-black tracking-tight text-white">
                  Carlos<span className="text-amber-400 italic">Montagem</span>
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
                  Micro-ondas e montagem
                </div>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-400 md:text-base">
              Página organizada para gerar clareza no primeiro contato, reforçar confiança visual e facilitar a ida para o WhatsApp.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="mb-5 text-sm font-black uppercase tracking-[0.15em] text-white">
              Navegação
            </h4>
            <ul className="space-y-3 text-sm font-medium text-slate-400 md:text-base">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="transition-colors hover:text-amber-400"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="mb-5 text-sm font-black uppercase tracking-[0.15em] text-white">
              Contato
            </h4>
            <div className="space-y-4 text-sm text-slate-400 md:text-base">
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition-colors hover:text-amber-400"
              >
                <Phone size={18} className="mt-0.5 text-amber-500" />
                <span>(11) 95455-8195</span>
              </a>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 text-amber-500" />
                <span>contato@carlosmontagem.com.br</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-amber-500" />
                <span>São Paulo e Grande SP</span>
              </div>
            </div>
          </motion.div>

          {/* Admin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h4 className="mb-5 text-sm font-black uppercase tracking-[0.15em] text-white">
              Administração
            </h4>
            <div className="space-y-3">
              <motion.a
                href="/admin"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-[11px] font-black uppercase tracking-[0.12em] text-white transition-all hover:border-amber-500/50 hover:text-amber-400"
              >
                <Lock size={16} />
                Acessar admin
              </motion.a>
              {onOpenBundler && (
                <motion.button
                  onClick={onOpenBundler}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-3 rounded-xl border border-white/10 px-5 py-4 text-[11px] font-black uppercase tracking-[0.12em] text-slate-400 transition-all hover:text-white hover:border-white/20"
                >
                  <Code size={16} />
                  Project Context
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col gap-3 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} CarlosMontagem. Todos os direitos reservados.</p>
          <div className="inline-flex items-center gap-2">
            <Wrench size={16} className="text-amber-500" />
            <span>Landing focada em clareza, confiança e conversão.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
