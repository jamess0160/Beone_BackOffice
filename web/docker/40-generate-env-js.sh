#!/bin/sh
# Executado pelo entrypoint do nginx antes de subir o servidor.
# Substitui o webapp/utils/env.js de desenvolvimento (excluído do ui5 build).
set -e

mkdir -p /usr/share/nginx/html/utils

cat > /usr/share/nginx/html/utils/env.js <<JS
globalThis.env = {
    url: "${API_URL:-/api}",
    socketConfig: "${SOCKET_URL:-/}",
    enviroment: "${APP_ENVIRONMENT:-Docker}"
}
JS

echo "env.js gerado: url=${API_URL:-/api} socketConfig=${SOCKET_URL:-/} enviroment=${APP_ENVIRONMENT:-Docker}"
