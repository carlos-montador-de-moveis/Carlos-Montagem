import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, ImageIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useWizard } from '../lib/WizardContext';

interface PortfolioItem {
  id: string;
  title: string;
  image_url: string;
  category?: string | null;
  description?: string | null;
}

interface PortfolioCardProps {
  project: PortfolioItem;
  index: number;
  onClick: () => void;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ project, index, onClick }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -8 }}
      onClick={onClick}
      className="group surface-card relative cursor-pointer overflow-hidden"
    >
      {/* Loading Spinner */}
      {!isLoaded && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-slate-100">
          <div className="h-10 w-10 animate-spin rounded-full border-3 border-amber-200 border-t-amber-500" />
        </div>
      )}

      {/* Image */}
      <div className="relative overflow-hidden">
        <motion.img
          src={project.image_url}
          alt={project.title}
          onLoad={() => setIsLoaded(true)}
          className={`h-[260px] w-full object-cover transition-all duration-500 group-hover:scale-110 md:h-[300px] ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 transition-opacity group-hover:opacity-90" />
      </div>

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-amber-500 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-slate-950">
            {project.category || 'Projeto'}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.15em] text-white backdrop-blur-sm">
            <CheckCircle2 size={12} />
            Trabalho real
          </span>
        </div>
        <h3 className="text-xl font-black tracking-tight text-white md:text-2xl transition-colors group-hover:text-amber-400">
          {project.title}
        </h3>
        {project.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-300">
            {project.description}
          </p>
        )}
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <div className="rounded-full bg-amber-500 p-4 text-slate-950 shadow-lg">
          <ArrowRight size={24} />
        </div>
      </div>
    </motion.article>
  );
};

const Portfolio: React.FC = () => {
  const [projects, setProjects] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const { openWizard } = useWizard();

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const { data } = await supabase
          .from('portfolio_items')
          .select('id,title,image_url,category,description')
          .order('order_index', { ascending: true });

        if (data) {
          setProjects(data as PortfolioItem[]);
        }
      } catch (error) {
        console.error('Erro ao buscar portfólio:', error);
      } finally {
        setLoading(false);
      }
    };

    void fetchPortfolio();
  }, []);

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === 0 ? projects.length - 1 : selectedIndex - 1);
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex(selectedIndex === projects.length - 1 ? 0 : selectedIndex + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setSelectedIndex(null);
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  return (
    <section id="portfolio" className="section-padding bg-white scroll-mt-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">Portfólio</span>
          <h2 className="section-title">
            Trabalhos que ajudam a passar{' '}
            <span className="text-amber-500">mais confiança</span>.
          </h2>
          <p className="section-copy">
            O portfólio entra aqui como prova visual. Ele complementa a promessa e ajuda o cliente a sentir que o serviço é real.
          </p>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex justify-center"
        >
          <motion.button
            onClick={openWizard}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className="cta-secondary group"
          >
            Solicitar algo parecido
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>

        {/* Portfolio Grid */}
        {loading ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="h-[300px] animate-pulse rounded-3xl bg-slate-200" />
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => (
              <PortfolioCard
                key={project.id}
                project={project}
                index={index}
                onClick={() => setSelectedIndex(index)}
              />
            ))}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="surface-card mt-10 p-10 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <ImageIcon size={28} />
            </div>
            <h3 className="mt-6 text-2xl font-black tracking-tight text-slate-950">
              Portfólio em atualização
            </h3>
            <p className="mx-auto mt-3 max-w-xl leading-relaxed text-slate-600">
              Os itens visuais ainda não foram publicados aqui. O atendimento continua disponível normalmente pelo fluxo guiado ou pelo WhatsApp.
            </p>
            <motion.button
              onClick={openWizard}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="cta-primary mt-6"
            >
              Pedir orçamento agora
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && projects[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            onKeyDown={handleKeyDown}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/95 backdrop-blur-xl"
            tabIndex={0}
          >
            {/* Close Button */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setSelectedIndex(null)}
              className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={24} />
            </motion.button>

            {/* Navigation */}
            {projects.length > 1 && (
              <>
                <motion.button
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  className="absolute left-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft size={24} />
                </motion.button>
                <motion.button
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  className="absolute right-4 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronRight size={24} />
                </motion.button>
              </>
            )}

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-[90vw] overflow-hidden rounded-2xl"
            >
              <img
                src={projects[selectedIndex].image_url}
                alt={projects[selectedIndex].title}
                className="max-h-[85vh] max-w-[90vw] object-contain"
              />
              <div className="bg-slate-900 p-4">
                <h3 className="text-lg font-black text-white">{projects[selectedIndex].title}</h3>
                {projects[selectedIndex].description && (
                  <p className="mt-1 text-sm text-slate-400">{projects[selectedIndex].description}</p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
