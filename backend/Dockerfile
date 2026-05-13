FROM node:20-alpine

WORKDIR /app/backend

COPY backend/package.json backend/pnpm-lock.yaml ./
RUN npm install

COPY backend ./
COPY frontend /app/frontend
RUN npm run build
RUN npm prune --omit=dev

EXPOSE 4000
CMD ["node", "dist/server.js"]
