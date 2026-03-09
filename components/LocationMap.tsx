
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
