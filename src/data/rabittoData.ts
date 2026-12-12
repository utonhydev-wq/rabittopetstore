export const RABITTO = {
  name: 'Rabitto Pet Store',
  slogan: 'Desde 2019 cuidando do seu Rabittinho com amor!',
  tagline: 'Para quem é apaixonado por animais de estimação',
  foundingYear: 2019,
  logoUrl: 'https://i.postimg.cc/7Yn3cWZV/logo-site.jpg',
  whatsappDisplay: '(81) 99849-6814',
  whatsappBase: 'https://wa.me/5581998496814',
  instagramHandle: '@rabittopetstore',
  instagramUrl: 'https://www.instagram.com/rabittopetstore/',
  address: {
    street: 'Rua Dr. Fábio Maranhão, 73 – Guararapes',
    cityState: 'Jaboatão dos Guararapes - PE',
    cep: 'CEP 54325-550',
    full: 'Rua Dr. Fábio Maranhão, 73 – Guararapes, Jaboatão dos Guararapes - PE, CEP 54325-550',
  },
  mapsUrl: 'https://maps.app.goo.gl/HsGZFoAP28TVYbocA',
  googleReviewUrl:
    'https://search.google.com/local/writereview?placeid=ChIJRcJAjNfhqgcRwxONGs2uPZk',
  hours: {
    weekdaysLabel: 'Segunda a Sábado',
    weekdaysRange: '08:00 às 19:00',
    sundayLabel: 'Domingo',
    sundayStatus: 'Fechado',
  },
  delivery: {
    days: 'Segunda a Sábado',
    firstRoute: '12h00',
    secondRoute: '19h00',
    note: 'Pedidos, disponibilidade de produtos e confirmação da taxa de entrega diretamente pelo WhatsApp.',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${RABITTO.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export type CurationCategory =
  | 'Todos'
  | 'Banho & Tosa'
  | 'Veterinário'
  | 'Cães'
  | 'Gatos'
  | 'Delivery';

export const CURATION_CATEGORIES: CurationCategory[] = [
  'Todos',
  'Banho & Tosa',
  'Veterinário',
  'Cães',
  'Gatos',
  'Delivery',
];

export interface CurationItem {
  id: string;
  title: string;
  sector: string;
  categories: Exclude<CurationCategory, 'Todos'>[];
  description: string;
  ctaLabel: string;
  whatsappMessage: string;
  keywords: string[];
}

export const CURATION_ITEMS: CurationItem[] = [
  {
    id: 'banho-tosa-completo',
    title: 'Banho & Tosa Completo',
    sector: 'Banho & Tosa',
    categories: ['Banho & Tosa', 'Cães', 'Gatos'],
    description:
      'Higiene completa para cães e gatos, cuidado dedicado com a pelagem e acabamento carinhoso do início ao fim.',
    ctaLabel: 'Agendar pelo WhatsApp',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de agendar um Banho & Tosa para o meu pet. Pode me informar os horários disponíveis?',
    keywords: ['banho', 'tosa', 'higiene', 'pelagem', 'cachorro', 'gato', 'agendamento'],
  },
  {
    id: 'remocao-pelos',
    title: 'Remoção de Excesso de Pelos',
    sector: 'Banho & Tosa',
    categories: ['Banho & Tosa', 'Cães', 'Gatos'],
    description:
      'Cuidado específico para reduzir a queda de pelos e manter a pelagem limpa, solta e confortável no dia a dia.',
    ctaLabel: 'Consultar horários',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Quero saber sobre o serviço de remoção de excesso de pelos no Banho & Tosa.',
    keywords: ['desembolo', 'pelo', 'queda', 'subpelo', 'pelagem', 'higiene'],
  },
  {
    id: 'consulta-clinica',
    title: 'Consulta Clínica & Prevenção',
    sector: 'Consultório Veterinário',
    categories: ['Veterinário', 'Cães', 'Gatos'],
    description:
      'Atendimento clínico veterinário com acompanhamento preventivo e orientação próxima para a saúde do seu pet.',
    ctaLabel: 'Agendar consulta',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de agendar uma consulta no Consultório Veterinário.',
    keywords: ['veterinario', 'consulta', 'clinica', 'preventivo', 'saude', 'vet'],
  },
  {
    id: 'exames-imagem-eco',
    title: 'Exames de Imagem & Ecocardiograma',
    sector: 'Consultório Veterinário',
    categories: ['Veterinário', 'Cães', 'Gatos'],
    description:
      'Realização de exames de imagem e ecocardiograma no consultório para diagnóstico preciso e acompanhamento seguro.',
    ctaLabel: 'Agendar exame',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de informações e agendamento para Exames de Imagem ou Ecocardiograma veterinário.',
    keywords: ['exame', 'imagem', 'ecocardiograma', 'coracao', 'cardiologia', 'diagnostico'],
  },
  {
    id: 'racoes-petiscos',
    title: 'Rações & Petiscos (ex.: PremieR Cookie)',
    sector: 'Pet Shop',
    categories: ['Cães', 'Gatos', 'Delivery'],
    description:
      'Seleção de rações e petiscos como PremieR Cookie para a rotina alimentar de cães e gatos de diferentes portes e fases.',
    ctaLabel: 'Consultar disponibilidade',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de consultar a disponibilidade de rações e petiscos (como PremieR Cookie).',
    keywords: ['racao', 'racoes', 'petisco', 'premier', 'cookie', 'alimentacao', 'comida'],
  },
  {
    id: 'areias-gatos',
    title: 'Areias Higiênicas para Gatos (ex.: Pipicat)',
    sector: 'Pet Shop · Gatos',
    categories: ['Gatos', 'Delivery'],
    description:
      'Areias sanitárias como Pipicat e itens essenciais para manter a caixa de areia e o ambiente dos felinos sempre limpos.',
    ctaLabel: 'Pedir pelo WhatsApp',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de consultar disponibilidade de areia higiênica para gatos (como Pipicat).',
    keywords: ['areia', 'pipicat', 'gato', 'felino', 'higienica', 'sanitaria'],
  },
  {
    id: 'farmacia-antipulgas',
    title: 'Farmácia Veterinária & Antipulgas (ex.: NexGard)',
    sector: 'Farmácia Veterinária',
    categories: ['Veterinário', 'Cães', 'Gatos', 'Delivery'],
    description:
      'Proteção contra pulgas e carrapatos com opções como NexGard e coleiras antiparasitárias, além da farmácia veterinária da loja.',
    ctaLabel: 'Consultar na farmácia',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Preciso de orientação e disponibilidade na Farmácia Veterinária (antipulgas como NexGard ou coleiras).',
    keywords: ['farmacia', 'remedio', 'antipulgas', 'carrapatos', 'nexgard', 'coleira', 'protecao'],
  },
  {
    id: 'guias-peitorais-acessorios',
    title: 'Guias, Peitorais & Acessórios',
    sector: 'Pet Shop',
    categories: ['Cães', 'Gatos', 'Delivery'],
    description:
      'Guias resistentes, peitorais confortáveis e acessórios selecionados para passeios seguros e bem-estar em casa.',
    ctaLabel: 'Ver opções no WhatsApp',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de ver opções de guias, peitorais e acessórios disponíveis na loja.',
    keywords: ['guia', 'peitoral', 'coleira', 'passeio', 'acessorio', 'brinquedo'],
  },
  {
    id: 'delivery-rotas',
    title: 'Delivery Próprio (Rotas às 12h00 e 19h00)',
    sector: 'Delivery Próprio',
    categories: ['Delivery', 'Cães', 'Gatos'],
    description:
      'Entrega própria de segunda a sábado em duas rotas organizadas (12h00 e 19h00). Confirme disponibilidade e taxa no WhatsApp.',
    ctaLabel: 'Fazer pedido no Delivery',
    whatsappMessage:
      'Olá, Rabitto Pet Store! Gostaria de fazer um pedido pelo Delivery Próprio e confirmar a rota (12h00 ou 19h00) e a taxa para o meu endereço.',
    keywords: ['delivery', 'entrega', 'rota', '12h', '19h', 'taxa', 'guararapes'],
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-banho',
    question: 'Como faço para agendar Banho & Tosa para cães ou gatos?',
    answer:
      'O agendamento é feito diretamente pelo nosso WhatsApp (81) 99849-6814. Basta informar o porte, o tipo de pelagem e o serviço desejado (banho, tosa ou remoção de excesso de pelos) para confirmarmos o melhor horário de segunda a sábado.',
  },
  {
    id: 'faq-vet',
    question: 'Quais atendimentos o Consultório Veterinário oferece?',
    answer:
      'Nosso consultório realiza consultas clínicas, acompanhamento preventivo e exames especializados, incluindo Exames de Imagem e Ecocardiograma. Fale com a equipe no WhatsApp para verificar os horários de atendimento veterinário.',
  },
  {
    id: 'faq-delivery',
    question: 'Como funcionam as rotas do Delivery Próprio?',
    answer:
      'Realizamos entregas próprias de segunda a sábado em duas rotas organizadas: 1ª rota às 12h00 e 2ª rota às 19h00. Os pedidos, a disponibilidade dos itens e a taxa de entrega são confirmados rapidamente pelo WhatsApp.',
  },
  {
    id: 'faq-produtos',
    question: 'O que encontro no Pet Shop e na Farmácia Veterinária?',
    answer:
      'Trabalhamos com rações, petiscos (como PremieR Cookie), areias higiênicas para gatos (como Pipicat), antipulgas e carrapatos (como NexGard e coleiras), além de guias, peitorais, acessórios e itens de farmácia veterinária.',
  },
  {
    id: 'faq-horarios',
    question: 'Qual é o horário de funcionamento e o endereço da loja?',
    answer:
      'Funcionamos de segunda a sábado, das 08:00 às 19:00 (aos domingos estamos fechados). Nossa loja fica na Rua Dr. Fábio Maranhão, 73 – Guararapes, Jaboatão dos Guararapes - PE, CEP 54325-550.',
  },
];
