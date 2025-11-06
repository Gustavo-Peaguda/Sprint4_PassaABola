# Projeto Passa a Bola (Atualizado)

Este projeto foi atualizado para incluir:
- **Uso de CSS Grid** e melhorias de **Responsividade** (utilizando Tailwind CSS).
- **Dashboards Dinâmicos** (com dados simulados e `recharts` no frontend, e um endpoint de API no backend).
- **Configuração de Deploy** para Git e Vercel.

## Estrutura do Projeto

O projeto é dividido em `backend` (Node.js/Express) e `frontend` (React/Vite).

- `PassaBola/backend`: Contém a API RESTful.
- `PassaBola/frontend`: Contém a aplicação React.

## Configuração de Deploy (Vercel)

O arquivo `vercel.json` na raiz do projeto configura o deploy para a Vercel, tratando o `backend` como uma função serverless e o `frontend` como um build estático.

### Passos para Deploy na Vercel

1.  **Instalar Vercel CLI (se necessário):**
    \`\`\`bash
    npm install -g vercel
    \`\`\`

2.  **Fazer Login:**
    \`\`\`bash
    vercel login
    \`\`\`

3.  **Deploy:**
    \`\`\`bash
    vercel
    \`\`\`
    Siga as instruções no terminal. A Vercel detectará automaticamente a configuração no `vercel.json`.

### Configuração para Git

1.  **Inicializar o repositório Git:**
    \`\`\`bash
    git init
    git add .
    git commit -m "Initial commit with updated features"
    \`\`\`

2.  **Conectar a um repositório remoto (ex: GitHub):**
    \`\`\`bash
    git remote add origin <URL_DO_SEU_REPOSITORIO>
    git push -u origin master
    \`\`\`

## Execução Local

Para rodar o projeto localmente, siga os passos nos diretórios `backend` e `frontend`.

### Backend

1.  Navegue até o diretório do backend:
    \`\`\`bash
    cd PassaBola/backend
    \`\`\`
2.  Instale as dependências:
    \`\`\`bash
    npm install
    \`\`\`
3.  Inicie o servidor:
    \`\`\`bash
    node server.js
    \`\`\`

### Frontend

1.  Navegue até o diretório do frontend:
    \`\`\`bash
    cd PassaBola/frontend
    \`\`\`
2.  Instale as dependências:
    \`\`\`bash
    npm install
    \`\`\`
3.  Inicie a aplicação:
    \`\`\`bash
    npm run dev
    \`\`\`

A aplicação estará disponível em `http://localhost:5173` (ou porta similar) e o backend em `http://localhost:4000`.
\`\`\`
