import { MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../constants/media';

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex items-center">
      <a
        href={DEFAULT_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center md:gap-2.5 min-h-[48px] md:pl-4 md:pr-2 md:py-2 rounded-full md:bg-[#161920]/95 md:backdrop-blur-md md:border md:border-[#262B36] md:hover:border-[#25D366]/60 md:shadow-xl transition-all duration-200 hover:-translate-y-0.5"
        aria-label="Clique aqui para solicitar um orçamento pelo WhatsApp"
      >
        <span className="hidden md:block text-sm font-medium text-white leading-tight">
          Clique aqui para solicitar um orçamento
        </span>

        <span className="relative w-14 h-14 md:w-11 md:h-11 rounded-full bg-[#25D366] group-hover:bg-[#1EBE5D] text-white flex items-center justify-center shrink-0 shadow-lg md:shadow-none transition-colors">
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping"
            aria-hidden="true"
          />
          <MessageCircle className="relative w-7 h-7 md:w-5 md:h-5 fill-current" />
        </span>
      </a>
    </div>
  );
}
