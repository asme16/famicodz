import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from './LanguageContext';

const LocationSection: React.FC = () => {
  const { lang } = useLanguage();

  // Lien vers Google Maps complet
  const mapLink = "https://maps.app.goo.gl/r7YJ4mQsx3TsHi2c8";

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-red-600 mb-4">
            {lang === 'FR' ? 'Usine FAMICO' : 'FAMICO Factory'}
          </h2>
          <p className="text-gray-600 text-lg">
            {lang === 'FR' 
              ? 'Zone Industrielle Douira – Alger' 
              : 'Douira Industrial Zone – Algiers'}
          </p>
        </motion.div>

        {/* GOOGLE MAP CLICKABLE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full h-[450px] rounded-xl overflow-hidden shadow-xl cursor-pointer"
        >
          <a href={mapLink} target="_blank" rel="noopener noreferrer">
            <iframe
              title={lang === 'FR' ? 'Localisation Usine FAMICO' : 'FAMICO Factory Location'}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12702.528963635283!2d2.9779!3d36.6911!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fae78d9f1c50f%3A0x0!2zMzZwNDEnNTMuMCJOIDLCsDU4JzQ2LjAiRQ!5e0!3m2!1sfr!2sdz!4v1700000000000!5m2!1sfr!2sdz"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default LocationSection;
