import { CheckCircle2, Gauge } from 'lucide-react';
import { MEDIA_ASSETS } from '../constants/media';

const PILLARS = [
  {
    title: 'Estúdio fechado',
    description:
      'Baia iluminada e controlada para aplicar películas e revestimentos com precisão.',
  },
  {
    title: 'Atendimento com hora marcada',
    description:
      'Dedicação exclusiva ao veículo mediante agendamento prévio.',
  },
  {
    title: 'Medição do verniz',
    description:
      'Inspeção da espessura da pintura antes de iniciar o polimento técnico.',
  },
];

export default function Differentials() {
  return (
    <section id="diferenciais" className="bg-[#11141A] py-6 lg:py-8 border-y border-[#262B36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-heading font-extrabold text-[22px] lg:text-[30px] text-white leading-tight mb-3">
              Cuidado técnico em cada etapa
            </h2>

            <p className="text-[17px] lg:text-[19px] text-[#D1D5DB] leading-relaxed mb-6 max-w-2xl">
              Processos planejados para preservar o acabamento original do veículo.
            </p>

            <div className="space-y-3.5">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-[#161920] border border-[#262B36]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-heading font-bold text-[17px] lg:text-[19px] text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-[16px] text-[#D1D5DB] leading-relaxed">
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
                className="w-full aspect-[4/3] max-h-[340px] object-cover object-center"
              />
              <div
                className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0D10]/90 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#0B0D10]/90 backdrop-blur-md border border-[#262B36]">
                <Gauge className="w-5 h-5 text-[#F59E0B] shrink-0" />
                <span className="text-[13px] font-medium text-white">
                  Iluminação técnica de estúdio
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
