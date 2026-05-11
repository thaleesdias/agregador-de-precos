# Agregador de Preços

Projeto backend para agregar preços de produtos com scraping, registros e alertas.

## Fase 1 — Base do projeto
- Configuração Node.js + TypeScript
- ESLint e Prettier
- Configuração de Docker
- Banco PostgreSQL com Prisma
- Estrutura inicial de servidor Express

## Como começar

1. Copie o exemplo de ambiente:
   ```bash
   cp .env.example .env
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Execute localmente:
   ```bash
   npm run dev
   ```

## Scripts disponíveis

- `npm run dev` — inicia em modo de desenvolvimento
- `npm run build` — compila o TypeScript
- `npm run start` — executa build compilado
- `npm run lint` — verifica código com ESLint
- `npm run format` — formata código com Prettier
- `npm run prisma:migrate` — roda migrations do Prisma
- `npm run prisma:seed` — popula dados iniciais

## Endpoints iniciais

- `GET /health` — verifica se a API está respondendo
- `GET /` — mensagem de boas-vindas
- `POST /auth/register` — registra usuário e gera token JWT
- `POST /auth/login` — autentica usuário e retorna token
- `GET /products` — lista produtos
- `POST /products` — cria um novo produto
- `GET /products/:id` — busca produto por id
- `POST /products/:id/prices` — adiciona preço a um produto
- `GET /products/:id/history` — histórico de preços do produto
- `GET /api/scrape` — busca preços automaticamente (Amazon/Mercado Livre)
- `POST /api/scrape-and-save` — busca e salva preços automaticamente
- `POST /users/favorites` — favoritar produto (Bearer token)
- `POST /users/alerts` — criar alerta de preço (Bearer token)
- `DELETE /users/alerts/:id` — remover alerta (Bearer token)

## Frontend

O frontend estático está em `front/` e é servido pelo backend.
Após iniciar o backend, acesse:

```bash
http://localhost:4000/
```

## Docker

```bash
docker compose up --build
```

## Próximos passos

- Modelar entidades com Prisma
- Criar controllers e rotas para a API REST
- Implementar autenticação e rotas de produtos
