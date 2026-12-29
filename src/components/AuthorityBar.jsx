import { ShieldCheck, CalendarCheck, Sparkles } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: 'Estúdio fechado',
    description: 'Ambiente controlado para aplicação de películas e revestimentos.',
  },
  {
    icon: CalendarCheck,
    title: 'Hora marcada',
    description: 'Atendimento individualizado com agendamento prévio.',
  },
  {
    icon: Sparkles,
    title: 'Inspeção técnica',
    description: 'Avaliação da pintura antes de iniciar cada procedimento.',
  },
];

export default function AuthorityBar() {
  return (
    <section
      aria-label="Destaques do estúdio"
      className="bg-[#11141A] border-y border-[#262B36] py-6 lg:py-8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#262B36]">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${
                  idx > 0 ? 'pt-6 md:pt-0 md:pl-8' : ''
                }`}
              >
                <div className="w-11 h-11 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-heading font-bold text-[17px] lg:text-[19px] text-white">
                    {item.title}
                  </p>
                  <p className="text-[16px] text-[#D1D5DB] leading-relaxed mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
