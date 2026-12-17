# Beone BackOffice

Monorepo do BackOffice Beone.

| Pasta | Projeto | Origem |
|---|---|---|
| [api/](api/) | API REST + Socket.IO (Node.js, Express, Knex/Postgres) | `Beone_BackOffice_API_NodeJS`, trazido com `git subtree` (histórico preservado) |
| [web/](web/) | Front-end OpenUI5 + TypeScript | `Beone_BackOffice_Web_OpenUI5`, trazido com `git subtree` (histórico preservado) |

Cada projeto tem o seu `CLAUDE.md` com a arquitetura e os comandos de desenvolvimento. Para desenvolver, continue usando `npm start` dentro de `api/` e de `web/`.

## Docker

```
navegador ──► web (nginx :80, publicado em WEB_PORT, padrão 8080)
                ├── /            app OpenUI5 (dist + bower_components)
                ├── /api/*   ──► api:4000  (REST, o prefixo /api é removido)
                └── /socket.io ► api:4001  (Socket.IO / websocket)
api ──► Postgres externo (configurado em api/.env)
```

Só a porta do front fica exposta. Como o front e a API estão na mesma origem, não há CORS entre eles.

### Subir

1. Copie `api/exemple.env` para `api/.env` e preencha a conexão do banco e o `JWT_SECRET`.
   - `PORT` e `SOCKETPORT` são fixados pelo compose (4000/4001), não precisa mexer.
   - Banco rodando na própria máquina host: use `DB_HOST=host.docker.internal`.
2. Suba:
   ```bash
   docker compose up -d --build
   ```
3. Acesse `http://localhost:8080`.

### Variáveis

Variáveis lidas pelo `docker-compose.yml` (pelo shell ou por um `.env` na raiz):

| Variável | Padrão | Uso |
|---|---|---|
| `WEB_PORT` | `8080` | Porta publicada do front |
| `APP_ENVIRONMENT` | `Docker` | Rótulo do ambiente, que aparece no título e no app |

O `webapp/utils/env.js` não entra no build: o container do front gera esse arquivo no start ([web/docker/40-generate-env-js.sh](web/docker/40-generate-env-js.sh)) com `url: "/api"` e `socketConfig: "/"`. Para apontar para outra API, passe `API_URL` / `SOCKET_URL` ao serviço `web`.

### Logs da API

Os logs ficam no volume `api-logs` (`/app/Logs` no container). Para acompanhar a saída: `docker compose logs -f api`.

## Trazer mudanças dos repositórios antigos

Se ainda entrar algum commit nos repositórios originais antes de eles serem arquivados:

```bash
git subtree pull --prefix=api https://github.com/jamess0160/Beone_BackOffice_API_NodeJS.git master
git subtree pull --prefix=web https://github.com/jamess0160/Beone_BackOffice_Web_OpenUI5.git master
```
