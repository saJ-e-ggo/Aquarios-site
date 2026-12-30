export const siteConfig = {
  name: 'Loja Aquário',
  shortName: 'Aquário',
  title: 'Loja Aquário — Há 52 anos, vestindo gerações',
  description:
    'Há mais de 52 anos, nossa missão é oferecer produtos de qualidade, conforto e estilo para nossos clientes. A Loja Aquário está sempre pronta para atender você.',
  lang: 'pt-BR',
  url: 'https://lojaaquario.com.br',
  logo: '/logo.svg',
  ogImage: '/og-image.jpg',
  slogan: 'Há 52 anos, vestindo gerações.',
  story:
    'Há mais de 52 anos, nossa missão é oferecer produtos de qualidade, conforto e estilo para nossos clientes. Ao longo dessa trajetória, construímos uma história baseada em confiança, atendimento próximo e compromisso com cada pessoa que escolhe comprar conosco.',
  closingMessage: 'A Loja Aquário está sempre pronta para atender você.',
  contact: {
    whatsappNumber: '5511987102627',
    whatsappMessage: 'Olá! Vim pelo site da Loja Aquário e gostaria de atendimento.',
    whatsappLabel: '(11) 98710-2627',
    instagramHandle: '@lojaaquario',
    instagramUrl: 'https://instagram.com/lojaaquario',
    tiktokHandle: '@lojaaquario',
    tiktokUrl: 'https://tiktok.com/@lojaaquario',
    phone: '(11) 3915-2765',
    email: 'contato@lojaaquario.com.br',
    whatsappGroups: [
      {
        index: '01',
        tag: 'Grupo WhatsApp',
        name: 'Novidades & Lançamentos',
        description: 'Receba em primeira mão as novas peças e coleções que chegam na loja.',
        href: 'https://chat.whatsapp.com/SEU_LINK_GRUPO_1',
        cta: 'Entrar no grupo',
      },
      {
        index: '02',
        tag: 'Grupo WhatsApp',
        name: 'Ofertas Exclusivas',
        description:
          'Condições especiais, promoções relâmpago e oportunidades reservadas ao grupo.',
        href: 'https://chat.whatsapp.com/SEU_LINK_GRUPO_2',
        cta: 'Entrar no grupo',
      },
      {
        index: '03',
        tag: 'Grupo WhatsApp',
        name: 'Vitrine & Atendimento',
        description: 'Looks da semana, tamanhos disponíveis e contato rápido com nossa equipe.',
        href: 'https://chat.whatsapp.com/SEU_LINK_GRUPO_3',
        cta: 'Entrar no grupo',
      },
    ],
  },
  location: {
    address: 'Av. Dr. Sylvio de Campos, 408 — Vila Perus, São Paulo - SP, 05204-000',
    hours: 'Seg a Sáb: 08h às 18h · Domingo: fechado',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Loja+Aqu%C3%A1rio%2C+Av.+Dr.+Sylvio+de+Campos%2C+408%2C+Perus%2C+S%C3%A3o+Paulo',
    embedUrl:
      'https://www.google.com/maps?q=Av.+Dr.+Sylvio+de+Campos%2C+408%2C+Perus%2C+S%C3%A3o+Paulo&output=embed',
  },
  nav: [
    { label: 'Início', href: '/#inicio' },
    { label: 'Contato', href: '/#contato' },
    { label: 'A Loja', href: '/#galeria' },
    { label: 'Localização', href: '/#localizacao' },
    { label: 'História', href: '/#historia' },
  ],
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage ?? siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`;
}
