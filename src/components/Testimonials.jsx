import { Star, Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Carlos Eduardo M.',
    vehicle: 'BMW 320i',
    quote:
      'Fiz a vitrificação cerâmica e a higienização interna na BCar. O brilho ficou mais profundo do que no dia em que retirei o carro da concessionária. Atendimento técnico de outro nível.',
  },
  {
    name: 'Fernanda S.',
    vehicle: 'Jeep Compass',
    quote:
      'A pintura tinha manchas de chuva ácida e riscos de lavagem que achei que só sairiam repintando. O polimento técnico resolveu 100% mantendo o verniz original. Recomendo sem pensar duas vezes.',
  },
  {
    name: 'Rodrigo A.',
    vehicle: 'Audi A4',
    quote:
      'Equipe muito transparente: mediram o verniz na minha frente, explicaram cada etapa e mostraram os produtos utilizados. A tranquilidade de deixar o carro em boas mãos vale cada centavo.',
  },
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="bg-[#11141A] py-16 sm:py-24 border-y border-[#262B36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4">
            AVALIAÇÕES VERIFICADAS
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight">
            Quem confia o carro à BCar recomenda
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.name}
              className="flex flex-col justify-between bg-[#161920] border border-[#262B36] rounded-xl p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1" aria-label="Avaliação 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]"
                      />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-[#262B36]" aria-hidden="true" />
                </div>

                <p className="text-sm sm:text-[15px] text-[#9CA3AF] leading-relaxed mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#262B36]">
                <p className="font-heading font-bold text-sm sm:text-base text-white">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-[#F59E0B] mt-0.5">
                  {item.vehicle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
