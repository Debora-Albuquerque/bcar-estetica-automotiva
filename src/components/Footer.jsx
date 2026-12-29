import { MapPin, Clock, Phone, Instagram } from 'lucide-react';
import {
  DEMO_INSTAGRAM_LABEL,
  DEMO_PHONE_LABEL,
  STUDIO_ADDRESS,
} from '../constants/media';

export default function Footer() {
  return (
    <footer
      id="localizacao"
      className="bg-[#11141A] border-t border-[#262B36] pt-6 pb-8 lg:pt-8 lg:pb-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-6 lg:pb-8 border-b border-[#262B36]">
          <h2 className="font-heading font-extrabold text-[22px] lg:text-[30px] text-white leading-tight mb-5">
            Contato e localização
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
              <div>
                <p className="text-[16px] font-semibold text-white">Endereço</p>
                <p className="text-[16px] text-[#D1D5DB]">{STUDIO_ADDRESS}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
              <div>
                <p className="text-[16px] font-semibold text-white">Horário</p>
                <p className="text-[16px] text-[#D1D5DB]">
                  Segunda a Sexta: 08h às 18h | Sábado: 08h às 13h
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
              <div>
                <p className="text-[16px] font-semibold text-white">WhatsApp</p>
                <p className="text-[16px] text-[#D1D5DB]">{DEMO_PHONE_LABEL}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Instagram className="w-5 h-5 text-[#F59E0B] shrink-0 mt-1" />
              <div>
                <p className="text-[16px] font-semibold text-white">Instagram</p>
                <p className="text-[16px] text-[#D1D5DB]">{DEMO_INSTAGRAM_LABEL}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-lg tracking-tight text-white">
              B<span className="text-[#F59E0B]">CAR</span>
            </span>
            <span className="text-[13px] text-[#B0B7C3] uppercase tracking-widest">
              Estética Automotiva
            </span>
          </div>
          <p className="text-[13px] text-[#B0B7C3]">
            Site demonstrativo. Empresa e dados fictícios.
          </p>
        </div>
      </div>
    </footer>
  );
}
