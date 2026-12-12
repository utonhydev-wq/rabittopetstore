import { ArrowUpRight } from 'lucide-react';
import { RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import {
  GoogleReviewIcon,
  InstagramIcon,
  WhatsAppIcon,
} from './BrandIcons';
import { DeliveryLineArt } from './EditorialIllustrations';
import { Reveal } from './Reveal';

export function DeliveryCommunitySection() {
  const deliveryWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Rabitto Pet Store! Gostaria de fazer um pedido pelo Delivery Próprio e confirmar disponibilidade e taxa para o meu endereço.'
  );

  return (
    <>
      {/* Delivery Próprio Section */}
      <section
        id="delivery"
        className="scroll-mt-20 py-14 sm:py-20 border-b border-[#EAE2D8] dark:border-white/[0.08]"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative rounded-[28px] p-6 sm:p-10 lg:p-12 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] overflow-hidden">
              <DeliveryLineArt />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-[13px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                    Delivery Próprio · {RABITTO.delivery.days}
                  </p>
                  <h2 className="font-display font-bold text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.14] tracking-[-0.02em] text-[#1F1A17] dark:text-[#F5F1EC]">
                    Receba rações, farmácia e acessórios no conforto de casa
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA] max-w-xl">
                    {RABITTO.delivery.note}
                  </p>

                  <div className="pt-2">
                    <a
                      href={deliveryWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rabitto-cta-shimmer flex items-center justify-center gap-2.5 w-full sm:w-auto sm:inline-flex min-h-[48px] px-5 sm:px-6 py-3.5 rounded-full bg-[#EA580C] hover:bg-[#D44D08] text-white text-[15px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
                    >
                      <WhatsAppIcon className="w-5 h-5 shrink-0" />
                      <span>Pedir no Delivery pelo WhatsApp</span>
                    </a>
                  </div>
                </div>

                {/* Two structured route schedules (clean hairlines, tabular numbers) */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
                  <div className="rounded-2xl p-5 bg-[#FAF8F5] dark:bg-[#231E1A] border border-[#EAE2D8] dark:border-white/[0.08] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[12.5px] font-medium text-[#5E544D] dark:text-[#BDB3AA]">
                        1ª rota diária
                      </p>
                      <p className="font-display font-bold text-[28px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                        {RABITTO.delivery.firstRoute}
                      </p>
                    </div>
                    <span className="text-[12.5px] font-medium text-[#EA580C] dark:text-[#F97316] text-right">
                      Seg a Sáb
                    </span>
                  </div>

                  <div className="rounded-2xl p-5 bg-[#FAF8F5] dark:bg-[#231E1A] border border-[#EAE2D8] dark:border-white/[0.08] flex items-center justify-between gap-4">
                    <div>
                      <p className="text-[12.5px] font-medium text-[#5E544D] dark:text-[#BDB3AA]">
                        2ª rota diária
                      </p>
                      <p className="font-display font-bold text-[28px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                        {RABITTO.delivery.secondRoute}
                      </p>
                    </div>
                    <span className="text-[12.5px] font-medium text-[#EA580C] dark:text-[#F97316] text-right">
                      Seg a Sáb
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Instagram & Google Review Section */}
      <section className="py-14 sm:py-20 border-b border-[#EAE2D8] dark:border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Official Instagram Card */}
            <Reveal delayMs={0} className="flex">
              <article className="w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                    <InstagramIcon className="w-5 h-5 shrink-0" />
                    <span>{RABITTO.instagramHandle}</span>
                  </div>
                  <h2 className="font-display font-bold text-[22px] sm:text-[25px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Acompanhe a rotina da Rabitto no Instagram
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Veja o dia a dia dos pets que passam por aqui, novidades do
                    Pet Shop, avisos de atendimento e o carinho da nossa equipe
                    desde 2019.
                  </p>
                </div>

                <div>
                  <a
                    href={RABITTO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full sm:w-auto sm:inline-flex min-h-[48px] px-5 py-3 rounded-full border border-[#EAE2D8] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#231E1A] hover:border-[#EA580C] dark:hover:border-[#F97316] text-[#1F1A17] dark:text-[#F5F1EC] text-[14.5px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
                  >
                    <InstagramIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Seguir {RABITTO.instagramHandle}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Google Review Card (100% factual, zero invented star scores) */}
            <Reveal delayMs={40} className="flex">
              <article className="w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#EA580C] dark:text-[#F97316]">
                    <GoogleReviewIcon className="w-5 h-5 shrink-0" />
                    <span>Avaliação no Google</span>
                  </div>
                  <h2 className="font-display font-bold text-[22px] sm:text-[25px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Já conhece a Rabitto Pet Store?
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Sua avaliação no Google ajuda outros tutores de Guararapes e
                    região a encontrarem um atendimento cuidadoso para cães e
                    gatos.
                  </p>
                </div>

                <div>
                  <a
                    href={RABITTO.googleReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 w-full sm:w-auto sm:inline-flex min-h-[48px] px-5 py-3 rounded-full border border-[#EAE2D8] dark:border-white/[0.12] bg-[#FAF8F5] dark:bg-[#231E1A] hover:border-[#EA580C] dark:hover:border-[#F97316] text-[#1F1A17] dark:text-[#F5F1EC] text-[14.5px] font-semibold text-center leading-snug box-border overflow-hidden hover:-translate-y-0.5 active:scale-[0.98] transition-transform"
                  >
                    <GoogleReviewIcon className="w-4.5 h-4.5 shrink-0 text-[#EA580C] dark:text-[#F97316]" />
                    <span>Avaliar a Rabitto no Google</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 opacity-70" />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
