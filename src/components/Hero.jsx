import { MessageCircle, ArrowDown } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL, MEDIA_ASSETS } from '../constants/media';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-fit pt-20 pb-10 md:min-h-[88vh] md:pt-28 md:pb-20 md:flex md:items-center overflow-hidden bg-[#0B0D10]"
    >
      {/* Mobile: imagem nítida acima do texto com gradiente suave apenas na base */}
      <div className="relative w-full aspect-video md:hidden overflow-hidden">
        <img
          src={MEDIA_ASSETS.hero.src}
          alt={MEDIA_ASSETS.hero.alt}
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/40 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Desktop: imagem em tela cheia com overlay apenas no lado esquerdo */}
      <img
        src={MEDIA_ASSETS.hero.src}
        alt={MEDIA_ASSETS.hero.alt}
        className="hidden md:block absolute inset-0 w-full h-full object-cover object-center"
      />
      <div
        className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#0B0D10] via-[#0B0D10]/75 to-transparent"
        aria-hidden="true"
      />
      <div
        className="hidden md:block absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D10] to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-0">
        <div className="max-w-2xl">
          <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4 md:mb-5">
            ESTÚDIO DE DETALHAMENTO AUTOMOTIVO PREMIUM
          </span>

          <h1 className="font-heading font-extrabold text-[2rem] sm:text-5xl lg:text-[3.5rem] leading-[1.12] tracking-tight text-white mb-4 md:mb-5">
            Seu carro com brilho de zero km e{' '}
            <span className="text-[#F59E0B]">proteção máxima.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed mb-6 md:mb-8 max-w-xl">
            Especialistas em vitrificação cerâmica, película PPF e polimento técnico em ambiente
            controlado. Preservamos o verniz original e o valor do seu veículo.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4">
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-base transition-all duration-200 shadow-accent hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5 shrink-0" />
              <span>Agendar Avaliação Gratuita</span>
            </a>

            <a
              href="#servicos"
              className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#262B36] bg-[#161920]/70 hover:border-[#F59E0B] hover:text-[#F59E0B] text-white font-medium text-base transition-all duration-200"
            >
              <span>Conhecer Serviços</span>
              <ArrowDown className="w-4 h-4 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
