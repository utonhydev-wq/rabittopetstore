import { ArrowRight } from 'lucide-react';
import { RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import type { StoreStatus } from '../utils/storeHours';
import { LogoEmblem, WhatsAppIcon } from './BrandIcons';
import { HeroEditorialLineArt } from './EditorialIllustrations';

interface HeroSectionProps {
  storeStatus: StoreStatus;
}

export function HeroSection({ storeStatus }: HeroSectionProps) {
  const mainWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Rabitto Pet Store! Vim pelo site e gostaria de falar com a equipe.'
  );
  const groomingWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Rabitto Pet Store! Gostaria de agendar Banho & Tosa para o meu pet.'
  );

  return (
    <section
      id="topo"
      className="relative overflow-hidden pt-[calc(5.25rem+env(safe-area-inset-top))] pb-12 sm:pt-[calc(6.5rem+env(safe-area-inset-top))] sm:pb-16 lg:pt-[calc(7.25rem+env(safe-area-inset-top))] lg:pb-24 border-b border-[#EAE2D8] dark:border-white/[0.08]"
    >
      {/* Subtle architectural background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rabitto-editorial-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_55%,transparent_100%)]"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Primary Copy & Conversion Block */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[13px] sm:text-[14px] font-medium text-[#5E544D] dark:text-[#BDB3AA]">
              Guararapes, Jaboatão dos Guararapes · Desde {RABITTO.foundingYear}
            </p>

            <h1 className="font-display font-bold text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.08] tracking-[-0.025em] text-[#1F1A17] dark:text-[#F5F1EC] max-w-xl">
              Cuidando do seu Rabittinho com{' '}
              <span className="text-[#EA580C] dark:text-[#F97316]">amor</span>{' '}
              em cada detalhe.
            </h1>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#5E544D] dark:text-[#BDB3AA] max-w-xl">
              {RABITTO.tagline}. Banho &amp; Tosa, Consultório Veterinário com
              Exames de Imagem e Ecocardiograma, Pet Shop, Farmácia e Delivery
              próprio em Guararapes.
            </p>

            {/* Primary & Secondary CTAs (Zero overflow on mobile) */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
              <a
                href={mainWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rabitto-cta-shimmer flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#D44D08] text-white text-[15px] font-semibold text-center leading-snug box-border overflow-hidden shadow-[0_8px_22px_rgba(234,88,12,0.22)] hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Falar no WhatsApp</span>
              </a>

              <a
                href={groomingWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 sm:px-6 py-3.5 rounded-full border border-[#EAE2D8] dark:border-white/[0.12] bg-[#FFFFFF] dark:bg-[#1B1714] hover:border-[#EA580C] dark:hover:border-[#F97316] text-[#1F1A17] dark:text-[#F5F1EC] text-[15px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
              >
                <span>Agendar Banho &amp; Tosa</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
              </a>
            </div>

            {/* Clean unboxed operational metadata strip */}
            <div className="pt-3 border-t border-[#EAE2D8] dark:border-white/[0.08] flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-[#5E544D] dark:text-[#BDB3AA]">
              <span className="font-medium text-[#1F1A17] dark:text-[#F5F1EC]">
                {storeStatus.fullText}
              </span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="tabular-nums">
                Seg a Sáb, {RABITTO.hours.weekdaysRange}
              </span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="tabular-nums">
                Delivery às {RABITTO.delivery.firstRoute} e{' '}
                {RABITTO.delivery.secondRoute}
              </span>
            </div>
          </div>

          {/* Focal Anchor: Official Circular Logo Emblem in Authorial Architectural Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-[32px] bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] flex flex-col items-center justify-center p-6 overflow-hidden">
              {/* Architectural corner registration ticks */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 left-4 w-3 h-3 border-t border-l border-[#EA580C]/45 dark:border-[#F97316]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-4 right-4 w-3 h-3 border-t border-r border-[#EA580C]/45 dark:border-[#F97316]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 left-4 w-3 h-3 border-b border-l border-[#EA580C]/45 dark:border-[#F97316]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-4 right-4 w-3 h-3 border-b border-r border-[#EA580C]/45 dark:border-[#F97316]/45"
              />

              {/* Authorial SVG Line-Art (dog, cat, paws, orbital hairlines) */}
              <HeroEditorialLineArt />

              {/* Circular Official Logo with gentle organic breathing */}
              <div className="relative z-10 animate-rabitto-breathe">
                <LogoEmblem
                  size="hero"
                  className="shadow-[0_14px_34px_rgba(31,26,23,0.08)] dark:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
                />
              </div>

              <p className="relative z-10 mt-5 text-center text-[12.5px] font-medium text-[#5E544D] dark:text-[#BDB3AA] max-w-[230px] leading-snug">
                “{RABITTO.slogan}”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
