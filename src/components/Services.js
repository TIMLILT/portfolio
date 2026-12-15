import React from 'react';
import { motion } from 'framer-motion';
import { Globe, LayoutDashboard, Mail, Wrench, MessageCircle } from 'lucide-react';
import SectionHeader from './common/SectionHeader';
import TiltCard from './common/TiltCard';
import { useLanguage } from '../context/LanguageContext';
import { whatsappLink } from '../utils/whatsapp';

// Les textes des services et des étapes sont dans i18n/translations.js
const icons = { globe: Globe, app: LayoutDashboard, mail: Mail, wrench: Wrench };

const Services = () => {
  const { t } = useLanguage();
  const { services } = t;

  return (
    <div className="section bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800">
      <div className="container-page">
        <SectionHeader
          eyebrow={services.eyebrow}
          title={services.title}
          description={services.description}
        />

        {/* Offres */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.items.map((service, index) => {
            const Icon = icons[service.icon] || Globe;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
                className="h-full"
              >
                <TiltCard max={7} className="card p-6 h-full">
                  <div className="p-2.5 w-fit rounded-lg bg-brand-50 dark:bg-brand-500/10">
                    <Icon size={22} className="text-brand-600 dark:text-brand-400" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {service.text}
                  </p>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Méthode de travail */}
        <h3 className="mt-20 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {services.processTitle}
        </h3>
        <ol className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
              className="relative border-t-2 border-slate-200 dark:border-slate-800 pt-5"
            >
              <span className="absolute -top-[2px] left-0 h-[2px] w-10 bg-brand-600 dark:bg-brand-400" />
              <p className="font-display text-sm font-bold text-brand-600 dark:text-brand-400">
                {String(index + 1).padStart(2, '0')}
              </p>
              <p className="mt-1 font-semibold text-slate-900 dark:text-white">{step.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{step.text}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-12">
          <a
            href={whatsappLink(t.home.startProjectMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle size={16} />
            {services.cta}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;
