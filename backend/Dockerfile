# ---------- Etapa 1: compilar el proyecto ----------
FROM node:22-alpine AS construccion
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- Etapa 2: imagen final ----------
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=construccion /app/dist ./dist
EXPOSE 3001
CMD ["node", "dist/main"]