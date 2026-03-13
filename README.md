`````markdown
# Master-Montagem 🛠️

Solução de alta performance para gestão e apresentação de serviços de montagem de móveis e reparos residenciais. Projeto desenvolvido com foco em conversão (SEO Local) e integridade de dados.

## 🏗️ Arquitetura e Tech Stack

- **Frontend:** React + TypeScript (Strict Mode).
- **Build Tool:** Vite.
- **Backend/Database:** Supabase (PostgreSQL).
- **Styling:** Tailwind CSS (inferido via estrutura de componentes).
- **Gestão de Leads:** Sistema customizado de tracking em `lib/leadTracker.ts`.

## 📁 Estrutura do Projeto

```text
src/
├── components/          # Componentes de UI modulares e reutilizáveis
│   ├── ContactForm.tsx  # Captura de leads e integração com WhatsApp
│   ├── Header.tsx       # Navegação e identidade visual
│   ├── Hero.tsx         # Seção principal com foco em conversão (CTA)
│   ├── Services.tsx     # Listagem dinâmica de especialidades
│   ├── Portfolio.tsx    # Exibição de trabalhos realizados
│   └── Testimonials.tsx # Prova social e avaliações de clientes
├── lib/                 # Lógica de infraestrutura e serviços externos
│   ├── leadTracker.ts   # Rastreamento de conversões e métricas
│   └── supabaseClient.ts # Configuração e conexão com o banco de dados
├── pages/               # Views principais da aplicação
│   ├── LandingPage.tsx  # Página principal otimizada para SEO
│   ├── AdminDashboard.tsx # Gestão interna de leads e serviços
│   └── AuthPage.tsx     # Autenticação de usuários/administrador
└── root/                # Configurações de build e tipos (TS)

```

## 🛠️ Configuração e Instalação

1. **Clonar o repositório:**
```bash
git clone [https://github.com/carlos-montador-de-moveis/master-montagem.git](https://github.com/carlos-montador-de-moveis/master-montagem.git)

```


2. **Instalar dependências:**
```bash
npm install

```


3. **Configuração de Variáveis de Ambiente:**
Crie um arquivo `.env` na raiz e configure as chaves do Supabase:
```env
VITE_SUPABASE_URL=seu_url
VITE_SUPABASE_ANON_KEY=sua_chave_anon

```


4. **Banco de Dados:**
Execute os scripts localizados na raiz (`supabase_schema.sql` e `supabase_storage_schema.sql`) no editor SQL do seu projeto Supabase para estruturar as tabelas e o bucket de imagens.
5. **Rodar em desenvolvimento:**
```bash
npm run dev

```



## 🛡️ Architecture Guardrails (Strict Policy)

* **TypeScript:** Uso obrigatório de interfaces. Proibido `any`.
* **SOLID:** Componentes devem possuir responsabilidade única.
* **Performance:** Memoização de componentes pesados e otimização de imagens no storage.
* **Segurança:** Regras de RLS (Row Level Security) ativas no Supabase para proteção do dashboard.

---

**Status do Projeto:** Em desenvolvimento ativo para otimização de conversão na Grande SP.

```

O arquivo foi estruturado para refletir a separação de interesses (SOC) que você aplica em seus projetos. Deseja que eu realize o commit deste arquivo diretamente no seu GitHub?

`````
