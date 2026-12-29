import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DEMO_CONTACT_URL } from '../constants/media';

export default function WhatsAppFloat() {
  const [hiddenInFooter, setHiddenInFooter] = useState(false);

  useEffect(() => {
    const contactSection = document.getElementById('localizacao');
    if (!contactSection || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHiddenInFooter(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(contactSection);
    return () => observer.disconnect();
  }, []);

  if (hiddenInFooter) {
    return null;
  }

  return (
    <a
      href={DEMO_CONTACT_URL}
      aria-label="Ir para contato de demonstração"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 min-w-[44px] min-h-[44px] rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B0D10] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-105"
    >
      <MessageCircle className="w-6 h-6 fill-current" />
    </a>
  );
}
