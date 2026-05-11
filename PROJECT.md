# Projeto: Agregador de Preços

## Visão geral
Plano de desenvolvimento em fases para construir um agregador de preços com backend, scraping, automação e observabilidade.

---

## Fase 1 — Base do projeto
### Estrutura inicial
- Criar repositório no GitHub
- Configurar Node.js + TypeScript
- Configurar ESLint
- Configurar Prettier
- Configurar aliases de import
- Configurar `.env`
- Configurar Docker
- Criar README inicial

### Banco de dados
- Instalar PostgreSQL
- Configurar ORM (Prisma)
- Criar migrations
- Criar seed

### Concluído
- Configuração Node.js + TypeScript
- ESLint + Prettier configurados
- Dockerfile e `docker-compose.yml` criados
- Prisma configurado e `schema.prisma` criado
- Seed inicial implementado
- API básica Express criada
- `README.md` e `.env.example` adicionados

---

## Fase 2 — Modelagem
### Entidades principais
- Users
- Products
- Stores
- ProductPrices
- Alerts
- Favorites

### Relacionamentos
- Produto pertence a várias lojas
- Histórico de preço por produto
- Usuário possui alertas

### Em progresso
- Modelo Prisma criado para todas as entidades
- Relacionamento many-to-many entre `Product` e `Store` via `ProductStore`
- Prisma Client e seed de dados iniciais criados
- Rotas básicas de API REST iniciadas (`/auth`, `/products`)
- Autenticação JWT adicionada
- Hash de senha com bcrypt
- Filtro de produtos por faixa de preço
- Histórico de preço do produto exposto em `/products/:id/history`

---

## Fase 2 — Modelagem
### Entidades principais
- Users
- Products
- Stores
- ProductPrices
- Alerts
- Favorites

### Relacionamentos
- Produto pertence a várias lojas
- Histórico de preço por produto
- Usuário possui alertas

---

## Fase 3 — API REST
### Autenticação
- Cadastro
- Login
- JWT
- Refresh token
- Middleware de auth

### Produtos
- Buscar produto
- Filtrar por preço
- Ordenar por menor preço
- Buscar histórico de preço

### Usuário
- Favoritar produto
- Criar alerta de preço
- Remover alerta

---

## Fase 4 — Web Scraping
### Iniciar pequeno
- Escolher uma loja para começar
- Fazer scraper funcional para essa loja

### Ferramentas sugeridas
- Axios
- Cheerio

### Dados capturados
- Nome do produto
- Preço
- URL
- Imagem

### Estratégia importante
- Não tente 10 lojas no começo
- 1 loja funcionando é melhor que 10 quebradas

---

## Fase 5 — Atualização automática
### Cron jobs
- Atualizar preços automaticamente
- Salvar histórico
- Evitar duplicação de dados

### Agendamento
- Atualizar a cada X horas

---

## Fase 6 — Cache
### Redis
- Instalar Redis
- Cachear pesquisas
- Cachear produtos populares

### Objetivo
- Reduzir scraping desnecessário

---

## Fase 7 — Filas
### Worker
- Instalar BullMQ
- Criar fila de atualização de preços
- Retry automático
- Controle de falhas

### Impacto
- Mostra arquitetura madura
- Processamento assíncrono
- Escalabilidade backend

---

## Fase 8 — Alertas
### Sistema de alerta
- Detectar queda de preço
- Enviar email
- Ou enviar Telegram

### Ferramentas
- Nodemailer

---

## Fase 9 — Observabilidade
### Logs
- Logs estruturados
- Logs de erro

### Ferramentas
- Pino

### Métricas
- Tempo de scraping
- Quantidade de produtos processados
- Falhas

---

## Fase 10 — Segurança
### Adicionar
- Rate limit
- Helmet
- Validação de entrada
- Sanitização

### Ferramentas
- Zod

---

## Fase 11 — Deploy
### Docker
- Dockerfile
- docker-compose

### Hospedagem
- VPS
- Railway
- Render

### Banco online
- PostgreSQL remoto

---

## Fase 12 — Diferenciais fortes
- Histórico de preço com gráfico
- IA para resumo da melhor oferta
- Busca inteligente por similaridade de produtos
- Painel admin para:
  - Produtos monitorados
  - Scrapers quebrados
  - Status de filas

---

## Fase 13 — README Monstro
### Incluir no README
- Arquitetura
- Fluxo do sistema
- Tecnologias usadas
- Imagens e diagramas
- Endpoints
- Deploy
