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
    whatsappNumber: '5500000000000',
    whatsappMessage: 'Olá! Vim pelo site da Loja Aquário e gostaria de atendimento.',
    whatsappLabel: '(00) 00000-0000',
    instagramHandle: '@lojaaquario',
    instagramUrl: 'https://instagram.com/lojaaquario',
    phone: '(00) 0000-0000',
    email: 'contato@lojaaquario.com.br',
  },
  location: {
    address: 'Rua Exemplo, 123 — Centro, Cidade - UF',
    hours: 'Seg a Sex: 09h às 18h · Sáb: 09h às 13h',
    mapsUrl: 'https://maps.google.com/?q=Loja+Aquario',
    embedUrl: '',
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
