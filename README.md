# CUIDA+

**Cuidado e carinho na palma da sua mão.**

Cuida+ é uma plataforma que conecta **idosos**, seus **familiares/responsáveis** e **cuidadores profissionais**, facilitando a busca, o agendamento e o acompanhamento de serviços de cuidado.

🔗 **Demo:** [cuida-mais-wheat.vercel.app](https://cuida-mais-wheat.vercel.app)

> **Status do projeto:** o front-end está funcional para os perfis de idoso e familiar e publicado na Vercel. Enquanto a API não existe, os dados (usuários, cuidadores, agendamentos e mensagens) são **simulados e salvos no `localStorage`** do navegador. O back-end em Java/Spring Boot com PostgreSQL é a próxima etapa. O modelo de negócio e os planos de assinatura ainda são hipóteses de trabalho.

Parte das telas e da linguagem foi inspirada em um protótipo de referência feito no Manus.

---

## Sumário

- [Visão geral](#visão-geral)
- [Situação atual](#situação-atual)
- [Tipos de usuário](#tipos-de-usuário)
- [Fluxo principal](#fluxo-principal)
- [Landing pública](#landing-pública-institucional)
- [Autenticação e rotas](#autenticação-e-rotas-fase-local)
- [Acompanhamento ao vivo](#acompanhamento-ao-vivo-simulação)
- [Stack tecnológica](#stack-tecnológica)
- [Persistência de dados](#persistência-de-dados-localstorage)
- [Design e acessibilidade](#design-e-acessibilidade)
- [Estrutura de pastas](#estrutura-de-pastas-feature-based)
- [Roadmap](#roadmap)
- [Como rodar](#como-rodar)
- [Suporte com IA](#suporte-com-ia)
- [Autor](#autor)

---

## Visão geral

Cada pessoa vive a maturidade de um jeito. O Cuida+ existe para aproximar quem precisa de cuidado de quem pode oferecer esse cuidado com qualificação, segurança e afeto, respeitando a autonomia do idoso e a tranquilidade da família.

A plataforma tem três pontas:

- **Idoso** — pode ser independente e usar o app diretamente, escolhendo como quer ser apoiado.
- **Familiar/Responsável** — acompanha de perto, escolhe e agenda cuidadores para quem ama.
- **Cuidador** — profissional (cuidador de idosos, técnico de enfermagem, especialista em geriatria etc.) que oferece disponibilidade e presta o serviço.

## Situação atual

| Funcionalidade | Situação |
| --- | --- |
| Landing institucional (hero, categorias, como funciona, FAQ, contato) | ✅ Feita |
| Cadastro e login com três perfis (dados locais) | ✅ Feita |
| Rotas protegidas por tipo de usuário | ✅ Feita |
| Agenda: ver cuidadores livres, agendar e cancelar | ✅ Feita (dados simulados) |
| Chat com o cuidador | ✅ Feita (liberado após o agendamento, resposta automática) |
| Planos de assinatura | ✅ Assinatura com pagamento **simulado** (PIX, cartão, boleto); valores provisórios |
| Acompanhamento ao vivo da visita (vídeo, áudio e localização) | ✅ Feita (**simulada**: vídeo de demonstração e localização aproximada) |
| Área do cuidador (agenda, aceitar/recusar solicitações) | 🟡 Área provisória |
| Pedir ajuda rápida (SOS) | ⏳ Planejada |
| API REST em Spring Boot + PostgreSQL | ⏳ Próxima etapa |

## Tipos de usuário

### 🧓 Idoso

- Área personalizada, com saudação e atalhos rápidos.
- Ver e agendar cuidadores disponíveis.
- **"Minha agenda"** — atendimentos marcados.
- Chat direto com o cuidador.
- *(Planejado)* botão de **"Pedir ajuda rápida"** (SOS).

### 👨‍👩‍👧 Familiar / Responsável

- Escolhe a cidade de atendimento e consulta a agenda em formato de calendário.
- Vê a **vitrine de profissionais**: nome, especialidade, nota por estrelas e disponibilidade.
- Solicita o atendimento ao cuidador escolhido e acompanha a rotina do idoso.

### 🩺 Cuidador

- Perfil público na vitrine de profissionais.
- *(Planejado)* definir disponibilidade, receber solicitações e aceitar ou recusar atendimentos.

## Fluxo principal

1. O usuário faz login ou se cadastra, informando o tipo de perfil.
2. Idoso ou familiar acessa a área logada.
3. Escolhe a cidade e a data do atendimento.
4. Vê os cuidadores disponíveis, com avaliação e horários.
5. Agenda o atendimento; ele aparece em "Meus agendamentos".
6. O chat com aquele cuidador fica disponível para alinhar detalhes.
7. Agendar e conversar dependem de uma assinatura ativa. Sem plano, a pessoa vê a agenda; ao tocar num horário, escolhe um plano, paga (simulação) e volta para confirmar o mesmo horário.

## Landing pública (institucional)

Antes do login existe uma página institucional com:

- **Hero** com a proposta de valor e chamadas para ação.
- **Categorias de serviço:** *Companhia que faz bem*, *Apoio na rotina*, *Bem-estar sob medida*.
- **Como funciona**, em 3 passos.
- **Nossa essência**, com os valores do projeto.
- **FAQ** e **formulário de contato** para quem ainda não tem conta.

## Autenticação e rotas (fase local)

Enquanto a API não está pronta, cadastro e login guardam os dados no `localStorage`:

- Nome, e-mail (único, sem diferenciar maiúsculas) e tipo de usuário.
- Senha com mínimo de 8 caracteres; é guardado apenas o hash SHA-256.
- CPF único, validado pelos dígitos verificadores e guardado só com números.

| Rota | Acesso | Conteúdo |
| --- | --- | --- |
| `/login` | só visitante | Login com e-mail e senha |
| `/cadastro` | só visitante | Cadastro com escolha do perfil |
| `/inicio` | só logado | Próximo atendimento, disponíveis hoje, mensagens, planos e suporte |
| `/agenda` | idoso e familiar | Cuidadores livres nos próximos 7 dias; agendar e cancelar |
| `/chat`, `/chat/:caregiverId` | idoso e familiar | Conversas com os cuidadores |
| `/planos` | idoso e familiar | Os planos (valores provisórios) |
| `/planos/:planId/assinar` | idoso e familiar | Checkout com pagamento simulado (PIX, crédito, débito, boleto) |
| `/suporte` | só logado | Perguntas frequentes, telefone e WhatsApp |
| `/conta` | só logado | Dados da conta e botão de sair |
| `/acompanhar/:token` | **público** | Transmissão ao vivo da visita, para quem recebeu o link |

A área logada usa o `AppLayout`: barra lateral fixa no desktop e barra inferior no celular. Profissionais, conversas e horários são **mockados** (`src/mocks/caregivers.js`, `features/chat/autoReplies.js`). Os planos (`features/subscription/plans.js`) são cumulativos e definem quais profissões o idoso pode agendar na Agenda. A assinatura fica em `cuida:subscription:<id do usuário>` e o pagamento é simulado em `features/subscription/payment/` (só a bandeira e os 4 últimos dígitos do cartão são guardados). O bloqueio por plano é só no front: a API vai precisar validar a mesma regra.

Toda a lógica de autenticação fica isolada em `features/auth` (serviço em `services/authStorage.js`, estado global em `contexts/AuthContext.jsx`, acesso pelo hook `useAuth`), para facilitar a troca pela API. O hash no navegador serve apenas para não deixar senhas legíveis no `localStorage`; a segurança de verdade virá com o back-end.

## Acompanhamento ao vivo (simulação)

Todos os planos incluem o Kit de Proteção (câmera corporal no uniforme). **15 minutos antes de cada visita**, a "câmera liga":

- No **Início**, aparece o cartão *Acompanhamento ao vivo ligado*, com **Assistir agora** e **Enviar para alguém de confiança** (WhatsApp, compartilhar ou copiar o link). Na Agenda, o agendamento ganha o selo *Ao vivo*.
- O link abre a página pública `/acompanhar/:token`, que **não precisa de login**: vídeo com selo *AO VIVO* e relógio, botão de som, mapa (OpenStreetMap, sem chave de API) e contatos de emergência. Antes da janela, mostra a contagem regressiva; depois do fim da visita (1 h), que a transmissão foi encerrada.
- O token leva só o profissional, a data, o horário e parte do id do agendamento, sem dados pessoais do idoso. Como a página calcula tudo pelo token e pelo relógio, ela funciona no celular de quem recebeu o link.
- Dos 35 aos 42 minutos da visita, a transmissão entra numa **pausa de privacidade** simulada (banho, higiene), como diz o termo de monitoramento.
- No Início, **Ver uma visita de demonstração** abre uma visita que começa na hora, para testar sem esperar um agendamento.

O vídeo de demonstração fica em `public/demo/visita-ao-vivo.mp4` (MP4 H.264, 720p, 30–60 s, com som, até ~8 MB). Sem o arquivo, o player mostra uma imagem ilustrativa. As regras (janela de 15 min, pausa de privacidade, caminho do vídeo) ficam em `src/features/monitoring/config.js` e a duração da visita em `src/features/scheduling/visit.js`.

**Limites da simulação:** sem back-end, não dá para revogar um link já enviado nem pausar a transmissão a partir de outro aparelho. Na versão real, a câmera envia imagem, áudio e GPS para um servidor de mídia, e a API abre a sala da visita, emite acessos temporários, encerra a sala e registra quem assistiu.

`vercel.json` redireciona as rotas do app para o `index.html`, para que links como `/acompanhar/...` abram direto na Vercel.

## Stack tecnológica

| Camada | Tecnologia |
| --- | --- |
| Front-end | **React 19** (JavaScript/JSX) + **Vite** |
| Back-end *(planejado)* | **Spring Boot** (Java), API REST |
| Banco de dados *(planejado)* | **PostgreSQL** |
| Hospedagem do front-end | **Vercel** |

Bibliotecas do front-end:

- **Tailwind CSS v4** — estilos, via plugin do Vite (sem `tailwind.config.js`; fontes e estilos base em `src/styles/globals.css`).
- [`react-router-dom`](https://reactrouter.com/) — rotas e proteção por tipo de usuário.
- [`react-icons`](https://react-icons.github.io/react-icons/) — ícones (conjunto Lucide).
- [`sonner`](https://sonner.emilkowal.ski/) — notificações de sucesso e erro.

Bibliotecas em avaliação: `react-hook-form` + `zod` (formulários), `date-fns` (datas), `clsx` e `zustand`.

## Persistência de dados (localStorage)

Todos os dados são salvos no `localStorage` por uma camada de acesso única em `lib/storage`, que expõe `get`, `set` e `remove` por "coleção" (`users`, `caregivers`, `appointments` etc.). Assim, a troca por chamadas à API Spring Boot, com os dados no PostgreSQL, exige o mínimo de mudança no restante do app.

## Design e acessibilidade

- **Paleta:** azul petróleo escuro (institucional), creme/off-white (fundo acolhedor) e azul claro (destaque/ação).
- **Tipografia:** títulos em fonte serifada editorial; corpo em sans-serif legível.
- **Tom de voz:** acolhedor, calmo e humano, sem linguagem corporativa ou técnica em excesso.
- **Acessibilidade** (importante para o público idoso): bom contraste, alvos de toque grandes, textos claros e diretos, e botão para aumentar o tamanho do texto *(planejado)*.

## Estrutura de pastas (feature-based)

Organização por **features**: cada pasta em `features/` concentra a regra de negócio e a UI de um domínio, com o mesmo padrão interno (`components/`, `hooks/`, `pages/`, `services/`, conforme a necessidade).

```
Cuida-mais/
├── public/
├── src/
│   ├── app/                       # App.jsx, router, providers globais
│   ├── assets/                    # imagens, fontes, ícones
│   ├── components/ui/             # Logo, TextField, PasswordField, Toaster, Card, PageHeader
│   ├── features/
│   │   ├── marketing/             # landing pública institucional
│   │   ├── auth/                  # cadastro, login, perfis (roles.js, validation.js)
│   │   ├── home/                  # HomePage (/inicio)
│   │   ├── scheduling/            # AgendaPage, horários livres, confirmação, meus agendamentos
│   │   ├── monitoring/            # acompanhamento ao vivo da visita (link, player, mapa)
│   │   ├── chat/                  # lista de conversas e conversa aberta
│   │   ├── subscription/          # planos, checkout e pagamento simulado
│   │   ├── support/               # perguntas frequentes e contatos
│   │   ├── account/               # dados da conta, sair
│   │   ├── caregivers/            # CaregiverAvatar (futuro: perfil e avaliações)
│   │   ├── caregiver-agenda/      # (futuro) solicitações, aceitar/recusar, disponibilidade
│   │   └── emergency/             # (futuro) "Pedir ajuda rápida" (SOS)
│   ├── contexts/                  # AuthContext, ChatContext, SubscriptionContext
│   ├── hooks/                     # hooks globais reutilizáveis
│   ├── layouts/                   # MarketingLayout, AuthLayout, AppLayout
│   ├── lib/storage/               # wrapper sobre localStorage (até a API ficar pronta)
│   ├── mocks/                     # cuidadores e horários fictícios
│   ├── routes/                    # ProtectedRoute, GuestRoute, RoleRoute
│   ├── styles/                    # globals.css
│   ├── utils/                     # cpf.js, name.js, date.js
│   └── main.jsx
├── index.html
├── jsconfig.json                  # alias "@/" → src/
├── vite.config.js                 # plugins React e Tailwind + alias "@/"
└── package.json
```

## Roadmap

**Concluído**

- [x] Landing institucional
- [x] Cadastro e login locais com três perfis e rotas protegidas
- [x] Agenda, chat simulado e tela de planos
- [x] Publicação do front-end na Vercel

**Próximos passos**

- [ ] Criar a API em Spring Boot + PostgreSQL e substituir o `localStorage` por ela.
- [ ] Autenticação real (JWT) no back-end.
- [ ] Área do cuidador: disponibilidade e solicitações.
- [ ] Chat em tempo real.
- [ ] Transmissão ao vivo real: câmera corporal → servidor de mídia (ex.: LiveKit) → quem tem o link, com gravação, link revogável e registro de quem assistiu, controlados pela API.
- [ ] Fluxo de emergência/SOS.
- [ ] Avaliação de cuidadores após o atendimento.
- [ ] Notificações (agendamento, solicitação aceita ou recusada).
- [ ] Definir o modelo de negócio e os planos; trocar o pagamento simulado por um gateway real (ex.: Mercado Pago).

## Como rodar

Requer Node.js 20.19+ ou 22.12+.

```bash
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:5174
npm run build     # build de produção em dist/
npm run preview   # serve o build localmente
```


O backend (Spring Boot + PostgreSQL) ficará na pasta `../backend`, ainda não inicializada.

## Suporte com IA

A página **Suporte** tem um assistente virtual que responde dúvidas sobre o uso da plataforma, usando o **Google Gemini Flash** (plano gratuito).

- **Função serverless** `api/chat.js`: roda na Vercel, guarda a chave e chama o Gemini. O navegador só conversa com `/api/chat` e nunca vê a chave. A função aceita só requisições do próprio site, limita o tamanho e a quantidade de mensagens e tem um limite básico por IP.
- **Conhecimento da IA** `api/_lib/supportKnowledge.js`: regras de comportamento (não dar orientação médica, indicar o SAMU em emergência, não pedir dados pessoais) e o resumo de como o app funciona. FAQ, contatos e planos vêm de `src/features/support/content.js` e `src/features/subscription/plans.js`, então a IA acompanha as mudanças nesses arquivos.
- **Front**: `src/features/support/` (`SupportChat`, `useSupportChat`). O chat aparece na página Suporte e também na landing page, na seção de dúvidas, para visitantes sem login (perfil `visitor`). O histórico fica no `localStorage`, na chave `cuida:support-chat:<id do usuário>`, ou `cuida:support-chat:guest` para visitantes.
- O FAQ e as cidades da landing ficam em `src/features/marketing/publicInfo.js`, sem dependências, para a função serverless também conseguir lê-los.

### Configuração

1. Crie uma chave gratuita em [Google AI Studio](https://aistudio.google.com) → **Get API key** → **Create API key**. Não ative o faturamento (billing) no projeto do Google Cloud: assim nada é cobrado, e ao fim da cota grátis a API só recusa pedidos até a cota renovar.
2. **Local**: copie `.env.example` para `.env.local`, preencha `GEMINI_API_KEY` e reinicie o `npm run dev`. Um plugin do Vite em `vite.config.js` executa `api/chat.js` no servidor de desenvolvimento.
3. **Vercel**: em **Settings → Environment Variables**, cadastre `GEMINI_API_KEY` (Production e Preview) e faça um novo deploy.

Opcional: `GEMINI_MODEL` troca o modelo. O padrão é `gemini-3.6-flash`. Se ele estiver sobrecarregado, lento ou sem cota, a função tenta `gemini-flash-lite-latest`. Evite o apelido `gemini-flash-latest`: ele aponta para o Flash mais novo, que costuma ficar sobrecarregado no plano grátis.

> No plano gratuito, o Google pode usar as mensagens para melhorar os produtos dele. Não use o chat com dados reais de pessoas.

O back-end (Spring Boot + PostgreSQL) ainda não foi iniciado.

## Autor

**João Pedro Uggioni** · [GitHub](https://github.com/joaouggdmn) · [LinkedIn](https://linkedin.com/in/joaopedrouggioni)

