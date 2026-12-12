import { type MouseEvent, useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import {
  CURATION_CATEGORIES,
  CURATION_ITEMS,
  type CurationCategory,
  RABITTO,
  buildWhatsAppUrl,
} from '../data/rabittoData';
import { normalizeText } from '../utils/rabittoAgent';
import { BorderBeam } from './BorderBeam';
import { WhatsAppIcon } from './BrandIcons';
import {
  DeliveryLineArt,
  GroomingLineArt,
  PetShopLineArt,
  VetLineArt,
} from './EditorialIllustrations';
import { Reveal } from './Reveal';

function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
}

export function ServicesAndCurationSection() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CurationCategory>('Todos');

  const filteredItems = useMemo(() => {
    const q = normalizeText(query);
    return CURATION_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'Todos' || item.categories.includes(activeCategory);

      if (!matchesCategory) return false;
      if (!q) return true;

      const haystack = normalizeText(
        `${item.title} ${item.sector} ${item.description} ${item.keywords.join(' ')}`
      );
      return haystack.includes(q);
    });
  }, [query, activeCategory]);

  return (
    <section
      id="servicos"
      className="py-14 sm:py-20 lg:py-24 border-b border-[#EAE2D8] dark:border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* Part 1: Asymmetric Editorial Bento Grid */}
        <div className="space-y-8 sm:space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display font-bold text-[clamp(1.65rem,3.2vw,2.5rem)] leading-[1.14] tracking-[-0.02em] text-[#1F1A17] dark:text-[#F5F1EC]">
                Tudo o que o seu pet precisa em um só endereço
              </h2>
              <p className="text-[15.5px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                Quatro frentes integradas em Guararapes para cuidar da higiene,
                saúde clínica, alimentação e conveniência do seu cão ou gato.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* 01. Banho & Tosa (Wide Featured Card) */}
            <Reveal delayMs={0} className="md:col-span-2 lg:col-span-7 flex">
              <article
                onMouseMove={handleSpotlightMove}
                className="rabitto-spotlight relative w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] hover:border-[#EA580C]/45 dark:hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between gap-6 transition-colors"
              >
                <BorderBeam durationSec={7.4} delaySec={0} />
                <GroomingLineArt />
                <div className="relative z-10 space-y-3 max-w-lg">
                  <p className="text-[12.5px] font-semibold text-[#EA580C] dark:text-[#F97316] tabular-nums">
                    01 · Higiene e bem-estar
                  </p>
                  <h3 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Banho &amp; Tosa
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Higiene completa e cuidado atento com a pelagem de cães e
                    gatos, incluindo remoção de excesso de pelos e acabamento
                    carinhoso para o conforto do seu Rabittinho.
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EAE2D8] dark:border-white/[0.08]">
                  <span className="text-[13px] text-[#5E544D] dark:text-[#BDB3AA]">
                    Cães e gatos · Agendamento pelo WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Quero agendar um Banho & Tosa para o meu pet.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline underline-offset-4"
                  >
                    <span>Agendar Banho &amp; Tosa</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* 02. Consultório Veterinário */}
            <Reveal delayMs={40} className="lg:col-span-5 flex">
              <article
                onMouseMove={handleSpotlightMove}
                className="rabitto-spotlight relative w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] hover:border-[#EA580C]/45 dark:hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between gap-6 transition-colors"
              >
                <BorderBeam durationSec={8.2} delaySec={-2.6} />
                <VetLineArt />
                <div className="relative z-10 space-y-3">
                  <p className="text-[12.5px] font-semibold text-[#EA580C] dark:text-[#F97316] tabular-nums">
                    02 · Saúde e diagnóstico
                  </p>
                  <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Consultório Veterinário
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Consultas clínicas, cuidados preventivos e exames
                    especializados no local:{' '}
                    <strong className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC]">
                      Exames de Imagem e Ecocardiograma
                    </strong>
                    .
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#EAE2D8] dark:border-white/[0.08]">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Gostaria de agendar atendimento no Consultório Veterinário (consulta, exame de imagem ou ecocardiograma).'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline underline-offset-4"
                  >
                    <span>Agendar consulta ou exame</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* 03. Pet Shop & Farmácia Veterinária */}
            <Reveal delayMs={80} className="lg:col-span-5 flex">
              <article
                onMouseMove={handleSpotlightMove}
                className="rabitto-spotlight relative w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] hover:border-[#EA580C]/45 dark:hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between gap-6 transition-colors"
              >
                <BorderBeam durationSec={8.8} delaySec={-5.1} />
                <PetShopLineArt />
                <div className="relative z-10 space-y-3">
                  <p className="text-[12.5px] font-semibold text-[#EA580C] dark:text-[#F97316] tabular-nums">
                    03 · Curadoria diária
                  </p>
                  <h3 className="font-display font-bold text-[22px] sm:text-[24px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Pet Shop &amp; Farmácia Veterinária
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Rações, petiscos (ex.: PremieR Cookie), areias higiênicas
                    para gatos (ex.: Pipicat), antipulgas e carrapatos (ex.:
                    NexGard e coleiras), guias, peitorais e acessórios.
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-[#EAE2D8] dark:border-white/[0.08]">
                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Gostaria de consultar a disponibilidade de itens no Pet Shop e na Farmácia Veterinária.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline underline-offset-4"
                  >
                    <span>Consultar disponibilidade</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            </Reveal>

            {/* 04. Delivery Próprio */}
            <Reveal delayMs={120} className="md:col-span-2 lg:col-span-7 flex">
              <article
                onMouseMove={handleSpotlightMove}
                className="rabitto-spotlight relative w-full rounded-[24px] p-6 sm:p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] hover:border-[#EA580C]/45 dark:hover:border-[#F97316]/45 overflow-hidden flex flex-col justify-between gap-6 transition-colors"
              >
                <BorderBeam durationSec={7.8} delaySec={-3.7} />
                <DeliveryLineArt />
                <div className="relative z-10 space-y-3 max-w-lg">
                  <p className="text-[12.5px] font-semibold text-[#EA580C] dark:text-[#F97316] tabular-nums">
                    04 · Conveniência na sua rotina
                  </p>
                  <h3 className="font-display font-bold text-[22px] sm:text-[26px] leading-tight text-[#1F1A17] dark:text-[#F5F1EC]">
                    Delivery Próprio
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                    Rotas organizadas de {RABITTO.delivery.days}, com saídas às{' '}
                    <strong className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                      {RABITTO.delivery.firstRoute}
                    </strong>{' '}
                    e{' '}
                    <strong className="font-semibold text-[#1F1A17] dark:text-[#F5F1EC] tabular-nums">
                      {RABITTO.delivery.secondRoute}
                    </strong>
                    . Faça seu pedido e confirme a disponibilidade e taxa direto
                    pelo WhatsApp.
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#EAE2D8] dark:border-white/[0.08]">
                  <span className="text-[13px] text-[#5E544D] dark:text-[#BDB3AA] tabular-nums">
                    1ª rota {RABITTO.delivery.firstRoute} · 2ª rota{' '}
                    {RABITTO.delivery.secondRoute}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      'Olá, Rabitto Pet Store! Quero fazer um pedido no Delivery Próprio e confirmar rota e taxa para o meu endereço.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#EA580C] dark:text-[#F97316] hover:underline underline-offset-4"
                  >
                    <span>Pedir no WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Part 2: Interactive Curation (Search + Rounded-Full Flex-Wrap Filters directly below) */}
        <div
          id="curadoria"
          className="scroll-mt-24 pt-12 sm:pt-14 border-t border-[#EAE2D8] dark:border-white/[0.08] space-y-6"
        >
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <h2 className="font-display font-bold text-[clamp(1.5rem,2.8vw,2.15rem)] leading-[1.16] tracking-[-0.02em] text-[#1F1A17] dark:text-[#F5F1EC]">
                  Curadoria de Serviços &amp; Pet Shop
                </h2>
                <p className="text-[15px] text-[#5E544D] dark:text-[#BDB3AA]">
                  Filtre por categoria ou busque um item para ir direto ao
                  WhatsApp com a mensagem pronta.
                </p>
              </div>
              <p className="text-[13px] text-[#5E544D] dark:text-[#BDB3AA] tabular-nums">
                {filteredItems.length}{' '}
                {filteredItems.length === 1
                  ? 'opção encontrada'
                  : 'opções encontradas'}
              </p>
            </div>
          </Reveal>

          {/* Search Bar + Rounded-Full Category Filters directly below (mt-3, flex-wrap, no forced horizontal scroll) */}
          <div className="max-w-3xl">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="w-4.5 h-4.5 text-[#5E544D] dark:text-[#BDB3AA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por banho, ecocardiograma, Pipicat, NexGard, PremieR..."
                aria-label="Buscar serviços ou produtos da Rabitto Pet Store"
                className="w-full min-h-[48px] pl-11 pr-11 py-3 rounded-2xl bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.1] text-[16px] sm:text-[15px] text-[#1F1A17] dark:text-[#F5F1EC] placeholder:text-[#5E544D]/70 dark:placeholder:text-[#BDB3AA]/60 focus:border-[#EA580C] dark:focus:border-[#F97316] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpar busca"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-[#5E544D] dark:text-[#BDB3AA] hover:text-[#1F1A17] dark:hover:text-[#F5F1EC]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Rounded-Full Filter Buttons directly below search (mt-3, flex-wrap) */}
            <div
              role="group"
              aria-label="Filtrar curadoria por categoria"
              className="mt-3 flex flex-wrap gap-2"
            >
              {CURATION_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-[38px] px-4 py-1.5 rounded-full text-[13.5px] font-medium whitespace-nowrap transition-colors active:scale-[0.98] ${
                      isActive
                        ? 'bg-[#EA580C] text-white border border-[#EA580C]'
                        : 'bg-[#FFFFFF] dark:bg-[#1B1714] text-[#5E544D] dark:text-[#BDB3AA] border border-[#EAE2D8] dark:border-white/[0.1] hover:border-[#EA580C]/60 dark:hover:border-[#F97316]/60 hover:text-[#1F1A17] dark:hover:text-[#F5F1EC]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Curation Cards */}
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="rounded-[20px] p-5 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] hover:border-[#EA580C]/45 dark:hover:border-[#F97316]/45 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2">
                    <p className="text-[12px] font-medium text-[#5E544D] dark:text-[#BDB3AA]">
                      {item.sector}
                    </p>
                    <h3 className="font-display font-semibold text-[18px] leading-snug text-[#1F1A17] dark:text-[#F5F1EC]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-relaxed text-[#5E544D] dark:text-[#BDB3AA]">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={buildWhatsAppUrl(item.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-full border border-[#EAE2D8] dark:border-white/[0.1] bg-[#FAF8F5] dark:bg-[#231E1A] hover:bg-[#EA580C] hover:border-[#EA580C] hover:text-white dark:hover:bg-[#EA580C] dark:hover:border-[#EA580C] dark:hover:text-white text-[#1F1A17] dark:text-[#F5F1EC] text-[13.5px] font-semibold text-center leading-snug box-border overflow-hidden active:scale-[0.98] transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{item.ctaLabel}</span>
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[20px] p-8 bg-[#FFFFFF] dark:bg-[#1B1714] border border-[#EAE2D8] dark:border-white/[0.08] text-center space-y-3">
              <p className="font-display font-semibold text-[17px] text-[#1F1A17] dark:text-[#F5F1EC]">
                Nenhum item encontrado para “{query}”
              </p>
              <p className="text-[14px] text-[#5E544D] dark:text-[#BDB3AA] max-w-md mx-auto">
                Fale direto com a nossa equipe no WhatsApp para confirmar a
                disponibilidade do produto ou serviço que você procura.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveCategory('Todos');
                  }}
                  className="min-h-[44px] px-5 py-2.5 rounded-full border border-[#EAE2D8] dark:border-white/[0.12] text-[14px] font-medium text-[#1F1A17] dark:text-[#F5F1EC] hover:border-[#EA580C]"
                >
                  Mostrar todas as opções
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Olá, Rabitto Pet Store! Procurei por "${query}" no site e gostaria de saber se vocês têm disponível.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-full bg-[#EA580C] hover:bg-[#D44D08] text-white text-[14px] font-semibold text-center leading-snug box-border overflow-hidden"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Perguntar no WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
