import { RABITTO, buildWhatsAppUrl } from '../data/rabittoData';
import { getStoreStatus } from './storeHours';

export interface AgentReply {
  text: string;
  ctaLabel?: string;
  ctaUrl?: string;
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function hasAny(normalized: string, terms: string[]): boolean {
  return terms.some((term) => normalized.includes(term));
}

/**
 * 100% pure front-end JavaScript assistant for Rabitto Pet Store.
 * Uses only verified business information and live America/Sao_Paulo store hours.
 */
export function generateAgentReply(userMessage: string): AgentReply {
  const q = normalizeText(userMessage);
  const status = getStoreStatus();

  // Greeting
  if (
    /^(oi|ola|bom dia|boa tarde|boa noite|e ai|hey|hello|tudo bem)$/.test(q) ||
    (q.length <= 16 && hasAny(q, ['oi ', 'ola ', 'bom dia', 'boa tarde', 'boa noite']))
  ) {
    return {
      text: `Olá! Seja bem-vindo(a) à ${RABITTO.name}. No momento estamos: ${status.fullText}. Como posso ajudar com Banho & Tosa, Consultório Veterinário, Pet Shop ou Delivery?`,
      ctaLabel: 'Falar no WhatsApp',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Vim pelo site e gostaria de atendimento.'
      ),
    };
  }

  // Hours / Open-Closed status
  if (
    hasAny(q, [
      'horario',
      'horarios',
      'aberto',
      'aberta',
      'fechado',
      'fechada',
      'abre',
      'fecha',
      'domingo',
      'sabado',
      'funciona',
      'funcionamento',
      'que horas',
    ])
  ) {
    return {
      text: `Agora (${status.currentTimeLabel} em Recife/PE): ${status.fullText}. Nosso horário regular é de ${RABITTO.hours.weekdaysLabel}, das ${RABITTO.hours.weekdaysRange}. Aos domingos estamos fechados.`,
      ctaLabel: 'Chamar no WhatsApp',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Vi os horários no site e gostaria de falar com a equipe.'
      ),
    };
  }

  // Veterinary / Imaging / Echocardiogram
  if (
    hasAny(q, [
      'vet',
      'veterinar',
      'consulta',
      'clinica',
      'clinico',
      'exame',
      'imagem',
      'eco',
      'ecocardiograma',
      'coracao',
      'cardio',
      'ultrassom',
      'raio',
      'preventivo',
      'doutor',
      'medico',
      'doente',
      'vacina',
    ])
  ) {
    return {
      text: 'Nosso Consultório Veterinário realiza consultas clínicas, cuidados preventivos e também Exames de Imagem e Ecocardiograma. Para confirmar horários e disponibilidade com a equipe, fale direto no WhatsApp.',
      ctaLabel: 'Agendar no Consultório',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Gostaria de informações sobre atendimento no Consultório Veterinário (consulta, exame de imagem ou ecocardiograma).'
      ),
    };
  }

  // Grooming / Bath & Hair removal
  if (
    hasAny(q, [
      'banho',
      'tosa',
      'tosar',
      'higiene',
      'pelagem',
      'pelo',
      'pelos',
      'desembolo',
      'hidratacao',
      'unha',
      'ouvido',
      'agendar banho',
    ])
  ) {
    return {
      text: 'No Banho & Tosa atendemos cães e gatos com higiene completa, cuidado com a pelagem, remoção de excesso de pelos e acabamento carinhoso. Para agendar, chame no WhatsApp informando o porte e a pelagem do seu pet.',
      ctaLabel: 'Agendar Banho & Tosa',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Gostaria de agendar Banho & Tosa para o meu pet. Pode me informar os horários disponíveis?'
      ),
    };
  }

  // Delivery routes
  if (
    hasAny(q, [
      'delivery',
      'entrega',
      'entregam',
      'entregar',
      'rota',
      'rotas',
      'frete',
      'taxa',
      '12h',
      '19h',
      'casa',
      'buscar',
      'levar',
    ])
  ) {
    return {
      text: `Temos Delivery Próprio de ${RABITTO.delivery.days} em duas rotas: 1ª rota às ${RABITTO.delivery.firstRoute} e 2ª rota às ${RABITTO.delivery.secondRoute}. ${RABITTO.delivery.note}`,
      ctaLabel: 'Pedir no Delivery',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Quero fazer um pedido no Delivery Próprio e confirmar a rota (12h00 ou 19h00) e a taxa para meu endereço.'
      ),
    };
  }

  // Pharmacy & Flea/Tick
  if (
    hasAny(q, [
      'farmacia',
      'remedio',
      'medicamento',
      'antipulga',
      'pulga',
      'carrapato',
      'nexgard',
      'coleira',
      'vermifugo',
    ])
  ) {
    return {
      text: 'Contamos com Farmácia Veterinária e proteção contra pulgas e carrapatos (incluindo opções como NexGard e coleiras). Envie o peso e a necessidade do seu pet no WhatsApp para confirmarmos o estoque.',
      ctaLabel: 'Consultar Farmácia',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Gostaria de consultar disponibilidade na Farmácia Veterinária (como NexGard ou coleiras antipulgas).'
      ),
    };
  }

  // Pet Shop products (Food, treats, cat litter, accessories)
  if (
    hasAny(q, [
      'racao',
      'racoes',
      'petisco',
      'premier',
      'cookie',
      'areia',
      'pipicat',
      'guia',
      'peitoral',
      'acessorio',
      'produto',
      'loja',
      'gato',
      'gatos',
      'cao',
      'caes',
      'cachorro',
      'pet shop',
      'petshop',
    ])
  ) {
    return {
      text: 'No Pet Shop você encontra rações, petiscos (ex.: PremieR Cookie), areias higiênicas para gatos (ex.: Pipicat), antipulgas (ex.: NexGard e coleiras), guias, peitorais e acessórios para cães e gatos. Consulte o estoque atual pelo WhatsApp.',
      ctaLabel: 'Consultar produtos',
      ctaUrl: buildWhatsAppUrl(
        'Olá, Rabitto Pet Store! Gostaria de consultar a disponibilidade de produtos no Pet Shop.'
      ),
    };
  }

  // Address / Location
  if (
    hasAny(q, [
      'endereco',
      'onde fica',
      'localizacao',
      'mapa',
      'maps',
      'guararapes',
      'jaboatao',
      'rua',
      'cep',
      'chegar',
    ])
  ) {
    return {
      text: `Estamos na ${RABITTO.address.full}. Funcionamos de ${RABITTO.hours.weekdaysLabel}, das ${RABITTO.hours.weekdaysRange}.`,
      ctaLabel: 'Abrir no Google Maps',
      ctaUrl: RABITTO.mapsUrl,
    };
  }

  // Prices / Quotes (never invent prices!)
  if (hasAny(q, ['preco', 'valor', 'quanto custa', 'orcamento', 'tabela', 'custa'])) {
    return {
      text: 'Os valores variam conforme o porte do pet, o serviço ou o item desejado. Para passar o valor certinho e atualizado, nossa equipe responde rápido pelo WhatsApp.',
      ctaLabel: 'Consultar valor no WhatsApp',
      ctaUrl: buildWhatsAppUrl(
        `Olá, Rabitto Pet Store! Gostaria de consultar valores sobre: "${userMessage.trim()}".`
      ),
    };
  }

  // Instagram / Reviews / Contact
  if (hasAny(q, ['instagram', 'insta', 'rede', 'foto', 'avaliacao', 'avaliar', 'google'])) {
    return {
      text: `Você pode acompanhar a rotina da loja no Instagram ${RABITTO.instagramHandle} ou falar direto conosco no WhatsApp ${RABITTO.whatsappDisplay}.`,
      ctaLabel: 'Abrir Instagram',
      ctaUrl: RABITTO.instagramUrl,
    };
  }

  // Default helpful fallback — strictly factual
  return {
    text: `Posso ajudar com Banho & Tosa, Consultório Veterinário (incluindo Exames de Imagem e Ecocardiograma), Pet Shop & Farmácia Veterinária, rotas do Delivery (12h00 e 19h00) ou horários. Se preferir, fale direto com a equipe no WhatsApp ${RABITTO.whatsappDisplay}.`,
    ctaLabel: 'Enviar dúvida no WhatsApp',
    ctaUrl: buildWhatsAppUrl(
      `Olá, Rabitto Pet Store! Vim pelo site e tenho uma dúvida: ${userMessage.trim()}`
    ),
  };
}
