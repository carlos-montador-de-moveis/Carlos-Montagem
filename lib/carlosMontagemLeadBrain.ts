export const CARLOS_MONTAGEM_WHATSAPP_E164 = '5511954558195';

export type CarlosLeadField =
  | 'serviceType'
  | 'serviceCategory'
  | 'furnitureType'
  | 'furnitureQuantity'
  | 'furnitureCondition'
  | 'microwaveProblem'
  | 'microwaveBrand'
  | 'urgency'
  | 'region'
  | 'address'
  | 'hasElevator'
  | 'hasPhotos'
  | 'name'
  | 'phone'
  | 'notes';

export type CarlosLeadAnswers = Partial<Record<CarlosLeadField, string>>;

export type CarlosLeadChoice = {
  id: string;
  label: string;
  value: string;
  set?: Partial<CarlosLeadAnswers>;
  nextStepId: string;
};

export type CarlosLeadValidationRule = {
  type: 'minLength' | 'phone';
  value?: number;
  message: string;
};

export type CarlosLeadBaseStep = {
  id: string;
  question: string;
  helpText?: string;
};

export type CarlosLeadChoiceStep = CarlosLeadBaseStep & {
  type: 'choice';
  field?: CarlosLeadField;
  choices: CarlosLeadChoice[];
};

export type CarlosLeadTextStep = CarlosLeadBaseStep & {
  type: 'text';
  field: CarlosLeadField;
  placeholder: string;
  nextStepId: string;
  allowSkip?: boolean;
  skipLabel?: string;
  validations?: CarlosLeadValidationRule[];
};

export type CarlosLeadSummaryStep = CarlosLeadBaseStep & {
  type: 'summary';
  nextStepId: string;
};

export type CarlosLeadTerminalStep = CarlosLeadBaseStep & {
  type: 'terminal';
};

export type CarlosLeadStep =
  | CarlosLeadChoiceStep
  | CarlosLeadTextStep
  | CarlosLeadSummaryStep
  | CarlosLeadTerminalStep;

export type CarlosLeadProfile = 'hot' | 'warm' | 'cold';

export type CarlosLeadSummaryItem = {
  field: CarlosLeadField;
  label: string;
};

export type CarlosMontagemLeadBrain = {
  meta: {
    project: string;
    owner: string;
    businessType: string;
    whatsappE164: string;
    supportedRegions: string[];
    goals: string[];
  };
  startStepId: string;
  summaryOrder: CarlosLeadSummaryItem[];
  steps: Record<string, CarlosLeadStep>;
};

export const carlosMontagemLeadBrain: CarlosMontagemLeadBrain = {
  meta: {
    project: 'CarlosMontagem-main',
    owner: 'Carlos Montagem',
    businessType: 'Serviços de montagem de móveis e reparo de micro-ondas',
    whatsappE164: CARLOS_MONTAGEM_WHATSAPP_E164,
    supportedRegions: ['São Paulo', 'Grande São Paulo'],
    goals: [
      'fazer triagem rápida do cliente',
      'coletar dados mínimos do atendimento',
      'priorizar leads prontos para orçamento',
      'encaminhar tudo pronto para o WhatsApp'
    ]
  },
  startStepId: 'welcome',
  summaryOrder: [
    { field: 'serviceType', label: 'Serviço' },
    { field: 'serviceCategory', label: 'Categoria' },
    { field: 'furnitureType', label: 'Móvel / item' },
    { field: 'furnitureQuantity', label: 'Quantidade' },
    { field: 'furnitureCondition', label: 'Estado do móvel' },
    { field: 'microwaveProblem', label: 'Problema do micro-ondas' },
    { field: 'microwaveBrand', label: 'Marca do micro-ondas' },
    { field: 'urgency', label: 'Prazo' },
    { field: 'region', label: 'Região' },
    { field: 'address', label: 'Endereço' },
    { field: 'hasElevator', label: 'Prédio com elevador' },
    { field: 'hasPhotos', label: 'Pode enviar fotos' },
    { field: 'name', label: 'Nome' },
    { field: 'phone', label: 'Telefone / WhatsApp' },
    { field: 'notes', label: 'Observações' }
  ],
  steps: {
    welcome: {
      id: 'welcome',
      type: 'choice',
      question:
        'Olá! Vou fazer uma triagem rápida para agilizar seu atendimento. Qual serviço você precisa?',
      field: 'serviceType',
      choices: [
        {
          id: 'service-furniture',
          label: 'Montagem de móveis',
          value: 'Montagem de móveis',
          set: {
            serviceType: 'Montagem de móveis',
            serviceCategory: 'Móveis'
          },
          nextStepId: 'furnitureType'
        },
        {
          id: 'service-microwave',
          label: 'Reparo de micro-ondas',
          value: 'Reparo de micro-ondas',
          set: {
            serviceType: 'Reparo de micro-ondas',
            serviceCategory: 'Eletrodoméstico'
          },
          nextStepId: 'microwaveProblem'
        },
        {
          id: 'service-unsure',
          label: 'Ainda não sei, quero explicar',
          value: 'Atendimento a confirmar',
          set: {
            serviceType: 'Atendimento a confirmar',
            serviceCategory: 'A confirmar'
          },
          nextStepId: 'notesEarly'
        }
      ]
    },
    furnitureType: {
      id: 'furnitureType',
      type: 'choice',
      question: 'Qual tipo de móvel você precisa montar?',
      field: 'furnitureType',
      choices: [
        {
          id: 'furniture-wardrobe',
          label: 'Guarda-roupa',
          value: 'Guarda-roupa',
          nextStepId: 'furnitureQuantity'
        },
        {
          id: 'furniture-kitchen',
          label: 'Armário / cozinha',
          value: 'Armário / cozinha',
          nextStepId: 'furnitureQuantity'
        },
        {
          id: 'furniture-rack',
          label: 'Rack / painel',
          value: 'Rack / painel',
          nextStepId: 'furnitureQuantity'
        },
        {
          id: 'furniture-bed',
          label: 'Cama / beliche',
          value: 'Cama / beliche',
          nextStepId: 'furnitureQuantity'
        },
        {
          id: 'furniture-office',
          label: 'Mesa / escritório',
          value: 'Mesa / escritório',
          nextStepId: 'furnitureQuantity'
        },
        {
          id: 'furniture-other',
          label: 'Outro móvel',
          value: 'Outro móvel',
          nextStepId: 'furnitureTypeOther'
        }
      ]
    },
    furnitureTypeOther: {
      id: 'furnitureTypeOther',
      type: 'text',
      question: 'Qual é o móvel?',
      field: 'furnitureType',
      placeholder: 'Ex: cômoda, escrivaninha, estante',
      nextStepId: 'furnitureQuantity',
      validations: [{ type: 'minLength', value: 3, message: 'Informe qual é o móvel.' }]
    },
    furnitureQuantity: {
      id: 'furnitureQuantity',
      type: 'choice',
      question: 'Quantos itens precisam ser montados?',
      field: 'furnitureQuantity',
      choices: [
        { id: 'qty-1', label: '1 item', value: '1 item', nextStepId: 'furnitureCondition' },
        { id: 'qty-2-3', label: '2 a 3 itens', value: '2 a 3 itens', nextStepId: 'furnitureCondition' },
        { id: 'qty-4plus', label: '4 ou mais itens', value: '4 ou mais itens', nextStepId: 'furnitureCondition' },
        { id: 'qty-unsure', label: 'Ainda vou confirmar', value: 'Quantidade a confirmar', nextStepId: 'furnitureCondition' }
      ]
    },
    furnitureCondition: {
      id: 'furnitureCondition',
      type: 'choice',
      question: 'Como está o material hoje?',
      field: 'furnitureCondition',
      choices: [
        {
          id: 'condition-boxed',
          label: 'Novo na caixa',
          value: 'Novo na caixa',
          nextStepId: 'urgency'
        },
        {
          id: 'condition-opened',
          label: 'Já aberto, mas completo',
          value: 'Já aberto, mas completo',
          nextStepId: 'urgency'
        },
        {
          id: 'condition-remount',
          label: 'Desmontagem / remontagem',
          value: 'Desmontagem / remontagem',
          nextStepId: 'urgency'
        },
        {
          id: 'condition-repair',
          label: 'Precisa ajuste / reparo',
          value: 'Precisa ajuste / reparo',
          nextStepId: 'urgency'
        }
      ]
    },
    microwaveProblem: {
      id: 'microwaveProblem',
      type: 'choice',
      question: 'Qual problema melhor descreve o micro-ondas?',
      field: 'microwaveProblem',
      choices: [
        {
          id: 'mw-no-heat',
          label: 'Liga, mas não esquenta',
          value: 'Liga, mas não esquenta',
          nextStepId: 'microwaveBrand'
        },
        {
          id: 'mw-no-power',
          label: 'Não liga',
          value: 'Não liga',
          nextStepId: 'microwaveBrand'
        },
        {
          id: 'mw-sparking',
          label: 'Faísca / cheiro / barulho estranho',
          value: 'Faísca / cheiro / barulho estranho',
          nextStepId: 'microwaveBrand'
        },
        {
          id: 'mw-plate',
          label: 'Prato não gira / mau funcionamento',
          value: 'Prato não gira / mau funcionamento',
          nextStepId: 'microwaveBrand'
        },
        {
          id: 'mw-other',
          label: 'Outro problema',
          value: 'Outro problema',
          nextStepId: 'microwaveProblemOther'
        }
      ]
    },
    microwaveProblemOther: {
      id: 'microwaveProblemOther',
      type: 'text',
      question: 'Descreva o problema do micro-ondas.',
      field: 'microwaveProblem',
      placeholder: 'Ex: desliga sozinho, painel falhando, porta com problema',
      nextStepId: 'microwaveBrand',
      validations: [{ type: 'minLength', value: 5, message: 'Descreva o problema.' }]
    },
    microwaveBrand: {
      id: 'microwaveBrand',
      type: 'text',
      question: 'Qual é a marca do micro-ondas?',
      field: 'microwaveBrand',
      placeholder: 'Ex: Electrolux, Brastemp, LG, Panasonic',
      nextStepId: 'urgency',
      allowSkip: true,
      skipLabel: 'Não sei a marca',
      validations: [{ type: 'minLength', value: 2, message: 'Informe a marca ou pule.' }]
    },
    notesEarly: {
      id: 'notesEarly',
      type: 'text',
      question: 'Me explique rapidamente o que você precisa.',
      field: 'notes',
      placeholder: 'Ex: preciso montar 2 móveis e ver um micro-ondas',
      nextStepId: 'urgency',
      validations: [{ type: 'minLength', value: 5, message: 'Explique resumidamente o serviço.' }]
    },
    urgency: {
      id: 'urgency',
      type: 'choice',
      question: 'Qual é o prazo do seu atendimento?',
      field: 'urgency',
      choices: [
        { id: 'urgency-today', label: 'Urgente / hoje', value: 'Urgente / hoje', nextStepId: 'region' },
        { id: 'urgency-week', label: 'Esta semana', value: 'Esta semana', nextStepId: 'region' },
        { id: 'urgency-month', label: 'Nos próximos dias', value: 'Nos próximos dias', nextStepId: 'region' },
        { id: 'urgency-budget', label: 'Só pesquisando orçamento', value: 'Só pesquisando orçamento', nextStepId: 'region' }
      ]
    },
    region: {
      id: 'region',
      type: 'choice',
      question: 'Onde será o atendimento?',
      field: 'region',
      choices: [
        { id: 'region-sp', label: 'São Paulo capital', value: 'São Paulo capital', nextStepId: 'address' },
        { id: 'region-gsp', label: 'Grande São Paulo', value: 'Grande São Paulo', nextStepId: 'address' },
        { id: 'region-other', label: 'Outra região', value: 'Outra região', nextStepId: 'address' }
      ]
    },
    address: {
      id: 'address',
      type: 'text',
      question: 'Informe bairro e endereço resumido do local.',
      helpText: 'Pode ser rua + bairro. Não precisa mandar tudo detalhado agora.',
      field: 'address',
      placeholder: 'Ex: Capão Redondo, Rua Exemplo, 123',
      nextStepId: 'hasElevator',
      validations: [{ type: 'minLength', value: 5, message: 'Informe o local do atendimento.' }]
    },
    hasElevator: {
      id: 'hasElevator',
      type: 'choice',
      question: 'O local fica em prédio com elevador?',
      field: 'hasElevator',
      choices: [
        { id: 'elevator-yes', label: 'Sim', value: 'Sim', nextStepId: 'hasPhotos' },
        { id: 'elevator-no', label: 'Não', value: 'Não', nextStepId: 'hasPhotos' },
        { id: 'elevator-na', label: 'Não se aplica', value: 'Não se aplica', nextStepId: 'hasPhotos' }
      ]
    },
    hasPhotos: {
      id: 'hasPhotos',
      type: 'choice',
      question: 'Você consegue enviar fotos do item ou do problema?',
      field: 'hasPhotos',
      choices: [
        { id: 'photos-yes', label: 'Sim, consigo enviar', value: 'Sim, consigo enviar', nextStepId: 'name' },
        { id: 'photos-no', label: 'Não no momento', value: 'Não no momento', nextStepId: 'name' }
      ]
    },
    name: {
      id: 'name',
      type: 'text',
      question: 'Qual é o seu nome?',
      field: 'name',
      placeholder: 'Digite seu nome',
      nextStepId: 'phone',
      validations: [{ type: 'minLength', value: 2, message: 'Informe seu nome.' }]
    },
    phone: {
      id: 'phone',
      type: 'text',
      question: 'Qual é seu telefone / WhatsApp para retorno?',
      field: 'phone',
      placeholder: '(11) 99999-9999',
      nextStepId: 'notes',
      validations: [{ type: 'phone', message: 'Informe um telefone válido.' }]
    },
    notes: {
      id: 'notes',
      type: 'text',
      question: 'Quer acrescentar mais algum detalhe?',
      field: 'notes',
      placeholder: 'Ex: melhor horário, marca do móvel, modelo, observações',
      nextStepId: 'summary',
      allowSkip: true,
      skipLabel: 'Não, continuar',
      validations: [{ type: 'minLength', value: 3, message: 'Digite um detalhe ou pule.' }]
    },
    summary: {
      id: 'summary',
      type: 'summary',
      question: 'Perfeito. Este é o resumo da sua solicitação:',
      nextStepId: 'redirect'
    },
    redirect: {
      id: 'redirect',
      type: 'terminal',
      question: 'Tudo certo. Agora é só enviar para o WhatsApp para continuar o atendimento.'
    }
  }
};

export function validateCarlosLeadField(
  value: string,
  validations?: CarlosLeadValidationRule[]
): string | null {
  if (!validations?.length) {
    return null;
  }

  for (const rule of validations) {
    if (rule.type === 'minLength') {
      const min = rule.value ?? 1;
      if (value.trim().length < min) {
        return rule.message;
      }
    }

    if (rule.type === 'phone') {
      const digits = value.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 11) {
        return rule.message;
      }
    }
  }

  return null;
}

export function formatCarlosLeadPhone(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);

  if (digits.length <= 10) {
    return digits.replace(/(\d{0,2})(\d{0,4})(\d{0,4})/, (_, a, b, c) => {
      const p1 = a ? `(${a}` : '';
      const p2 = a.length === 2 ? ') ' : '';
      const p3 = b || '';
      const p4 = c ? `-${c}` : '';
      return `${p1}${p2}${p3}${p4}`.trim();
    });
  }

  return digits.replace(/(\d{0,2})(\d{0,5})(\d{0,4})/, (_, a, b, c) => {
    const p1 = a ? `(${a}` : '';
    const p2 = a.length === 2 ? ') ' : '';
    const p3 = b || '';
    const p4 = c ? `-${c}` : '';
    return `${p1}${p2}${p3}${p4}`.trim();
  });
}

export function buildCarlosLeadSummary(
  answers: CarlosLeadAnswers,
  brain: CarlosMontagemLeadBrain = carlosMontagemLeadBrain
): Array<{ label: string; value: string }> {
  return brain.summaryOrder
    .map(({ field, label }) => ({ label, value: answers[field]?.trim() ?? '' }))
    .filter((item) => item.value.length > 0);
}

export function detectCarlosLeadProfile(answers: CarlosLeadAnswers): CarlosLeadProfile {
  const urgency = answers.urgency ?? '';
  const hasPhone = Boolean(answers.phone?.trim());
  const hasAddress = Boolean(answers.address?.trim());
  const hasPhotos = answers.hasPhotos === 'Sim, consigo enviar';
  const decisiveUrgency = urgency === 'Urgente / hoje' || urgency === 'Esta semana';

  if (hasPhone && hasAddress && hasPhotos && decisiveUrgency) {
    return 'hot';
  }

  if (hasPhone && hasAddress) {
    return 'warm';
  }

  return 'cold';
}

export function getCarlosLeadProfileLabel(profile: CarlosLeadProfile): string {
  if (profile === 'hot') return 'Lead quente';
  if (profile === 'warm') return 'Lead morno';
  return 'Lead frio';
}

export function buildCarlosMontagemWhatsAppMessage(
  answers: CarlosLeadAnswers,
  brain: CarlosMontagemLeadBrain = carlosMontagemLeadBrain
): string {
  const profile = detectCarlosLeadProfile(answers);
  const profileLabel = getCarlosLeadProfileLabel(profile);
  const summaryLines = buildCarlosLeadSummary(answers, brain)
    .map((item) => `${item.label}: ${item.value}`);

  return [
    '🛠️ *NOVO LEAD - SITE CARLOS MONTAGEM*',
    '',
    `Classificação: ${profileLabel}`,
    '',
    ...summaryLines,
    '',
    'Origem: Bot de triagem do site'
  ].join('\n');
}

export function buildCarlosMontagemWhatsAppUrl(
  answers: CarlosLeadAnswers,
  brain: CarlosMontagemLeadBrain = carlosMontagemLeadBrain
): string {
  const message = buildCarlosMontagemWhatsAppMessage(answers, brain);
  return `https://wa.me/${brain.meta.whatsappE164}?text=${encodeURIComponent(message)}`;
}
