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
