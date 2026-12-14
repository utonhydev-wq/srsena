import { useEffect, useState } from 'react';
import { BUSINESS, NAV_LINKS, buildWhatsAppUrl } from '../data/business';
import type { BusinessStatus } from '../utils/hours';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon, WhatsAppIcon } from './Icons';

interface HeaderProps {
  status: BusinessStatus;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function Header({ status, isDark, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setScrolled(scrollTop > 12);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const headerWhatsAppHref = buildWhatsAppUrl(
    'Olá, Barbearia Sr. Sena! Gostaria de agendar um horário.'
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'bg-[#FAF8F4]/95 dark:bg-[#111510]/95 border-b border-[#E8E4DC] dark:border-[#2A3327]'
          : 'bg-[#FAF8F4]/90 dark:bg-[#111510]/90 border-b border-transparent'
      }`}
    >
      {/* 2px reading progress bar */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-[#E8E4DC]/50 dark:bg-[#2A3327]/50 overflow-hidden pointer-events-none"
      >
        <div
          className="h-full w-full origin-left bg-[#B0925D] dark:bg-[#C6A76F]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand + live compact status */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#inicio"
            aria-label="Barbearia Sr. Sena — voltar ao início"
            className="flex items-center gap-2.5 shrink-0 focus-visible:rounded-full"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E8E4DC] bg-white p-1.5 dark:border-[#2A3327]">
              <img
                src={BUSINESS.logoSrc}
                alt="Monograma Barbearia Sr. Sena"
                className="h-full w-full rounded-full object-contain"
                width={32}
                height={32}
              />
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-[#1C2018] dark:text-[#F4F2EC] whitespace-nowrap shrink-0">
              {BUSINESS.brandShort}
            </span>
          </a>

          <a
            href="#horarios"
            title={status.detailLabel}
            aria-label={`Status atual: ${status.detailLabel}`}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
              status.isOpen
                ? 'border-[#3F4D30]/25 bg-[#3F4D30]/10 text-[#2E3A22] dark:border-[#7B9760]/40 dark:bg-[#5B6E46]/25 dark:text-[#DDE7D2]'
                : 'border-[#9B3B31]/25 bg-[#9B3B31]/10 text-[#7F2A22] dark:border-[#E07A70]/35 dark:bg-[#9B3B31]/25 dark:text-[#F6CBC6]'
            }`}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {status.isOpen && (
                <span className="animate-status-pulse absolute inset-0 rounded-full bg-[#3F4D30] dark:bg-[#8EB36C]" />
              )}
              <span
                className={`relative h-2 w-2 rounded-full ${
                  status.isOpen
                    ? 'bg-[#3F4D30] dark:bg-[#8EB36C]'
                    : 'bg-[#A63A30] dark:bg-[#E27B70]'
                }`}
              />
            </span>
            <span>{status.shortLabel}</span>
          </a>
        </div>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5A6153] hover:text-[#1C2018] dark:text-[#B4B9AE] dark:hover:text-[#F4F2EC] whitespace-nowrap shrink-0 transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            title={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8E4DC] bg-white text-[#1C2018] hover:border-[#B0925D] dark:border-[#2A3327] dark:bg-[#181E16] dark:text-[#F4F2EC] dark:hover:border-[#C6A76F] transition-colors duration-200 cursor-pointer"
          >
            {isDark ? <SunIcon className="w-[18px] h-[18px]" /> : <MoonIcon className="w-[18px] h-[18px]" />}
          </button>

          <a
            href={headerWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="cta-shimmer inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#3F4D30] px-4 text-sm font-semibold text-white hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC] dark:hover:bg-[#4D5E3B] whitespace-nowrap shrink-0 transition-colors duration-200"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Agendar</span>
          </a>
        </div>

        {/* Mobile menu button ONLY (no theme toggle here to keep Sr. Sena untruncated) */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="flex md:hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8E4DC] bg-white text-[#1C2018] dark:border-[#2A3327] dark:bg-[#181E16] dark:text-[#F4F2EC] transition-colors duration-200 cursor-pointer"
        >
          {menuOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
        </button>
      </div>

      {/* Smooth Mobile Menu Drawer */}
      <div
        id="mobile-navigation-drawer"
        aria-hidden={!menuOpen}
        className={`md:hidden overflow-hidden border-t border-[#E8E4DC] bg-[#FAF8F4] dark:border-[#2A3327] dark:bg-[#111510] transition-[opacity,transform] duration-200 ${
          menuOpen
            ? 'block opacity-100 translate-y-0'
            : 'hidden opacity-0 -translate-y-2'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 py-4 space-y-4">
          {/* Theme toggle at top of mobile menu */}
          <div className="flex items-center justify-between rounded-xl border border-[#E8E4DC] bg-white px-4 py-2.5 dark:border-[#2A3327] dark:bg-[#181E16]">
            <span className="text-sm font-medium text-[#1C2018] dark:text-[#F4F2EC]">
              {isDark ? 'Tema escuro ativo' : 'Tema claro ativo'}
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro'}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E8E4DC] bg-[#FAF8F4] text-[#1C2018] dark:border-[#2A3327] dark:bg-[#111510] dark:text-[#F4F2EC] cursor-pointer"
            >
              {isDark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
            </button>
          </div>

          <nav aria-label="Menu mobile" className="flex flex-col divide-y divide-[#E8E4DC] dark:divide-[#2A3327]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium text-[#1C2018] dark:text-[#F4F2EC]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#B0925D] dark:text-[#C6A76F]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>

          <a
            href={headerWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2.5 w-full px-5 py-3.5 rounded-xl bg-[#3F4D30] text-sm font-semibold text-white text-center leading-snug box-border overflow-hidden hover:bg-[#313D25] dark:bg-[#5B6E46] dark:text-[#F4F2EC]"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Agendar no WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}
