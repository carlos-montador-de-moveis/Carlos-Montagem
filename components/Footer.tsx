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