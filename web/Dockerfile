# ---- build: ui5 build -> dist/ + libs do bower ----
FROM node:20-alpine AS build
WORKDIR /app
# bower resolve os pacotes via git
RUN apk add --no-cache git

COPY package.json package-lock.json ./
# --ignore-scripts: o script "install" roda o bower, feito abaixo com --allow-root
RUN npm ci --ignore-scripts

COPY webapp/bower.json webapp/
RUN cd webapp && npx --yes bower install --allow-root

# Garante que os arquivos carregados pelo index.html existem. Versões fixas no bower.json:
# com "^", o axios 1.22+ veio sem a pasta dist/ e o front subia quebrado.
RUN cd webapp/bower_components \
    && for f in axios/dist/axios.min.js js-md5/build/md5.min.js moment/moment.js socket.io/client-dist/socket.io.min.js; do \
        test -f "$f" || { echo "ERRO: bower_components/$f nao encontrado (confira as versoes no webapp/bower.json)"; exit 1; }; \
    done

COPY . .
RUN npm run build

# ---- runtime: nginx servindo o app e fazendo proxy para a API ----
FROM nginx:1.27-alpine

COPY --from=build /app/dist /usr/share/nginx/html
# index.html carrega as libs do bower como scripts globais (excluídas do ui5 build)
COPY --from=build /app/webapp/bower_components /usr/share/nginx/html/bower_components

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
# Gera utils/env.js a partir de variáveis de ambiente no start do container
COPY docker/40-generate-env-js.sh /docker-entrypoint.d/40-generate-env-js.sh
RUN chmod +x /docker-entrypoint.d/40-generate-env-js.sh

EXPOSE 80
