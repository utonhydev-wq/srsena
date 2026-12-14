export const BUSINESS = {
  brandShort: 'Sr. Sena',
  brandFull: 'Barbearia Sr. Sena',
  owner: 'Miqueas Sena',
  whatsappNumber: '5581985939566',
  whatsappDisplay: '(81) 98593-9566',
  instagramHandle: '@sr._sena_',
  instagramUrl: 'https://www.instagram.com/sr._sena_/',
  street: 'Rua São Bento, 106',
  neighborhood: 'Jardim Jordão',
  cityState: 'Jaboatão dos Guararapes – PE',
  fullAddress: 'Rua São Bento, 106 — Jardim Jordão, Jaboatão dos Guararapes – PE',
  streetViewUrl:
    'https://www.google.com/maps/@-8.1519897,-34.935548,17a,26y,332.22h,78.69t/data=!3m7!1e1!3m5!1sVdEEb0xz0axeheTUX5em5w!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D11.307073264969418%26panoid%3DVdEEb0xz0axeheTUX5em5w%26yaw%3D332.2243470389888!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=-8.1519897,-34.935548',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=-8.1519897,-34.935548&z=17&output=embed',
  logoSrc: '/assets/aistudio/logo_miqueias_5344afb6.jpg',
  timezone: 'America/Sao_Paulo',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: 'corte' | 'barba' | 'kids' | 'combo';
  number: string;
  title: string;
  description: string;
  whatsappMessage: string;
  beamDelay: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'corte',
    number: '01',
    title: 'Corte Masculino',
    description:
      'Tesoura, máquina, social, degradê/fade e transformações completas com acabamento de precisão.',
    whatsappMessage:
      'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar um Corte Masculino.',
    beamDelay: '0s',
  },
  {
    id: 'barba',
    number: '02',
    title: 'Barba & Acabamento',
    description:
      'Alinhamento, contorno limpo e modelagem respeitando o formato do rosto.',
    whatsappMessage:
      'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar Barba & Acabamento.',
    beamDelay: '-2s',
  },
  {
    id: 'kids',
    number: '03',
    title: 'Corte Kids',
    description:
      'Atendimento infantil cuidadoso e tranquilo em ambiente familiar.',
    whatsappMessage:
      'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar um Corte Kids.',
    beamDelay: '-4s',
  },
  {
    id: 'combo',
    number: '04',
    title: 'Combo Corte + Barba',
    description:
      'Visual completo e alinhado em um único atendimento.',
    whatsappMessage:
      'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar o Combo Corte + Barba.',
    beamDelay: '-6s',
  },
];

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  previewTime: number;
}

export const VIDEOS: VideoItem[] = [
  {
    id: 'transformacao',
    title: 'Transformação Completa',
    subtitle: 'Cabelo longo para corte curto na tesoura + barba alinhada.',
    src: '/assets/aistudio/sr._sena__1756067621_3706475274097013958_6935901078_2b051525.mp4',
    previewTime: 2.5,
  },
  {
    id: 'degrade',
    title: 'Degradê & Acabamento',
    subtitle: 'Antes e depois de fade preciso e barba desenhada.',
    src: '/assets/aistudio/sr._sena__1792518986_4012261880250060102_6935901078_cf903e8d.mp4',
    previewTime: 2.0,
  },
  {
    id: 'fluxo',
    title: 'Fluxo Diário na Barbearia',
    subtitle: 'Rotina das 9h às 19h, equipe e o espaço real da Sr. Sena.',
    src: '/assets/aistudio/sr._sena__1795734878_4039235870002695229_6935901078_614af9aa.mp4',
    previewTime: 3.0,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'agendar',
    question: 'Como faço para agendar um horário?',
    answer:
      'O agendamento é feito diretamente pelo WhatsApp (81) 98593-9566. Basta clicar em qualquer botão de agendamento no site, informar o serviço desejado e combinamos o melhor horário disponível.',
  },
  {
    id: 'horarios',
    question: 'Qual o horário de funcionamento, inclusive aos sábados e domingos?',
    answer:
      'Atendemos de segunda a sexta das 09h às 19h, aos sábados das 08h às 19h e aos domingos das 09h às 12h (horário de Brasília).',
  },
  {
    id: 'kids',
    question: 'Vocês atendem crianças (Corte Kids)?',
    answer:
      'Sim. Realizamos Corte Kids com atendimento cuidadoso e tranquilo em um ambiente familiar e acolhedor na Rua São Bento.',
  },
  {
    id: 'localizacao',
    question: 'Onde fica a Barbearia Sr. Sena?',
    answer:
      'Estamos localizados na Rua São Bento, 106 — Jardim Jordão, Jaboatão dos Guararapes – PE. Você pode visualizar a fachada pelo link do Google Street View ou traçar a rota direta no Google Maps aqui no site.',
  },
  {
    id: 'valores',
    question: 'Como consultar os valores dos serviços?',
    answer:
      'Para consultar valores atualizados de Corte Masculino, Barba & Acabamento, Corte Kids ou Combo Corte + Barba, envie uma mensagem diretamente pelo nosso WhatsApp (81) 98593-9566.',
  },
];

export const NAV_LINKS = [
  { label: 'Serviços', href: '#servicos' },
  { label: 'Na Prática', href: '#na-pratica' },
  { label: 'Horários', href: '#horarios' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Dúvidas', href: '#duvidas' },
] as const;
