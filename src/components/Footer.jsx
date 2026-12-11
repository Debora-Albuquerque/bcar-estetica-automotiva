import { MapPin, Clock, Phone, Instagram, MessageCircle, ExternalLink } from 'lucide-react';
import {
  DEFAULT_WHATSAPP_URL,
  GOOGLE_MAPS_DIRECT_URL,
  GOOGLE_MAPS_EMBED_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  STUDIO_ADDRESS,
} from '../constants/media';

export default function Footer() {
  return (
    <footer id="localizacao" className="bg-[#0B0D10] pt-16 sm:pt-20 pb-24 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start pb-12 border-b border-[#262B36]">
          <div>
            <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase bg-amber-500/10 border border-amber-500/30 text-[#F59E0B] mb-4">
              VISITE NOSSO ESTÚDIO
            </span>

            <h2 className="font-heading font-extrabold text-2xl sm:text-4xl text-white leading-tight mb-6">
              Agende sua avaliação presencial ou online
            </h2>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-white">Endereço</p>
                  <p className="text-sm sm:text-base text-[#9CA3AF]">{STUDIO_ADDRESS}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-white">Horário de Atendimento</p>
                  <p className="text-sm sm:text-base text-[#9CA3AF]">
                    Segunda a Sexta: 08h às 18h | Sábado: 08h às 13h (com hora marcada)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-white">Telefone / WhatsApp</p>
                  <a
                    href={DEFAULT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#9CA3AF] hover:text-[#F59E0B] transition-colors"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Instagram className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <p className="text-sm font-semibold text-white">Instagram</p>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm sm:text-base text-[#9CA3AF] hover:text-[#F59E0B] transition-colors"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-sm sm:text-base transition-all duration-200 shadow-accent"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span>Chamar no WhatsApp</span>
              </a>

              <a
                href={GOOGLE_MAPS_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#262B36] bg-[#161920] hover:border-[#F59E0B] hover:text-[#F59E0B] text-white font-medium text-sm sm:text-base transition-all duration-200"
              >
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span>Abrir no Google Maps</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#262B36] bg-[#161920] hover:border-[#F59E0B] hover:text-[#F59E0B] text-white font-medium text-sm sm:text-base transition-all duration-200"
              >
                <Instagram className="w-4 h-4 shrink-0" />
                <span>Abrir Instagram</span>
              </a>
            </div>
          </div>

          <div className="w-full rounded-xl overflow-hidden border border-[#262B36] bg-[#161920] min-h-[300px] sm:min-h-[360px]">
            <iframe
              title="Mapa de localização da BCar Estética Automotiva em Mogi das Cruzes"
              src={GOOGLE_MAPS_EMBED_URL}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-[300px] sm:h-[360px] border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              allowFullScreen
            />
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-lg tracking-tight text-white">
              B<span className="text-[#F59E0B]">CAR</span>
            </span>
            <span className="text-xs text-[#6B7280] uppercase tracking-widest">
              Estética Automotiva
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#6B7280]">
            &copy; 2026 BCar Estética Automotiva. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
