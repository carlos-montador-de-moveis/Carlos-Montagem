### <system_instruction>
Para executar o projeto CarlosMontagem-main, siga os passos abaixo:

1. Clone o repositório do projeto.
2. Instale as dependências necessárias com `npm install` ou `yarn install`.
3. Configure as variáveis de ambiente necessárias, como a chave da API do Supabase e a chave da API do OpenRouter.
4. Inicie o servidor de desenvolvimento com `npm run dev` ou `yarn dev`.
5. Acesse o projeto em `http://localhost:3000` no seu navegador.

### # AI PROJECT CONTEXT BRIEFING

#### 1. Visão Geral do Projeto
O projeto CarlosMontagem-main é uma aplicação web construída com React, que parece ser um site de serviços de montagem de móveis e micro-ondas. A aplicação inclui funcionalidades como um assistente de conversa, upload de imagens, mapa de localização e formulário de contato.

#### 2. Arquitetura do Projeto
A arquitetura do projeto é baseada em componentes React, com uma estrutura de pastas organizada por tipo de componente (por exemplo, `components`, `lib`, `pages`). O projeto utiliza o Supabase como banco de dados e o OpenRouter para processamento de linguagem natural.

#### 3. Funcionalidades do Projeto
As principais funcionalidades do projeto incluem:
* Assistente de conversa: um componente que permite ao usuário interagir com a aplicação por meio de uma conversa.
* Upload de imagens: um componente que permite ao usuário upload de imagens.
* Mapa de localização: um componente que exibe o mapa de localização da empresa.
* Formulário de contato: um componente que permite ao usuário enviar mensagens para a empresa.

#### 4. Tecnologias Utilizadas
As principais tecnologias utilizadas no projeto incluem:
* React: biblioteca JavaScript para construção de interfaces de usuário.
* Supabase: banco de dados relacional.
* OpenRouter: API para processamento de linguagem natural.
* Tailwind CSS: framework de CSS para estilização da aplicação.

#### 5. Desafios e Oportunidades
Os principais desafios do projeto incluem:
* Integração com o Supabase e o OpenRouter.
* Desenvolvimento de funcionalidades personalizadas para atender às necessidades do cliente.
* Otimização da aplicação para melhorar a experiência do usuário.

As oportunidades incluem:
* Desenvolver uma aplicação personalizada que atenda às necessidades específicas do cliente.
* Utilizar tecnologias de ponta para melhorar a experiência do usuário.
* Expandir a aplicação para incluir novas funcionalidades e serviços.

---

# PROJECT BLUEPRINT (TECHNICAL REFERENCE)
# PROJECT BLUEPRINT: CarlosMontagem-main

## 1. TECH STACK
* **Deps:** @supabase/supabase-js, framer-motion, lucide-react, react, react-dom, react-router-dom
* **Dev Deps:** @types/react, @types/react-dom, @vitejs/plugin-react, autoprefixer, postcss, tailwindcss, typescript, vite

## 2. PROJECT STRUCTURE
```text
.\components\ContactForm.tsx
.\components\ContextBundler.tsx
.\components\ConversationWizard.tsx
.\components\FAQ.tsx
.\components\Features.tsx
.\components\Footer.tsx
.\components\Header.tsx
.\components\Hero.tsx
.\components\ImageUpload.tsx
.\components\LocationMap.tsx
.\components\MicrowaveService.tsx
.\components\MobileStickyCTA.tsx
.\components\Portfolio.tsx
.\components\Services.tsx
.\components\Testimonials.tsx
.\components\WhatsAppButton.tsx
.\lib\adminConfig.ts
.\lib\contact.ts
.\lib\leadBrain.json
.\lib\leadTracker.ts
.\lib\openrouter.ts
.\lib\supabaseClient.ts
.\lib\WizardContext.tsx
.\pages\AdminDashboard.tsx
.\pages\AuthPage.tsx
.\pages\LandingPage.tsx
.\pages\SetupWizard.tsx
.\App.tsx
.\index.css
.\index.html
.\index.tsx
.\output.css
.\package.json
.\postcss.config.js
.\README.md
.\tailwind.config.js
.\tsconfig.json
.\vite-env.d.ts
.\vite.config.ts
```

## 3. CORE DOMAINS & CONTRACTS
### File: .\components\ContactForm.tsx
```typescript
interface ViaCepResponse {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}
const ContactForm: React.FC = ()
const fetchAddress = useCallback(async (cep: string)
const cleanCep = cep.replace(/\D/g, '');
const response = await fetch(`https://viacep.com.br/ws/$
const data: ViaCepResponse = await response.json();
const address = `$
const cleanCep = formData.cep.replace(/\D/g, '');
const handleSubmit = async (e: React.FormEvent)
```

### File: .\components\ContextBundler.tsx
```typescript
interface FileData {
  name: string;
  path: string;
  extension: string;
}
const ContextBundler: React.FC<
const toggleFile = (path: string)
const toggleAll = ()
const generateContent = async ()
const timestamp = new Date().toLocaleString('pt-BR');
const response = await fetch(path.replace('./', '/'));
const text = await response.text();
const cleanText = text.replace(/(\r?\n)
const handleCopy = async ()
const content = await generateContent();
const handleDownload = async ()
const content = await generateContent();
const blob = new Blob([content], 
const url = URL.createObjectURL(blob);
const a = document.createElement('a');
const filteredFiles = files.filter(f
```

### File: .\components\ConversationWizard.tsx
```typescript
type ChatMessage = {
type LeadBrainNode = {
const leadDataRef = useRef<Record<string, any>>(
const chatEndRef = useRef<HTMLDivElement>(null);
const typingTimeoutRef = useRef<number | null>(null);
const timer = setTimeout(()
const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
const sleep = (ms: number)
const pushBotMessage = (text: string)
const processNode = async ()
const hasBotText = Boolean(node.text);
const hasInteractive =
const delay = Math.min(Math.max((node.text?.length || 0) * 15, 400), 1200);
const currentData = 
const regex = /
const val = currentData[p1];
const finalData = leadDataRef.current;
const serviceName = finalData.service_type === 'microondas' ? 'Micro-ondas' : 'Montagem de Móveis';
const serviceStr = `$
const handleChoiceSelect = (choice: any)
const handleInputSubmit = (e: React.FormEvent)
const trimmed = inputVal.trim();
const node: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
const currentNode: LeadBrainNode | undefined = ((leadBrain as any).nodes as any)[currentNodeId];
const hasChoices = Array.isArray(currentNode?.choices) && (currentNode?.choices?.length ?? 0) > 0;
const isInput = currentNode?.type === 'input';
```

### File: .\components\FAQ.tsx
```typescript
const FAQItem = (
const FAQ: React.FC = ()
const faqs = [
```

### File: .\components\Features.tsx
```typescript
const Features: React.FC = ()
const features = [
```

### File: .\components\Footer.tsx
```typescript
interface FooterProps {
  onOpenBundler?: () => void;
}
const Footer: React.FC<FooterProps> = (
```

### File: .\components\Header.tsx
```typescript
const Header: React.FC = ()
const handleScroll = ()
const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
const progress = (window.scrollY / totalHeight) * 100;
const navLinks = [
```

### File: .\components\Hero.tsx
```typescript
const Hero: React.FC = ()
const heroImage = "https://img.freepik.com/fotos-gratis/vibrar-cultura-motor-tatuagem-profissional_1303-372.jpg?semt=ais_hybrid&w=740&q=80";
```

### File: .\components\ImageUpload.tsx
```typescript
interface ImageUploadProps {
  onUploadSuccess: (url: string) => void;
  defaultImageUrl?: string;
}
const ImageUpload: React.FC<ImageUploadProps> = (
const fileInputRef = useRef<HTMLInputElement>(null);
const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>)
const file = e.target.files?.[0];
const fileExt = file.name.split('.').pop();
const fileName = `$
const filePath = `projects/$
const errorMessage = err.message === 'The resource was not found'
const removeImage = ()
```

### File: .\components\LocationMap.tsx
```typescript
const LocationMap: React.FC = ()
const address = "R. Bento Leite da Silva, 205 - Guarapiranga, São Paulo - SP, 04911-000";
const encodedAddress = encodeURIComponent(address);
const mapUrl = `https://www.google.com/maps/embed/v1/place?key=REPLACE_WITH_YOUR_GOOGLE_MAPS_API_KEY_IF_NEEDED&q=$
const publicEmbedUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.51268371307!2d-46.72620782466657!3d-23.657597178733235!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5119743c3937%3A0x673d328409109724!2sR.%20Bento%20Leite%20da%20Silva%2C%20205%20-%20Guarapiranga%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2004911-000!5e0!3m2!1spt-BR!2sbr!4v1710000000000!5m2!1spt-BR!2sbr`;
const handleOpenMaps = ()
```

### File: .\components\MicrowaveService.tsx
```typescript
const MicrowaveService: React.FC = ()
const problems = [
```

### File: .\components\MobileStickyCTA.tsx
```typescript
const MobileStickyCTA: React.FC = ()
```

### File: .\components\Portfolio.tsx
```typescript
const PortfolioItem = (
const Portfolio: React.FC = ()
const fetchPortfolio = async ()
```

### File: .\components\Services.tsx
```typescript
const Services: React.FC = ()
const staticServices = [
const Icon = service.icon;
```

### File: .\components\Testimonials.tsx
```typescript
const Testimonials: React.FC = ()
const reviews = [
```

### File: .\components\WhatsAppButton.tsx
```typescript
const WhatsAppButton: React.FC = ()
```

### File: .\lib\adminConfig.ts
```typescript
export const ADMIN_EMAIL = 'CarlosAdmin';
export const ADMIN_PASSWORD = 'CarlosAdmin';
export const ADMIN_MOCK_USER = 
export function validateAdminCredentials(email: string, password: string): boolean 
export function saveAdminSession(): void 
const sessionToken = btoa(`$
export function clearAdminSession(): void 
export function hasValidAdminSession(): boolean 
const token = localStorage.getItem('admin_session_token');
const decoded = atob(token);
```

### File: .\lib\contact.ts
```typescript
export const WHATSAPP_PHONE_E164 = '5511954558195';
```

### File: .\lib\leadTracker.ts
```typescript
interface LeadData {
  name: string;
  service: string;
  whatsapp: string;
  cep: string;
  address: string;
}
export const trackAndRedirect = async (data: LeadData, customMessage?: string)
const phone = WHATSAPP_PHONE_E164;
const defaultMessage = `🛠️ *PEDIDO DE ORÇAMENTO*
const finalMessage = customMessage || defaultMessage;
const url = `https://wa.me/$
```

### File: .\lib\openrouter.ts
```typescript
const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
const promptUser = `
const response = await fetch('https://openrouter.ai/api/v1/chat/completions', 
const responseSize = await response.text();
const generatedMessage = data.choices[0]?.message?.content?.trim();
```

### File: .\lib\supabaseClient.ts
```typescript
const supabaseUrl = 'https://hzfpajnyuweiavznubuz.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imh6ZnBham55dXdlaWF2em51YnV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjgwODkzNjQsImV4cCI6MjA4MzY2NTM2NH0.9ozd2uoGwqmPFsbGlI2PvcJkwz088wXlUyCWti96-8c';
export const supabase = createClient(supabaseUrl, supabaseAnonKey, 
const error = err as Error;
```

### File: .\lib\WizardContext.tsx
```typescript
interface WizardContextType {
    isOpen: boolean;
    openWizard: () => void;
    closeWizard: () => void;
}
const WizardContext = createContext<WizardContextType | undefined>(undefined);
export const WizardProvider: React.FC<
const openWizard = ()
const closeWizard = ()
export const useWizard = ()
const context = useContext(WizardContext);
```

### File: .\pages\AdminDashboard.tsx
```typescript
const AdminDashboard: React.FC = ()
const timer = setTimeout(()
const showToast = (message: string, type: 'success' | 'error' | 'warning')
const fetchContent = useCallback(async ()
const validateConnectionAndFetch = useCallback(async ()
const handleDelete = async (table: string, id: string)
const handleSave = useCallback(async (e: React.FormEvent)
const form = e.target as HTMLFormElement;
const formData = new FormData(form);
const payload: Record<string, any> = Object.fromEntries(formData.entries());
const handleLogout = async ()
const openModal = (item?: any)
const formatDate = (dateStr: string)
const copyToClipboard = (text: string)
const AlertCircle = (
```

### File: .\pages\AuthPage.tsx
```typescript
const AuthPage: React.FC = ()
const navigate = useNavigate();
const handleLogin = async (e: React.FormEvent)
```

### File: .\pages\LandingPage.tsx
```typescript
const LandingPage: React.FC = ()
const schemaData = 
const script = document.createElement('script');
const existingScript = document.querySelector('script[type="application/ld+json"]');
```

### File: .\pages\SetupWizard.tsx
```typescript
interface Question {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'multiselect' | 'number';
  placeholder?: string;
  options?: string[];
  required?: boolean;
}
const QUESTIONS: Question[] = [
const SetupWizard: React.FC = ()
const SETUP_ACCESS_KEY = 'setup2026';
const loadExistingAnswers = async ()
const existingAnswers: Record<string, string> = 
const firstUnanswered = QUESTIONS.findIndex(
const saveAnswer = async (key: string, value: string)
const handleAccessSubmit = (e: React.FormEvent)
const handleNext = async ()
const currentQuestion = QUESTIONS[currentStep];
const currentAnswer = answers[currentQuestion.key] || '';
const handlePrevious = ()
const handleAnswerChange = (key: string, value: string)
const toggleMultiSelect = (key: string, option: string)
const current = answers[key] || '';
const selected = current.split(',').map((s)
const updated = selected.filter((s)
const renderInput = (question: Question)
const value = answers[question.key] || '';
const selected = value.split(',').map((s)
const isSelected = selected.includes(option);
const currentQuestion = QUESTIONS[currentStep];
const progress = ((currentStep + 1) / QUESTIONS.length) * 100;
```

### File: .\App.tsx
```typescript
interface AuthContextType {
  isAdmin: boolean;
  loading: boolean;
}
const AuthContext = createContext<AuthContextType>(
export const useAuth = ()
const ProtectedRoute = (
const App: React.FC = ()
const checkAdminSession = ()
const hasSession = hasValidAdminSession();
const handleStorageChange = (e: StorageEvent)
const hasSession = hasValidAdminSession();
```

### File: .\index.tsx
```typescript
const rootElement = document.getElementById('root');
const root = ReactDOM.createRoot(rootElement);
```

### File: .\vite.config.ts
```typescript
const env = loadEnv(mode, '.', '');
```