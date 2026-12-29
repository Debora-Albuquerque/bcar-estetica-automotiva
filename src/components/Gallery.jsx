import { MEDIA_ASSETS } from '../constants/media';

export default function Gallery() {
  return (
    <section id="exemplos" className="bg-[#0B0D10] py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-6 lg:mb-8">
          <h2 className="font-heading font-extrabold text-[22px] lg:text-[30px] text-white leading-tight mb-2">
            Exemplos de serviços
          </h2>
          <p className="text-[17px] lg:text-[19px] text-[#D1D5DB] leading-relaxed">
            Registros ilustrativos de procedimentos realizados em estúdio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {MEDIA_ASSETS.gallery.map((item) => (
            <figure
              key={item.id}
              className="group relative rounded-2xl overflow-hidden border border-[#262B36] bg-[#161920]"
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full aspect-[4/3] md:aspect-[3/4] object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-[#0B0D10]/30 to-transparent opacity-90 sm:opacity-80 transition-opacity duration-300"
                aria-hidden="true"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="block text-[13px] font-semibold uppercase tracking-wider text-[#F59E0B] mb-1">
                  {item.title}
                </span>
                <p className="font-heading font-bold text-[17px] lg:text-[19px] text-white leading-snug">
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
