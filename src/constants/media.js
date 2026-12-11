export const WHATSAPP_NUMBER = '5511912344321';
export const PHONE_DISPLAY = '(11) 91234-4321';
export const INSTAGRAM_HANDLE = '@bcarestetica';
export const INSTAGRAM_URL = 'https://instagram.com/bcarestetica';

export const STUDIO_ADDRESS =
  'Av. Prefeito Carlos Ferreira Lopes, 703 — Mogilar, Mogi das Cruzes - SP';

export const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Av.%20Prefeito%20Carlos%20Ferreira%20Lopes%2C%20703%20-%20Mogilar%2C%20Mogi%20das%20Cruzes%20-%20SP&t=&z=16&ie=UTF8&iwloc=&output=embed';

export const GOOGLE_MAPS_DIRECT_URL =
  'https://www.google.com/maps/search/?api=1&query=Av.+Prefeito+Carlos+Ferreira+Lopes,+703+-+Mogilar,+Mogi+das+Cruzes+-+SP';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Olá! Vim pelo site da BCar Estética Automotiva e gostaria de uma avaliação para meu carro.'
);

export const MEDIA_ASSETS = {
  hero: {
    src: '/fotos/estauto2.avif',
    alt: 'Carro escuro em pré-lavagem com espuma snow foam sob iluminação de estúdio na BCar Estética Automotiva',
  },
  differentials: {
    src: '/fotos/estauto4.avif',
    alt: 'Especialista da BCar realizando polimento técnico com politriz RUPES e luvas nitrílicas sob iluminação cirúrgica',
  },
  gallery: [
    {
      id: 'higienizacao-couro',
      src: '/fotos/estauto1.avif',
      alt: 'Detalhamento e higienização de volante em couro Mercedes-Benz com microfibra macia na BCar',
      title: 'Mercedes-Benz',
      subtitle: 'Higienização Interna & Hidratação de Couro',
    },
    {
      id: 'oxi-sanitizacao',
      src: '/fotos/estauto3.avif',
      alt: 'Técnico realizando oxi-sanitização e higienização profunda no interior de veículo esportivo',
      title: 'Esportivo Coupe',
      subtitle: 'Oxi-sanitização & Detalhamento de Cabine',
    },
    {
      id: 'revitalizacao-farois',
      src: '/fotos/estauto5.avif',
      alt: 'Aplicação de proteção UV e acabamento técnico em lente de farol automotivo na BCar',
      title: 'Conjunto Óptico',
      subtitle: 'Polimento Técnico & Proteção UV de Faróis',
    },
  ],
};
