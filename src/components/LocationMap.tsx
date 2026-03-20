import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Map as MapIcon, MapPin, Navigation } from 'lucide-react';

const LocationMap: React.FC = () => {
  const address = 'R. Bento Leite da Silva, 205 - Guarapiranga, São Paulo - SP, 04911-000';
  const encodedAddress = encodeURIComponent(address);

  const publicEmbedUrl =
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.51268371307!2d-46.72620782466657!3d-23.657597178733235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5119743c3937%3A0x673d328409109724!2sR.%20Bento%20Leite%20da%20Silva%2C%20205%20-%20Guarapiranga%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004911-000!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr';

  const handleOpenMaps = () => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
  };

  return (
    <section id="location" className="section-padding bg-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker">
            <MapIcon size={14} />
            Localização
          </span>
          <h2 className="section-title">
            Base em <span className="text-amber-500">São Paulo</span> para atender com mais agilidade.
          </h2>
        </motion.div>

        {/* Map Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="surface-card mt-10 overflow-hidden p-0"
        >
          <div className="grid lg:grid-cols-[1.12fr,0.88fr]">
            {/* Map */}
            <div className="min-h-[320px] lg:min-h-[480px]">
              <iframe
                title="Localização CarlosMontagem"
                src={publicEmbedUrl}
                className="h-full w-full grayscale-[15%] contrast-[1.05]"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Info */}
            <div className="bg-slate-950 p-6 md:p-8">
              <div className="grid gap-4">
                {/* Address Card */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shadow-lg">
                      <MapPin size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        Endereço base
                      </p>
                      <p className="mt-2 text-sm font-bold leading-relaxed text-white">
                        R. Bento Leite da Silva, 205
                        <br />
                        Guarapiranga, São Paulo - SP
                        <br />
                        CEP 04911-000
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* Service Area Card */}
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="rounded-xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-amber-400">
                      <Navigation size={22} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
                        Área de atendimento
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        São Paulo, Grande SP e regiões próximas, conforme viabilidade do atendimento.
                      </p>
                    </div>
                  </div>
                </motion.div>

                {/* CTA */}
                <motion.button
                  onClick={handleOpenMaps}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="cta-primary w-full"
                >
                  <ExternalLink size={18} />
                  Abrir no Google Maps
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LocationMap;
