export const siteConfig = {
  name: 'Aquarios',
  title: 'Aquarios — Landing Page',
  description: 'Descrição principal do seu negócio para SEO e compartilhamento.',
  lang: 'pt-BR',
  url: 'https://seusite.com.br',
  ogImage: '/og-image.jpg',
  contact: {
    email: 'contato@seusite.com.br',
    whatsapp: '5500000000000',
  },
  nav: [
    { label: 'Início', href: '#inicio' },
    { label: 'Serviços', href: '#servicos' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contato', href: '#contato' },
  ],
} as const;
