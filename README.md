# CarlosMontagem Web App

Landing page mobile-first focada em conversão para atendimento via WhatsApp, com fluxo guiado por chat, formulário manual alternativo e conteúdo dinâmico vindo do Supabase.

## Visão geral

O projeto foi construído para captar leads com o menor atrito possível.
A jornada principal é:

1. usuário entra na landing
2. escolhe iniciar pelo assistente ou formulário manual
3. informa os dados principais do atendimento
4. recebe uma triagem resumida
5. é redirecionado para o WhatsApp com a mensagem já organizada

## Stack

- React 19
- Vite 7
- TypeScript
- Tailwind CSS
- Framer Motion
- Radix UI / shadcn-ui
- Supabase JS
- React Hook Form
- Lucide React

## Principais funcionalidades

- landing page responsiva com foco em mobile first
- CTA fixo para conversão em telas menores
- chat guiado com fluxo step-by-step
- barra de progresso no atendimento
- resumo final antes do redirecionamento
- formulário manual como alternativa ao chat
- consulta de CEP via ViaCEP
- catálogo de serviços dinâmico
- portfólio dinâmico
- integração com WhatsApp

## Fluxo principal

### Assistente guiado

O assistente usa uma máquina de estados definida em `src/lib/leadBrain.ts`.
Cada etapa controla:

- pergunta exibida
- tipo da etapa
- validação
- próxima etapa
- montagem do resumo final

Componente principal:

- `src/components/ConversationWizard.tsx`

Contexto global do wizard:

- `src/lib/WizardContext.tsx`

### Formulário manual

O formulário manual permite captar os mesmos dados essenciais sem usar o chat.
Também serve como caminho alternativo para usuários que preferem preencher tudo diretamente.

Componente principal:

- `src/components/ContactForm.tsx`

## Estrutura principal

```text
src/
├── components/
│   ├── ContactForm.tsx
│   ├── ConversationWizard.tsx
│   ├── FAQ.tsx
│   ├── Features.tsx
│   ├── Footer.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── HowItWorks.tsx
│   ├── LocationMap.tsx
│   ├── MicrowaveService.tsx
│   ├── MobileStickyCTA.tsx
│   ├── Portfolio.tsx
│   ├── Services.tsx
│   ├── Testimonials.tsx
│   ├── WhatsAppButton.tsx
│   └── ui/
├── hooks/
│   └── use-mobile.ts
├── lib/
│   ├── contact.ts
│   ├── leadBrain.ts
│   ├── supabaseClient.ts
│   ├── utils.ts
│   └── WizardContext.tsx
├── App.tsx
├── index.css
└── main.tsx
```

## Conteúdo dinâmico

O projeto consome conteúdo do Supabase para renderizar:

- `services`
- `portfolio_items`

Arquivo responsável pela conexão:

- `src/lib/supabaseClient.ts`

## Configuração local

### 1. Instalar dependências

```bash
npm install
```

### 2. Rodar em desenvolvimento

```bash
npm run dev
```

### 3. Gerar build de produção

```bash
npm run build
```

### 4. Pré-visualizar build local

```bash
npm run preview
```

## Scripts disponíveis

```json
{
  "dev": "vite",
  "build": "tsc -b && vite build",
  "lint": "eslint .",
  "preview": "vite preview"
}
```

## Configurações importantes

### WhatsApp

A lógica de montagem do link e da mensagem final fica em:

- `src/lib/contact.ts`
- `src/lib/leadBrain.ts`

Sempre que alterar:

- número de destino
- estrutura da mensagem
- campos obrigatórios
- ordem da triagem

revise esses dois arquivos.

### Mobile first

O projeto foi pensado para priorizar a experiência em telas pequenas.
Se for ajustar layout, valide principalmente:

- header
- hero
- sticky CTA
- conversation wizard
- formulário manual
- espaçamento vertical entre seções

### Chat / Wizard

Para não quebrar o fluxo:

- preserve os `stepId`
- mantenha coerência entre `nextStepId`
- não adicione campos sem atualizar os tipos do `leadBrain`
- valide qualquer mudança no resumo final e no redirecionamento

## Padrão visual

O projeto segue uma estética baseada em:

- `slate` como base
- `amber` como cor principal de destaque
- blocos com contraste forte
- tipografia com hierarquia visual clara
- animações leves com Framer Motion

## Checklist antes de publicar

- [ ] validar fluxo completo do chat no mobile
- [ ] validar CTA fixo em telas pequenas
- [ ] validar formulário manual
- [ ] validar consulta de CEP
- [ ] validar carregamento de serviços e portfólio
- [ ] validar mensagem final do WhatsApp
- [ ] validar `npm run build`

## Observações

- o bundle atual contém o frontend principal
- referências a `/admin` podem existir na navegação, mas o painel administrativo não faz parte deste bundle atual
- a integração com Supabase deve ser validada no ambiente real antes da publicação

## Licença

Uso privado.