# Agregador de Preços

Sistema completo para agregar e monitorar preços de produtos em tempo real. Faz scraping automático da **Amazon** e **Mercado Livre**, salva histórico de preços e permite criar alertas quando o preço cai.

## 🎯 Funcionalidades

- **Scraping Automático**: Busca preços em Amazon e Mercado Livre
- **Histórico de Preços**: Mantém registro completo de variações de preço
- **Interface Web**: Dashboard funcional para testar e gerenciar produtos
- **API REST**: Endpoints completos para integração
- **Autenticação**: Sistema de usuários com JWT
- **Alertas de Preço**: Notificações quando o preço cai
- **Favoritos**: Salvar produtos favoritos
- **Banco de Dados**: PostgreSQL com Prisma ORM

## 🚀 Como começar

1. Copie o exemplo de ambiente:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Instale as dependências:
   ```bash
   cd backend
   npm install
   ```
3. Execute localmente:
   ```bash
   npm run dev
   ```

## 📋 Scripts disponíveis

Execute estes comandos dentro de `backend/`.

- `npm run dev` — inicia em modo de desenvolvimento
- `npm run build` — compila o TypeScript para JavaScript
- `npm run start` — executa o servidor compilado
- `npm run lint` — verifica código com ESLint
- `npm run format` — formata código com Prettier
- `npm run prisma:migrate` — executa migrations do banco
- `npm run prisma:seed` — popula dados iniciais

## 🔌 API Endpoints

### Autenticação
- `POST /auth/register` — criar nova conta
- `POST /auth/login` — fazer login e obter JWT token

### Produtos
- `GET /products` — listar todos os produtos
- `POST /products` — criar novo produto
- `GET /products/:id` — buscar produto por ID
- `GET /products/:id/history` — histórico de preços do produto

### Preços
- `POST /products/:id/prices` — adicionar preço manualmente

### Web Scraping (Novo!)
- `GET /api/scrape?searchTerm=iPhone` — buscar preços automaticamente na Amazon e Mercado Livre
- `POST /api/scrape-and-save` — buscar e salvar preços para um produto específico

### Usuário (Requer autenticação)
- `POST /users/favorites` — adicionar produto aos favoritos
- `POST /users/alerts` — criar alerta de preço
- `DELETE /users/alerts/:id` — remover alerta

## 🌐 Interface Web

O frontend está em `frontend/` e é servido automaticamente pelo backend.

### Como acessar
Após iniciar o servidor, abra no navegador:
```bash
http://localhost:4000
```

### Recursos da interface
- **Cadastrar Produto**: Adicione novos produtos para monitorar
- **Buscar Preços Automáticos**: Digite um termo de busca e veja preços em tempo real da Amazon e Mercado Livre
- **Salvar Preços**: Selecione um produto e salve automaticamente os preços encontrados
- **Listar Produtos**: Visualize todos os produtos com menor preço atualizado
- **Histórico**: Acompanhe a evolução de preços

## 🐳 Docker

Para executar com Docker Compose (inclui PostgreSQL):

```bash
docker compose up --build
```

Isso inicia:
- Backend na porta 4000
- PostgreSQL na porta 5432

## 📦 Dependências Principais

- **Express.js**: Framework web
- **TypeScript**: Tipagem estática
- **Prisma**: ORM para banco de dados
- **PostgreSQL**: Banco de dados
- **Axios + Cheerio**: Web scraping
- **JWT**: Autenticação

## 🔄 Fluxo de Uso

1. **Cadastre um produto**: Via frontend ou API
2. **Busque preços automaticamente**: Use a função de scraping
3. **Preços são salvos**: Histórico mantido no banco
4. **Configure alertas**: Receba notificações de quedas de preço
5. **Monitore**: Via interface web ou API

## 📝 Variáveis de Ambiente

Crie um arquivo `.env` dentro de `backend/`:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/agregador"
PORT=4000
JWT_SECRET=sua-chave-secreta-super-segura
```

Ver `backend/.env.example` para mais detalhes.

## 🛠️ Desenvolvimento

### Estrutura do projeto
```
backend/
  ├── src/
  │   ├── controllers/ # Lógica dos endpoints
  │   ├── routes/      # Definição de rotas
  │   ├── services/    # Lógica de negócio (scraping, etc)
  │   ├── middleware/  # Middlewares (autenticação, etc)
  │   ├── utils/       # Funções utilitárias
  │   └── app.ts       # Configuração Express
  ├── prisma/
  │   ├── schema.prisma
  │   ├── migrations/
  │   └── seed.ts
  └── package.json
frontend/
  ├── index.html       # Interface web
  ├── app.js           # Lógica frontend
  └── styles.css       # Estilos
```

### Primeiros passos
1. Copie `backend/.env.example` para `backend/.env`
2. Entre no backend: `cd backend`
3. Instale dependências: `npm install`
4. Configure o banco: `npm run prisma:migrate`
5. Popule dados de teste: `npm run prisma:seed`
6. Inicie o desenvolvimento: `npm run dev`

## � Próximos Passos

- [ ] Adicionar suporte para URLs diretas de produtos (Amazon, Mercado Livre)
- [ ] Expandir scraping para mais lojas (Casas Bahia, Magazine Luiza, etc)
- [ ] Implementar agendamento automático de scraping
- [ ] Melhorar seletores CSS conforme mudanças nos sites
- [ ] Adicionar cache com Redis
- [ ] Interface mobile responsiva
- [ ] Dashboard administrativo
- [ ] Sistema de notificações por email

## 🤝 Contribuições

Sugestões e pull requests são bem-vindos!

## 📄 Licença

MIT
