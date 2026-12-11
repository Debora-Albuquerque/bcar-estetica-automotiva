import { MEDIA_ASSETS } from '../constants/media';

export default function Gallery() {
  return (
    <section id="resultados" className="bg-[#0B0D10] py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4">
            PORTFÓLIO DO ESTÚDIO
          </span>
          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-4">
            Transformações Reais na BCar
          </h2>
          <p className="text-base text-[#9CA3AF] leading-relaxed">
            Registros autênticos do nosso dia a dia aplicando técnica, precisão e respeito máximo
            a cada veículo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {MEDIA_ASSETS.gallery.map((item) => (
            <figure
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-[#262B36] bg-[#161920]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full aspect-[3/4] object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/25 to-transparent opacity-90 sm:opacity-75 sm:group-hover:opacity-95 transition-opacity duration-300"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#F59E0B] mb-1">
                  {item.title}
                </span>
                <p className="font-heading font-bold text-base sm:text-lg text-white leading-snug">
                  {item.subtitle}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
