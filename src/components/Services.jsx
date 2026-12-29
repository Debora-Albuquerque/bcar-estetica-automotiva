import { useState } from 'react';
import {
  Shield,
  Sparkles,
  Layers,
  Droplets,
  Armchair,
  Cog,
  Sun,
  Wind,
  ChevronDown,
  MessageCircle,
} from 'lucide-react';
import { DEMO_CONTACT_URL } from '../constants/media';

const SERVICES = [
  {
    icon: Shield,
    title: 'Vitrificação de Pintura',
    description: 'Camada cerâmica que protege o verniz e facilita a limpeza diária.',
  },
  {
    icon: Sparkles,
    title: 'Polimento Técnico',
    description: 'Correção do verniz para remover micro-riscos, marcas de lavagem e hologramas.',
  },
  {
    icon: Layers,
    title: 'PPF (Paint Protection Film)',
    description: 'Película transparente que protege para-choques, capô e faróis contra pedriscos.',
  },
  {
    icon: Droplets,
    title: 'Higienização Externa',
    description: 'Pré-lavagem com espuma, descontaminação da pintura e limpeza detalhada das rodas.',
  },
  {
    icon: Armchair,
    title: 'Higienização Interna',
    description: 'Limpeza profunda de bancos, teto, carpetes e painel com acabamento fosco.',
  },
  {
    icon: Cog,
    title: 'Motor e Rodas',
    description: 'Limpeza técnica do cofre do motor e descontaminação de pinças e rodas.',
  },
  {
    icon: Sun,
    title: 'Revitalização de Faróis',
    description: 'Polimento óptico e proteção UV para reduzir o amarelado das lentes.',
  },
  {
    icon: Wind,
    title: 'Oxi-sanitização',
    description: 'Ajuda a reduzir odores na cabine e no ar-condicionado.',
  },
];

export default function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="servicos" className="bg-[#0B0D10] py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-8">
          <h2 className="font-heading font-extrabold text-[22px] lg:text-[30px] text-white leading-tight mb-2">
            Soluções para o seu veículo
          </h2>
          <p className="text-[17px] lg:text-[19px] text-[#D1D5DB] leading-relaxed">
            Procedimentos de proteção, correção de pintura e higienização interna e externa.
          </p>
        </div>

        {/* Celular: lista em acordeão */}
        <div className="md:hidden space-y-2.5">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isOpen = openIndex === index;
            return (
              <div
                key={service.title}
                className="bg-[#161920] border border-[#262B36] rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] px-4 py-3 flex items-center justify-between gap-3 text-left"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-[#F59E0B] shrink-0" />
                    <span className="font-heading font-bold text-[16px] text-white">
                      {service.title}
                    </span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#D1D5DB] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#F59E0B]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 pt-1 border-t border-[#262B36]/80">
                    <p className="text-[16px] text-[#D1D5DB] leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <a
                      href={DEMO_CONTACT_URL}
                      className="min-h-[44px] inline-flex items-center gap-2 text-[16px] font-semibold text-[#F59E0B] hover:text-[#D97706]"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Solicitar orçamento</span>
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop / Tablet: grade compacta */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="bg-[#161920] border border-[#262B36] hover:border-amber-500/40 rounded-xl p-5 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center mb-3.5">
                  <Icon className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <h3 className="font-heading font-bold text-[17px] lg:text-[19px] text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-[16px] text-[#D1D5DB] leading-relaxed">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-6 lg:mt-8 flex justify-center">
          <a
            href={DEMO_CONTACT_URL}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-[16px] transition-all duration-200 shadow-accent"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Solicitar orçamento</span>
          </a>
        </div>
      </div>
    </section>
  );
}
