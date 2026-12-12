import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import type { ThemeMode } from '../hooks/useTheme';
import type { StoreStatus } from '../utils/storeHours';
import {
  LogoEmblem,
  MoonIcon,
  SunIcon,
  WhatsAppIcon,
} from './BrandIcons';

interface HeaderProps {
  storeStatus: StoreStatus;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#curadoria', label: 'Curadoria' },
  { href: '#delivery', label: 'Delivery' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#duvidas', label: 'Dúvidas' },
] as const;

export function Header({ storeStatus, theme, onToggleTheme }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Smooth 60fps reading progress bar using rAF
  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
      } else {
        const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
        setScrollProgress(ratio);
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Close mobile menu on Escape or desktop resize
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const statusBadgeClasses = storeStatus.isOpen
    ? 'bg-emerald-500/10 text-emerald-800 border-emerald-600/25 dark:bg-emerald-400/12 dark:text-emerald-300 dark:border-emerald-400/25'
    : 'bg-rose-500/10 text-rose-800 border-rose-600/25 dark:bg-rose-400/12 dark:text-rose-300 dark:border-rose-400/25';

  const statusDotClass = storeStatus.isOpen
    ? 'bg-emerald-600 dark:bg-emerald-400'
    : 'bg-rose-600 dark:bg-rose-400';

  const whatsappQuickUrl = buildWhatsAppUrl(
    'Olá, Rabitto Pet Store! Vim pelo site e gostaria de falar com a equipe.'
  );

  return (
    <header className="fixed top-0 inset-x-0 z-40 pt-[env(safe-area-inset-top)] bg-[#FAF8F5]/95 dark:bg-[#12100E]/95 border-b border-[#EAE2D8] dark:border-white/[0.08]">
      {/* 2px Reading Progress Bar (compositor-only scaleX) */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-transparent overflow-hidden"
      >
        <div
          className="h-full w-full origin-left bg-[#EA580C] dark:bg-[#F97316]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand: Circular Logo + Full Name (NEVER truncated on mobile) */}
        <a
          href="#topo"
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 group focus-visible:rounded-full"
          aria-label="Rabitto Pet Store - Início"
        >
          <LogoEmblem size="sm" />
          <span className="font-display font-bold text-[14.5px] sm:text-[17px] tracking-tight text-[#1F1A17] dark:text-[#F5F1EC] whitespace-nowrap">
            {RABITTO.name}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-[14px] font-medium text-[#5E544D] dark:text-[#BDB3AA]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls: Live Status + Desktop Theme Toggle / Mobile Menu Button */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Live Store Hours Indicator (America/Sao_Paulo) */}
          <a
            href="#localizacao"
            title={storeStatus.fullText}
            className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full border text-[11px] sm:text-[12px] font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-90 ${statusBadgeClasses}`}
          >
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              {storeStatus.isOpen && (
                <span
                  className={`absolute inline-flex h-full w-full rounded-full animate-rabitto-live-pulse ${statusDotClass}`}
                />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${statusDotClass}`}
              />
            </span>
            <span>{storeStatus.label}</span>
            <span className="hidden xl:inline opacity-80">
              · {storeStatus.detail}
            </span>
          </a>

          {/* Desktop Dark Mode Toggle (44px x 44px) */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'
            }
            title={theme === 'dark' ? 'Modo claro' : 'Modo escuro'}
            className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#EAE2D8] dark:border-white/[0.1] bg-[#FFFFFF] dark:bg-[#1B1714] text-[#1F1A17] dark:text-[#F5F1EC] hover:border-[#EA580C] dark:hover:border-[#F97316] hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors active:scale-[0.96] shrink-0"
          >
            {theme === 'dark' ? (
              <SunIcon className="w-[19px] h-[19px]" />
            ) : (
              <MoonIcon className="w-[19px] h-[19px]" />
            )}
          </button>

          {/* Mobile Menu Trigger (44px x 44px) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-[#EAE2D8] dark:border-white/[0.1] bg-[#FFFFFF] dark:bg-[#1B1714] text-[#1F1A17] dark:text-[#F5F1EC] active:scale-[0.96] shrink-0"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer (Theme toggle lives at the top so mobile header never crowds) */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-[#EAE2D8] dark:border-white/[0.08] bg-[#FAF8F5] dark:bg-[#161310] animate-rabitto-drawer-in"
        >
          <div className="px-4 py-4 space-y-4">
            {/* Top row inside Mobile Menu: Appearance Toggle + Live Hours Detail */}
            <div className="flex items-center justify-between gap-3 pb-3.5 border-b border-[#EAE2D8] dark:border-white/[0.08]">
              <div className="text-[12.5px] leading-snug text-[#5E544D] dark:text-[#BDB3AA]">
                <p className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC]">
                  {storeStatus.fullText}
                </p>
                <p>Seg a Sáb · 08:00 às 19:00</p>
              </div>
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={
                  theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'
                }
                className="inline-flex items-center gap-2 min-h-[44px] px-3.5 rounded-full border border-[#EAE2D8] dark:border-white/[0.1] bg-[#FFFFFF] dark:bg-[#1B1714] text-[13px] font-medium text-[#1F1A17] dark:text-[#F5F1EC] active:scale-[0.98] shrink-0"
              >
                {theme === 'dark' ? (
                  <>
                    <SunIcon className="w-4 h-4 text-[#F97316]" />
                    <span>Modo claro</span>
                  </>
                ) : (
                  <>
                    <MoonIcon className="w-4 h-4 text-[#EA580C]" />
                    <span>Modo escuro</span>
                  </>
                )}
              </button>
            </div>

            {/* Mobile Nav Links */}
            <nav aria-label="Menu móvel" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[44px] px-3 rounded-xl flex items-center justify-between text-[15px] font-medium text-[#1F1A17] dark:text-[#F5F1EC] hover:bg-[#EAE2D8]/50 dark:hover:bg-white/[0.06] transition-colors"
                >
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>

            {/* Mobile Direct WhatsApp CTA */}
            <a
              href={whatsappQuickUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full min-h-[48px] px-5 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#D44D08] text-white text-[15px] font-semibold text-center leading-snug box-border overflow-hidden active:scale-[0.98] transition-transform"
            >
              <WhatsAppIcon className="w-5 h-5 shrink-0" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
