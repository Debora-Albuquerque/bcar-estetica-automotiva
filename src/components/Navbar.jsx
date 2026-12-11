import { useState } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { DEFAULT_WHATSAPP_URL } from '../constants/media';

const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Diferenciais', href: '#diferenciais' },
  { label: 'Resultados', href: '#resultados' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Localização', href: '#localizacao' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0D10]/90 backdrop-blur-md border-b border-[#262B36]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <a
          href="#inicio"
          onClick={handleLinkClick}
          className="flex flex-col py-1 leading-tight focus:outline-none"
          aria-label="BCar Estética Automotiva - Início"
        >
          <span className="font-heading font-black text-xl sm:text-2xl leading-tight tracking-tight text-white">
            B<span className="text-[#F59E0B]">CAR</span>
          </span>
          <span className="text-[10px] sm:text-[11px] font-medium leading-tight tracking-[0.2em] text-[#9CA3AF] uppercase mt-0.5">
            Estética Automotiva
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#9CA3AF] hover:text-white transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-sm transition-all duration-200 shadow-accent hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Orçamento Rápido</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-12 h-12 rounded-lg border border-[#262B36] bg-[#161920] text-white hover:border-[#F59E0B] transition-colors"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden bg-[#0B0D10] border-t border-[#262B36] px-4 pt-4 pb-6 animate-fade-up">
          <nav className="flex flex-col gap-1" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="min-h-[48px] flex items-center px-3 rounded-lg text-base font-medium text-[#9CA3AF] hover:text-white hover:bg-[#161920] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={DEFAULT_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleLinkClick}
            className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-[#0B0D10] font-semibold text-base transition-colors shadow-accent"
          >
            <MessageCircle className="w-5 h-5 shrink-0" />
            <span>Orçamento Rápido</span>
          </a>
        </div>
      )}
    </header>
  );
}
