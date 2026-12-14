import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { getBusinessStatus } from './hours';

export interface AssistantAction {
  label: string;
  href: string;
  variant: 'whatsapp' | 'secondary';
}

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
}

export function normalizeText(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function includesAny(text: string, terms: string[]): boolean {
  return terms.some((term) => text.includes(term));
}

export function getAssistantReply(rawInput: string, now: Date = new Date()): AssistantReply {
  const normalized = normalizeText(rawInput);
  const status = getBusinessStatus(now);

  if (!normalized) {
    return {
      text: 'Olá! Como posso ajudar você hoje? Você pode perguntar sobre horários, serviços, localização ou agendamento.',
    };
  }

  // Price / values inquiry — never invent prices
  if (
    includesAny(normalized, [
      'preco',
      'valor',
      'quanto custa',
      'quanto e',
      'tabela',
      'orcamento',
      'caro',
      'barato',
      'pix',
      'cartao',
      'pagamento',
    ])
  ) {
    return {
      text: 'Os valores atualizados são informados diretamente pelo WhatsApp da Barbearia Sr. Sena. Envie uma mensagem para consultar e já garantir seu horário.',
      actions: [
        {
          label: 'Consultar valores no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de consultar os valores dos serviços e disponibilidade de horários.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Kids
  if (
    includesAny(normalized, [
      'kids',
      'infantil',
      'crianca',
      'filho',
      'menino',
      'pequeno',
    ])
  ) {
    return {
      text: 'Sim! Fazemos Corte Kids com atendimento infantil cuidadoso e tranquilo em ambiente familiar. Quer agendar um horário pelo WhatsApp?',
      actions: [
        {
          label: 'Agendar Corte Kids',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar um Corte Kids.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Combo
  if (
    includesAny(normalized, [
      'combo',
      'corte e barba',
      'corte barba',
      'completo',
      'pacote',
    ])
  ) {
    return {
      text: 'O Combo Corte + Barba entrega o visual completo e alinhado em um único atendimento. Clique abaixo para consultar horários disponíveis com o Miqueas Sena.',
      actions: [
        {
          label: 'Agendar Combo Corte + Barba',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar o Combo Corte + Barba.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Specific service: Beard
  if (includesAny(normalized, ['barba', 'bigode', 'contorno', 'navalha'])) {
    return {
      text: 'Em Barba & Acabamento fazemos alinhamento, contorno limpo e modelagem respeitando o formato do rosto. Também oferecemos o Combo Corte + Barba.',
      actions: [
        {
          label: 'Agendar Barba no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de consultar horários e agendar Barba & Acabamento.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Hours / open status
  if (
    includesAny(normalized, [
      'horario',
      'hora',
      'aberto',
      'abre',
      'fecha',
      'funcionamento',
      'sabado',
      'domingo',
      'segunda',
      'hoje',
      'agora',
    ])
  ) {
    return {
      text: `${status.detailLabel}.\n\nHorário de funcionamento:\n• Segunda a sexta: 09h às 19h\n• Sábado: 08h às 19h\n• Domingo: 09h às 12h`,
      actions: [
        {
          label: 'Agendar pelo WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de verificar um horário disponível para atendimento.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Location / address / Street View
  if (
    includesAny(normalized, [
      'localizacao',
      'endereco',
      'onde fica',
      'onde e',
      'mapa',
      'street view',
      'rota',
      'chegar',
      'jardim jordao',
      'jaboatao',
      'rua',
      'tour',
    ])
  ) {
    return {
      text: `Ficamos na ${BUSINESS.fullAddress}. Você pode ver a frente da barbearia no Street View ou abrir a rota no Google Maps:`,
      actions: [
        {
          label: 'Ver no Google Street View',
          href: BUSINESS.streetViewUrl,
          variant: 'secondary',
        },
        {
          label: 'Abrir rotas no Google Maps',
          href: BUSINESS.mapsDirectionsUrl,
          variant: 'secondary',
        },
      ],
    };
  }

  // Instagram / social media / portfolio
  if (includesAny(normalized, ['instagram', 'insta', 'foto', 'video', 'rede', 'perfil'])) {
    return {
      text: `Acompanhe transformações, cortes e a rotina da barbearia no Instagram oficial ${BUSINESS.instagramHandle}.`,
      actions: [
        {
          label: 'Abrir Instagram @sr._sena_',
          href: BUSINESS.instagramUrl,
          variant: 'secondary',
        },
      ],
    };
  }

  // Services overview
  if (
    includesAny(normalized, [
      'servico',
      'corte',
      'degrade',
      'fade',
      'tesoura',
      'maquina',
      'social',
      'transformacao',
      'fazem',
    ])
  ) {
    return {
      text: 'Nossos serviços na Barbearia Sr. Sena:\n• Corte Masculino (tesoura, máquina, social, degradê/fade e transformações)\n• Barba & Acabamento\n• Corte Kids\n• Combo Corte + Barba\n\nPara consultar valores e horários, fale direto no WhatsApp:',
      actions: [
        {
          label: 'Agendar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de saber mais sobre os serviços e agendar meu horário.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Booking / WhatsApp / contact
  if (
    includesAny(normalized, [
      'agendar',
      'marcar',
      'agenda',
      'whatsapp',
      'zap',
      'telefone',
      'contato',
      'falar',
      'miqueas',
      'reservar',
    ])
  ) {
    return {
      text: `O agendamento é rápido e direto pelo WhatsApp ${BUSINESS.whatsappDisplay}. ${status.detailLabel}. Clique abaixo para enviar sua mensagem pronta:`,
      actions: [
        {
          label: 'Agendar no WhatsApp',
          href: buildWhatsAppUrl(
            'Olá, Barbearia Sr. Sena! Gostaria de agendar um horário.'
          ),
          variant: 'whatsapp',
        },
      ],
    };
  }

  // Greetings
  if (
    includesAny(normalized, [
      'oi',
      'ola',
      'bom dia',
      'boa tarde',
      'boa noite',
      'salve',
      'e ai',
      'tudo bem',
    ])
  ) {
    return {
      text: `Olá! Bem-vindo à Barbearia Sr. Sena. No momento estamos com status: ${status.detailLabel}. Escolha uma opção abaixo ou digite sua dúvida!`,
    };
  }

  // Helpful fallback
  return {
    text: `Posso te ajudar com horários (${status.shortLabel.toLowerCase()} agora), serviços, endereço em Jardim Jordão ou agendamento direto com o Miqueas Sena pelo WhatsApp ${BUSINESS.whatsappDisplay}.`,
    actions: [
      {
        label: 'Falar no WhatsApp',
        href: buildWhatsAppUrl(
          `Olá, Barbearia Sr. Sena! Tenho uma dúvida: ${rawInput.trim()}`
        ),
        variant: 'whatsapp',
      },
    ],
  };
}
