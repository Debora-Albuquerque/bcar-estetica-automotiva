import { CheckCircle2, Gauge } from 'lucide-react';
import { MEDIA_ASSETS } from '../constants/media';

const PILLARS = [
  {
    title: 'Estúdio Climatizado e Iluminado',
    description:
      'Baia fechada com iluminação técnica multi-espectro para revelar e corrigir até as micro-imperfeições invisíveis à luz comum.',
  },
  {
    title: 'Atendimento Exclusivo com Hora Marcada',
    description:
      'Dedicação integral ao seu veículo, sem filas, sem pressa e com pré-avaliação presencial ou por fotos via WhatsApp.',
  },
  {
    title: 'Inspeção Técnica Transparente',
    description:
      'Medição digital da espessura do verniz antes de qualquer polimento, garantindo segurança total para a pintura original.',
  },
  {
    title: 'Facilidade no Pagamento e Garantia',
    description:
      'Garantia formal nos serviços de proteção e parcelamento facilitado em até 10x sem juros no cartão de crédito.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="bg-[#11141A] py-16 sm:py-24 border-y border-[#262B36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4">
              PADRÃO BCAR DE QUALIDADE
            </span>

            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-4">
              Cuidado artesanal onde cada milímetro importa
            </h2>

            <p className="text-base text-[#9CA3AF] leading-relaxed mb-8 max-w-2xl">
              Diferente de lava-rápidos convencionais, trabalhamos em estúdio fechado para
              entregar previsibilidade, segurança técnica e acabamento impecável.
            </p>

            <div className="space-y-5">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[#161920] border border-[#262B36]"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-heading font-bold text-base sm:text-lg text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#9CA3AF] leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm lg:max-w-md rounded-2xl overflow-hidden border border-[#262B36] bg-[#161920]">
              <img
                src={MEDIA_ASSETS.differentials.src}
                alt={MEDIA_ASSETS.differentials.alt}
                loading="lazy"
                className="w-full aspect-[4/3] max-h-[360px] object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D10]/90 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B0D10]/90 backdrop-blur-md border border-[#262B36]">
                <Gauge className="w-5 h-5 text-[#F59E0B] shrink-0" />
                <span className="text-xs sm:text-sm font-medium text-white">
                  Equipamentos RUPES &amp; Iluminação Técnica
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
