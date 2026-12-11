import {
  Shield,
  Sparkles,
  Layers,
  Droplets,
  Armchair,
  Cog,
  Sun,
  Wind,
  ArrowRight,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../constants/media';

const SERVICES = [
  {
    icon: Shield,
    title: 'Vitrificação de Pintura (Ceramic Coating)',
    description:
      'Escudo cerâmico de alta dureza contra raios UV, seiva de árvores, fezes de aves e micro-riscos, entregando brilho profundo e hidrorepelência extrema que facilita cada lavagem.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Vitrificação de Pintura na BCar.',
  },
  {
    icon: Sparkles,
    title: 'Polimento Técnico em Múltiplos Estágios',
    description:
      'Correção precisa do verniz com foco na preservação da camada original. Remove marcas de lavagem malfeita, teias de aranha e hologramas, devolvendo reflexo de espelho à lataria.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Polimento Técnico na BCar.',
  },
  {
    icon: Layers,
    title: 'PPF (Paint Protection Film)',
    description:
      'Película transparente em TPU com tecnologia autorregenerativa ativada pelo calor. Blinda para-choques, capô, retrovisores e faróis contra pedriscos de estrada, batidas de porta e arranhões.',
    whatsappText:
      'Olá! Gostaria de um orçamento para aplicação de PPF na BCar.',
  },
  {
    icon: Droplets,
    title: 'Lavagem & Higienização Externa Detalhada',
    description:
      'Pré-lavagem com espuma ativa snow foam pH neutro, descontaminação ferrosa e de seiva, limpeza minuciosa de emblemas, frisos, caixas de roda e proteção de plásticos externos sem riscos na pintura.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Lavagem e Higienização Externa Detalhada na BCar.',
  },
  {
    icon: Armchair,
    title: 'Higienização Interna Completa',
    description:
      'Limpeza profunda com extratora profissional e vaporização de bancos em couro ou tecido, teto, carpetes, cintos de segurança e painéis, finalizada com hidratação fosca de toque seco.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Higienização Interna Completa na BCar.',
  },
  {
    icon: Cog,
    title: 'Detalhamento de Motor & Rodas',
    description:
      'Limpeza técnica segura do cofre do motor a seco e vapor sem encharcar conectores eletrônicos, associada à descontaminação de pinças, cubos e rodas com proteção anticorrosiva.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Detalhamento de Motor e Rodas na BCar.',
  },
  {
    icon: Sun,
    title: 'Revitalização e Proteção de Faróis',
    description:
      'Lixamento técnico escalonado, polimento óptico e aplicação de selante UV para eliminar o amarelado e a opacidade das lentes, restaurando a estética frontal e a segurança na condução noturna.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Revitalização de Faróis na BCar.',
  },
  {
    icon: Wind,
    title: 'Oxi-sanitização e Ar-Condicionado',
    description:
      'Descontaminação completa da cabine e dos dutos de ventilação com gerador de ozônio, eliminando fungos, ácaros, bactérias e odores persistentes de cigarro, mofo ou transporte de pets.',
    whatsappText:
      'Olá! Gostaria de um orçamento para Oxi-sanitização na BCar.',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="bg-[#0B0D10] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4">
            NOSSAS ESPECIALIDADES
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-4">
            Soluções Completas para o Seu Veículo
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Da higienização detalhada interna e externa até proteções cerâmicas e PPF:
            protocolos sob medida para valorizar cada centímetro do seu carro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.title}
                className="group flex flex-col justify-between bg-[#161920] hover:bg-[#1C2029] border border-[#262B36] hover:border-amber-500/40 rounded-xl p-6 transition-all duration-300 hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6 text-[#F59E0B]" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl(service.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center gap-2 text-sm font-semibold text-[#F59E0B] hover:text-[#D97706] transition-colors pt-2 border-t border-[#262B36]"
                >
                  <span>Solicitar orçamento</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
