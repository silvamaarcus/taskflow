# TaskFlow

TaskFlow é uma aplicação web para gerenciar tarefas com um diferencial: ela usa **inteligência artificial (Google Gemini)** para transformar descrições simples em tickets técnicos detalhados, prontos para ferramentas como Jira e ClickUp.

O objetivo é simples — você digita uma tarefa de forma resumida, clica em **"Melhorar com IA"**, e a IA reescreve a descrição com objetivo claro, escopo, critérios de aceite, pontos de atenção e até uma sugestão de nome de branch.

## O que o projeto faz

- Criar, editar e copiar tarefas
- Usar IA (Gemini) para expandir e melhorar a descrição de uma tarefa automaticamente
- Interface responsiva que funciona bem no celular e no desktop

## Tecnologias utilizadas

| Tecnologia                                      | Para que serve                                          |
| ----------------------------------------------- | ------------------------------------------------------- |
| [Next.js 16](https://nextjs.org/)               | Framework React com suporte a rotas de API              |
| [React 19](https://react.dev/)                  | Biblioteca para construir a interface                   |
| [TypeScript](https://www.typescriptlang.org/)   | JavaScript com tipagem estática                         |
| [Tailwind CSS 4](https://tailwindcss.com/)      | Estilização com classes utilitárias                     |
| [Ant Design](https://ant.design/)               | Componentes de UI prontos (botões, modais, formulários) |
| [React Hook Form](https://react-hook-form.com/) | Gerenciamento e validação de formulários                |
| [Zod](https://zod.dev/)                         | Validação de esquemas de dados                          |
| [TanStack Query](https://tanstack.com/query)    | Gerenciamento de requisições assíncronas                |
| [Google Generative AI](https://ai.google.dev/)  | SDK para usar o modelo Gemini                           |
| [Axios](https://axios-http.com/)                | Cliente HTTP para fazer chamadas à API                  |

## Estrutura de pastas

```
src/
├── app/
│   ├── page.tsx              # Ponto de entrada da aplicação
│   ├── layout.tsx            # Layout global (fonte, providers)
│   ├── providers.tsx         # Configura o TanStack Query e Ant Design
│   ├── globals.css           # Estilos globais (Tailwind)
│   ├── api/
│   │   └── gemini/
│   │       └── route.ts      # Rota de API que chama o Google Gemini
│   └── components/
│       ├── TasksPage.tsx     # Página principal com a lista de tarefas
│       └── TaskModal.tsx     # Modal para criar e editar tarefas
├── lib/
│   └── services.ts           # Funções que chamam as APIs do backend
└── types/
    └── task.ts               # Tipos TypeScript (Task, TaskFormValues)
```

## Como rodar o projeto

### Pré-requisitos

- [Node.js](https://nodejs.org/) versão 18 ou superior
- Uma chave de API do Google Gemini (veja abaixo como obter)

### 1. Clone o repositório

```bash
git clone https://github.com/silvamaarcus/taskflow.git
cd taskflow
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto com o seguinte conteúdo:

```env
GEMINI_API_KEY=sua_chave_aqui
```

> **Como obter a chave:** Acesse [Google AI Studio](https://aistudio.google.com/app/apikey), faça login com sua conta Google e gere uma chave de API gratuita.

### 4. Rode o servidor de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver a aplicação.

## Scripts disponíveis

| Comando            | O que faz                                    |
| ------------------ | -------------------------------------------- |
| `npm run dev`      | Sobe o servidor de desenvolvimento           |
| `npm run build`    | Gera o build de produção                     |
| `npm run start`    | Roda o build de produção localmente          |
| `npm run lint`     | Verifica problemas de estilo no código       |
| `npm run lint:fix` | Corrige automaticamente os problemas de lint |
| `npm run format`   | Formata todos os arquivos com Prettier       |

## Como a integração com IA funciona

1. O usuário preenche o título e/ou descrição da tarefa no modal
2. Ao clicar em **"Melhorar com IA"**, o frontend chama a rota `/api/gemini`
3. Essa rota envia o texto para o modelo **Gemini** com um prompt de sistema que instrui a IA a agir como um engenheiro sênior escrevendo tickets técnicos
4. A IA retorna uma descrição detalhada com objetivo, escopo, critérios de aceite e sugestão de branch
5. A tarefa é salva automaticamente com a descrição melhorada

## Convenções do projeto

O projeto usa ferramentas de qualidade de código configuradas automaticamente:

- **ESLint** — analisa o código em busca de erros e más práticas
- **Prettier** — formata o código de forma consistente
- **Husky + lint-staged** — roda lint e formatação automaticamente antes de cada commit
- **git-commit-msg-linter** — garante que as mensagens de commit sigam o padrão convencional (ex: `feat:`, `fix:`, `chore:`)
