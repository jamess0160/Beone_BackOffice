# ---- build: compila o TypeScript em build/bundle.js (webpack) ----
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

# ---- runtime: só dependências de produção + bundle ----
FROM node:20-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/build ./build
# Lido do disco a cada requisição pelo AsyncHandler (Utils.getConstants), não entra no bundle
COPY Utils/constants.json ./Utils/constants.json

# 4000 = API HTTP, 4001 = Socket.IO
EXPOSE 4000 4001
CMD ["node", "build/bundle.js"]
