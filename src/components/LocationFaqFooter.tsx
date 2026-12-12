import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FAQ_ITEMS, RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import type { StoreStatus } from '../utils/storeHours';
import {
  GoogleReviewIcon,
  InstagramIcon,
  LogoEmblem,
  MapPinSvg,
  WhatsAppIcon,
} from './BrandIcons';
import { LocationMapArt } from './EditorialIllustrations';
import { Reveal } from './Reveal';

interface LocationFaqFooterProps {
  storeStatus: StoreStatus;
}

export function LocationFaqFooter({ storeStatus }: LocationFaqFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const statusBadgeClasses = storeStatus.isOpen
    ? 'bg-emerald-500/10 text-emerald-800 border-emerald-600/25 dark:bg-emerald-400/12 dark:text-emerald-300 dark:border-emerald-400/25'
    : 'bg-rose-500/10 text-rose-800 border-rose-600/25 dark:bg-rose-400/12 dark:text-rose-300 dark:border-rose-400/25';

  const statusDotClass = storeStatus.isOpen
    ? 'bg-emerald-600 dark:bg-emerald-400'
    : 'bg-rose-600 dark:bg-rose-400';

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Location & Synchronized Hours Section */}
      <section
        id="localizacao"
        className="scroll-mt-20 py-14 sm:py-20 border-b border-[#EAE2D8] dark:border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.14] tracking-[-0.02em] text-[#1F1A17] dark:text-[#F5F1EC]">
                Onde estamos &amp; Horários
              </h2>
              <p className="text-[15px] text-[#5E544D] dark:text-[#BDB3AA]">
                Venha nos visitar em Guararapes ou fale diretamente com a nossa
                equipe no WhatsApp.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Address Card with architectural map line-art */}
            <Reveal delayMs={0} className="lg:col-span-7 flex">
              <div className="relative w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] overflow-hidden flex flex-col justify-between gap-6">
                <LocationMapArt />

                <div className="relative z-10 space-y-3 max-w-md">
                  <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                    <MapPinSvg className="w-4.5 h-4.5 shrink-0" />
                    <span>Endereço oficial</span>
                  </div>
                  <address className="not-italic space-y-1">
                    <p className="font-display font-bold text-[20px] sm:text-[23px] leading-snug text-[#1F1A17] dark:text-[#F5F1EC]">
                      {RABITTO.address.street}
                    </p>
                    <p className="text-[15px] text-[#5E544D] dark:text-[#BDB3AA]">
                      {RABITTO.address.cityState} · {RABITTO.address.cep}
                    </p>
                  </address>
                  <p className="text-[14.5px] text-[#5E544D] dark:text-[#BDB3AA] pt-1">
                    WhatsApp oficial:{' '}
                    <a
                      href={buildWhatsAppUrl(
                        'Olá, Rabitto Pet Store! Vi o endereço no site e gostaria de falar com vocês.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC] hover:text-[#EA580C] dark:hover:text-[#F97316] underline-offset-4 hover:underline tabular-nums"
                    >
                      {RABITTO.whatsappDisplay}
                    </a>
                  </p>
                </div>

                <div className="relative z-10 flex flex-col sm:flex-row gap-3 pt-2">
                  <a
                    href={RABITTO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-full bg-[#EA580C] hover:bg-[#D44D08] text-white text-[14.5px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
                  >
                    <MapPinSvg className="w-4.5 h-4.5 shrink-0" />
                    <span>Abrir no Google Maps</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Gostaria de falar com a loja em Guararapes.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-full border border-[#EAE2D8] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#231E1A] hover:border-[#EA580C] dark:hover:border-[#F97316] text-[#1F1A17] dark:text-[#F5F1EC] text-[14.5px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Falar no WhatsApp</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {/* Synchronized Operating Hours Card */}
            <Reveal delayMs={40} className="lg:col-span-5 flex">
              <div className="w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-[20px] text-[#1F1A17] dark:text-[#F5F1EC]">
                      Horário de funcionamento
                    </h3>
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[12px] font-medium ${statusBadgeClasses}`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${statusDotClass}`}
                        aria-hidden="true"
                      />
                      <span>{storeStatus.label}</span>
                    </span>
                  </div>

                  <p className="text-[13.5px] text-[#5E544D] dark:text-[#BDB3AA]">
                    {storeStatus.detail} · Horário de Brasília / Recife (
                    <span className="tabular-nums">
                      {storeStatus.currentTimeLabel}
                    </span>
                    )
                  </p>

                  <dl className="divide-y divide-[#EAE2D8] dark:divide-white/[0.08] text-[14.5px]">
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#5E544D] dark:text-[#BDB3AA]">
                        {RABITTO.hours.weekdaysLabel}
                      </dt>
                      <dd className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                        {RABITTO.hours.weekdaysRange}
                      </dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#5E544D] dark:text-[#BDB3AA]">
                        {RABITTO.hours.sundayLabel}
                      </dt>
                      <dd className="font-semibold text-rose-700 dark:text-rose-300">
                        {RABITTO.hours.sundayStatus}
                      </dd>
                    </div>
                    <div className="py-3 flex items-center justify-between gap-4">
                      <dt className="text-[#5E544D] dark:text-[#BDB3AA]">
                        Rotas de Delivery (Seg–Sáb)
                      </dt>
                      <dd className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                        {RABITTO.delivery.firstRoute} e{' '}
                        {RABITTO.delivery.secondRoute}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Accessible FAQ Accordion Section */}
      <section
        id="duvidas"
        className="scroll-mt-20 py-14 sm:py-20 border-b border-[#EAE2D8] dark:border-white/[0.08]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="space-y-2.5">
              <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[#1F1A17] dark:text-[#F5F1EC]">
                Dúvidas frequentes
              </h2>
              <p className="text-[15px] text-[#5E544D] dark:text-[#BDB3AA]">
                Informações práticas sobre Banho &amp; Tosa, Consultório
                Veterinário, Pet Shop e Delivery Próprio.
              </p>
            </div>
          </Reveal>

          <div className="rounded-[24px] bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] divide-y divide-[#EAE2D8] dark:divide-white/[0.08] overflow-hidden">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              const panelId = `${item.id}-panel`;
              const buttonId = `${item.id}-button`;

              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                      className="w-full min-h-[56px] px-5 sm:px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-[#FAF8F5]/70 dark:hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="font-display font-semibold text-[15.5px] sm:text-[16.5px] leading-snug text-[#1F1A17] dark:text-[#F5F1EC]">
                        {item.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors duration-200 motion-reduce:transition-none ${
                          isOpen
                            ? 'border-[#EA580C]/45 dark:border-[#F26500]/45 bg-[#EA580C]/[0.08] dark:bg-[#F26500]/[0.12]'
                            : 'border-[#EAE2D8] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#231E1A]'
                        }`}
                      >
                        <svg
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          className={`w-3.5 h-3.5 text-[#EA580C] dark:text-[#F26500] transition-transform duration-200 ease-out motion-reduce:transition-none ${
                            isOpen ? 'rotate-45' : 'rotate-0'
                          }`}
                        >
                          <path d="M8 3.25v9.5M3.25 8h9.5" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    hidden={!isOpen}
                    className="px-5 sm:px-6 pb-5 pt-0.5 text-[14.5px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]"
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete Footer with symmetrically aligned inline SVG links and safe bottom clearance */}
      <footer className="bg-[#FFFFFF] dark:bg-[#161310] pt-12 pb-[calc(7rem+env(safe-area-inset-bottom))] sm:pb-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
            {/* Brand column */}
            <div className="md:col-span-5 space-y-3.5">
              <div className="flex items-center gap-3">
                <LogoEmblem size="md" />
                <div>
                  <p className="font-display font-bold text-[18px] text-[#1F1A17] dark:text-[#F5F1EC]">
                    {RABITTO.name}
                  </p>
                  <p className="text-[13px] text-[#5E544D] dark:text-[#BDB3AA]">
                    {RABITTO.tagline}
                  </p>
                </div>
              </div>
              <p className="text-[14px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA] max-w-sm">
                {RABITTO.slogan}
              </p>
            </div>

            {/* Official Channels (symmetrically aligned inline SVGs: flex items-center gap-2.5) */}
            <div className="md:col-span-4 space-y-3">
              <h2 className="font-display font-semibold text-[15px] text-[#1F1A17] dark:text-[#F5F1EC]">
                Canais oficiais
              </h2>
              <ul className="space-y-2.5 text-[14px] text-[#5E544D] dark:text-[#BDB3AA]">
                <li>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Vim pelo rodapé do site e gostaria de atendimento.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-0.5 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
                  >
                    <WhatsAppIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span className="tabular-nums">
                      WhatsApp {RABITTO.whatsappDisplay}
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={RABITTO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-0.5 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
                  >
                    <InstagramIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Instagram {RABITTO.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={RABITTO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-0.5 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
                  >
                    <MapPinSvg className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Como chegar (Google Maps)</span>
                  </a>
                </li>
                <li>
                  <a
                    href={RABITTO.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 py-0.5 hover:text-[#EA580C] dark:hover:text-[#F97316] transition-colors"
                  >
                    <GoogleReviewIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Avaliar no Google</span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Address & Hours summary */}
            <div className="md:col-span-3 space-y-3 text-[14px] text-[#5E544D] dark:text-[#BDB3AA]">
              <h2 className="font-display font-semibold text-[15px] text-[#1F1A17] dark:text-[#F5F1EC]">
                Endereço &amp; Horários
              </h2>
              <p className="leading-relaxed">{RABITTO.address.full}</p>
              <p className="tabular-nums">
                {RABITTO.hours.weekdaysLabel}: {RABITTO.hours.weekdaysRange}
                <br />
                {RABITTO.hours.sundayLabel}: {RABITTO.hours.sundayStatus}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#EAE2D8] dark:border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12.5px] text-[#5E544D] dark:text-[#BDB3AA]">
            <p>
              © {currentYear} {RABITTO.name}. Todos os direitos reservados.
            </p>
            <p>Guararapes · Jaboatão dos Guararapes - PE</p>
          </div>
        </div>
      </footer>
    </>
  );
}
