import { MessageCircle, ArrowDown } from 'lucide-react';
import { DEMO_CONTACT_URL, MEDIA_ASSETS } from '../constants/media';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-16 pb-6 lg:pt-24 lg:pb-8 overflow-hidden bg-[#0B0D10]"
    >
      {/* Mobile: foto nítida acima do texto */}
      <div className="relative w-full aspect-video md:hidden overflow-hidden">
        <img
          src={MEDIA_ASSETS.hero.src}
          alt={MEDIA_ASSETS.hero.alt}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Desktop: fundo com overlay apenas à esquerda */}
      <img
        src={MEDIA_ASSETS.hero.src}
        alt={MEDIA_ASSETS.hero.alt}
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D10] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-2 md:py-16 lg:py-20">
        <div className="max-w-xl">
          <h1 className="font-heading font-extrabold text-[30px] lg:text-[44px] leading-[1.15] tracking-tight text-white mb-3 lg:mb-4">
            Seu carro com brilho de zero km e{' '}
            <span className="text-[#F59E0B]">proteção máxima.</span>
          </h1>

          <p className="text-[17px] lg:text-[19px] text-[#D1D5DB] leading-relaxed mb-6">
            Vitrificação, PPF e polimento em estúdio fechado.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href={DEMO_CONTACT_URL}
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-[16px] transition-all duration-200 shadow-accent"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Solicitar orçamento</span>
            </a>

            <a
              href="#servicos"
              className="min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#262B36] bg-[#161920]/80 hover:border-[#F59E0B] hover:text-[#F59E0B] text-white font-medium text-[16px] transition-all duration-200"
            >
              <span>Ver serviços</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
