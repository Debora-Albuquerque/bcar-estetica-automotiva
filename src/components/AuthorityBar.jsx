import { Award, ShieldCheck, CarFront } from 'lucide-react';

const METRICS = [
  {
    icon: CarFront,
    value: '+850 Veículos',
    description: 'Detalhados e protegidos com padrão de estúdio',
  },
  {
    icon: Award,
    value: 'Produtos Certificados',
    description: 'Linhas importadas Vonixx, Koch-Chemie, Menzerna e RUPES',
  },
  {
    icon: ShieldCheck,
    value: 'Garantia por Escrito',
    description: 'Proteção cerâmica e PPF com certificado oficial',
  },
];

export default function AuthorityBar() {
  return (
    <section
      aria-label="Indicadores de autoridade"
      className="bg-[#11141A] border-y border-[#262B36]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#262B36]">
          {METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.value}
                className={`flex items-start gap-4 ${
                  idx > 0 ? 'pt-6 md:pt-0 md:pl-8' : ''
                }`}
              >
                <div className="w-12 h-12 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6 text-[#F59E0B]" />
                </div>
                <div>
                  <p className="font-heading font-extrabold text-lg sm:text-xl text-white">
                    {item.value}
                  </p>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed mt-0.5">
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
