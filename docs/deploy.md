# Deploy — Beone BackOffice

Guia para subir o BackOffice Beone em um servidor com Docker: a instalação inicial (primeiro deploy) e as atualizações seguintes.

## Índice

1. [Visão geral](#1-visão-geral)
2. [Pré-requisitos do servidor](#2-pré-requisitos-do-servidor)
3. [Primeiro deploy](#3-primeiro-deploy)
   - [3.1 Clonar o repositório](#31-clonar-o-repositório)
   - [3.2 Configurar a API (api/.env)](#32-configurar-a-api-apienv)
   - [3.3 Liberar o Postgres do servidor para os containers](#33-liberar-o-postgres-do-servidor-para-os-containers)
   - [3.4 Configurar o compose (.env da raiz)](#34-configurar-o-compose-env-da-raiz)
   - [3.5 Construir e subir](#35-construir-e-subir)
   - [3.6 Verificar](#36-verificar)
   - [3.7 HTTPS e domínio (opcional)](#37-https-e-domínio-opcional)
4. [Deploys seguintes](#4-deploys-seguintes)
   - [4.1 Atualização de código](#41-atualização-de-código)
   - [4.2 Mudança só de configuração](#42-mudança-só-de-configuração)
   - [4.3 Mudanças no banco de dados](#43-mudanças-no-banco-de-dados)
5. [Rollback](#5-rollback)
6. [Operação do dia a dia](#6-operação-do-dia-a-dia)
7. [Solução de problemas](#7-solução-de-problemas)
8. [Checklist rápido](#8-checklist-rápido)

---

## 1. Visão geral

O sistema sobe com `docker compose` em dois containers. O banco Postgres **fica fora do compose**: é o Postgres que já está instalado direto no Linux do servidor, e a API se conecta a ele pelo nome `host.docker.internal`.

```
navegador ──► web  (nginx, porta 80 do container → WEB_PORT no host, padrão 8080)
                ├── /             app OpenUI5 (arquivos estáticos)
                ├── /api/*    ──► api:4000   (REST; o nginx remove o prefixo /api)
                └── /socket.io ─► api:4001   (Socket.IO / websocket)

api ──► host.docker.internal:5432 ──► Postgres instalado no servidor
        (rede dos containers: 172.30.0.0/24, liberada no pg_hba.conf e no firewall)
```

| Serviço | Imagem / build | Porta exposta no host | Configuração |
|---|---|---|---|
| `web` | `web/Dockerfile` (ui5 build + nginx) | `WEB_PORT` (padrão `8080`) | `.env` da raiz (`WEB_PORT`, `APP_ENVIRONMENT`) |
| `api` | `api/Dockerfile` (webpack + node 20) | nenhuma: só é acessada pelo `web` | `api/.env` |

Algumas consequências desse desenho:
- Só a porta do `web` fica aberta. A API e o socket não são acessíveis de fora, a não ser pelo proxy do nginx.
- O front e a API ficam na mesma origem, então não há configuração de CORS para fazer.
- O arquivo `web/webapp/utils/env.js`, usado em desenvolvimento, **não vai para a imagem**. O container `web` gera esse arquivo toda vez que sobe (`web/docker/40-generate-env-js.sh`).
- Os logs da API ficam no volume Docker `api-logs`, então não se perdem quando a imagem é recriada.

---

## 2. Pré-requisitos do servidor

| Item | Detalhe |
|---|---|
| Docker Engine | 24 ou mais recente, com o plugin **Docker Compose v2** (comando `docker compose`, sem hífen) |
| Git | Para clonar e atualizar o repositório |
| Acesso à internet durante o build | O build baixa pacotes do npm, as libs do bower (via GitHub) e as bibliotecas do UI5 |
| Acesso à internet nos navegadores dos usuários | O `index.html` carrega o UI5 de `openui5.hana.ondemand.com` e o Chart.js do `cdn.jsdelivr.net` |
| Postgres | Instalado no próprio servidor, com o banco e as tabelas já criados. Acesso `sudo` para editar `postgresql.conf` e `pg_hba.conf` (seção 3.3) |
| Porta livre | A porta escolhida em `WEB_PORT` (padrão `8080`), liberada no firewall |
| Acesso ao GitHub | Permissão de leitura em `jamess0160/Beone_BackOffice` (HTTPS com token ou chave SSH) |

Para conferir:

```bash
docker --version
docker compose version
git --version
```

---

## 3. Primeiro deploy

### 3.1 Clonar o repositório

Escolha uma pasta fixa para o sistema. O resto deste guia usa `/opt/beone`.

```bash
sudo mkdir -p /opt/beone
sudo chown "$USER" /opt/beone
git clone https://github.com/jamess0160/Beone_BackOffice.git /opt/beone/Beone_BackOffice
cd /opt/beone/Beone_BackOffice
```

### 3.2 Configurar a API (`api/.env`)

O arquivo `api/.env` **não fica no git**, porque contém senhas. Crie a partir do modelo:

```bash
cp api/exemple.env api/.env
nano api/.env
```

| Variável | Obrigatória | Exemplo | Observação |
|---|---|---|---|
| `DB_CLIENT` | sim | `pg` | Cliente do knex. O banco do BackOffice é Postgres, então use `pg` |
| `DB_HOST` | sim | `host.docker.internal` | **Não use `localhost`**: veja a seção 3.3 |
| `DB_PORT` | não | `5432` | Sem valor, usa a porta padrão do Postgres |
| `DB_LOGIN` | sim | `beone` | Usuário do banco |
| `DB_PASSWORD` | sim | `********` | Senha do banco |
| `DB_SCHEMA` | sim | `beone_backoffice` | Nome do banco (database) |
| `JWT_SECRET` | sim | texto longo e aleatório | Gere com `openssl rand -hex 32`. **Se mudar, todos os usuários são deslogados** |
| `PORT` / `SOCKETPORT` | não | — | Ignorados no Docker: o compose fixa 4000/4001 |

> **Por que não `localhost`:** dentro do container, `localhost` é o próprio container. O Postgres instalado no servidor é acessado por `host.docker.internal`, e precisa ser liberado para a rede do Docker, como mostra a seção 3.3. Se um dia o banco for para outro servidor, use o IP ou o hostname dele e libere a faixa de IP do servidor do Docker no `pg_hba.conf` do banco.

Restrinja a permissão do arquivo:

```bash
chmod 600 api/.env
```

### 3.3 Liberar o Postgres do servidor para os containers

O Postgres está instalado direto no Linux e hoje só aceita conexões de `localhost`. Dentro do container, `localhost` é o próprio container, não o servidor. Por isso a API conecta por `host.docker.internal`, um nome que o compose aponta para o servidor (`extra_hosts: host-gateway`), e o Postgres precisa aceitar as conexões que chegam da rede do Docker.

Essa rede tem uma faixa fixa, definida no `docker-compose.yml`: **`172.30.0.0/24`**. Os passos abaixo liberam o acesso **só para essa faixa**, então o Postgres continua fechado para o resto da rede.

> Se `172.30.0.0/24` já for usada na rede da empresa, troque a faixa no `docker-compose.yml` (`networks.default.ipam.config.subnet`) **e** em todos os comandos abaixo.

**1. Localize os arquivos de configuração**

```bash
sudo -u postgres psql -c 'SHOW config_file' -c 'SHOW hba_file'
```

Em Debian/Ubuntu, normalmente ficam em `/etc/postgresql/<versão>/main/`.

**2. `postgresql.conf`: escutar além do localhost**

```
listen_addresses = '*'
```

Usamos `'*'`, e não o IP da rede do Docker, porque no boot o Postgres costuma iniciar antes do Docker. Se ele tentar escutar num IP que ainda não existe, falha ao subir. Quem restringe o acesso são o `pg_hba.conf` e o firewall (passos 3 e 4).

**3. `pg_hba.conf`: liberar só a rede do Docker, só para o banco e o usuário do sistema**

Adicione ao final, trocando pelos valores de `DB_SCHEMA` e `DB_LOGIN` do `api/.env`:

```
# BackOffice Beone (containers Docker)
host    <DB_SCHEMA>    <DB_LOGIN>    172.30.0.0/24    scram-sha-256
```

> Para saber se as senhas do banco são `scram-sha-256` ou `md5`: `sudo -u postgres psql -c 'SHOW password_encryption'`. Se o usuário foi criado com `md5`, use `md5` na regra.

**4. Reinicie o Postgres**

```bash
sudo systemctl restart postgresql
```

**5. Firewall: liberar a porta 5432 só para a rede do Docker**

Com `listen_addresses = '*'`, o firewall é o que garante que a porta 5432 não fica aberta para fora. Com `ufw`:

```bash
sudo ufw allow from 172.30.0.0/24 to any port 5432 proto tcp
sudo ufw status
```

Confira que **não existe** uma regra liberando a 5432 para qualquer origem (`5432 ALLOW Anywhere`). Se o servidor usa outro firewall (`firewalld`, `iptables`, um firewall da nuvem), aplique a regra equivalente: entrada TCP 5432 permitida só de `172.30.0.0/24`.

**6. `api/.env`**

```
DB_HOST=host.docker.internal
```

Os outros dados (porta, usuário, senha, banco) continuam os mesmos de hoje.

**7. Testar** (depois de subir os containers, seção 3.5)

```bash
# porta alcançável a partir do container
docker compose exec api sh -c 'nc -zv host.docker.internal "${DB_PORT:-5432}"'

# a API conectou (sem ECONNREFUSED / no pg_hba.conf entry)
docker compose logs api --tail 30

# no servidor: o Postgres está escutando em 0.0.0.0:5432
sudo ss -ltnp | grep 5432
```

Por último, **de outra máquina da rede**, tente conectar no IP do servidor na porta 5432 (`nc -zv <ip-do-servidor> 5432`). A conexão tem que ser **recusada ou dar timeout**. Se conectar, o firewall do passo 5 não está ativo.

### 3.4 Configurar o compose (`.env` da raiz)

Este arquivo é opcional. Sem ele, valem os padrões (porta `8080`, rótulo `Docker`).

```bash
cat > .env <<'EOF'
WEB_PORT=8080
APP_ENVIRONMENT=Produção - V1.0
EOF
```

| Variável | Padrão | Uso |
|---|---|---|
| `WEB_PORT` | `8080` | Porta do servidor onde o sistema fica acessível |
| `APP_ENVIRONMENT` | `Docker` | Rótulo do ambiente, que aparece no título da aba e dentro do app |

> O `.env` da raiz e o `api/.env` são arquivos diferentes. O da raiz configura o **compose**. O de `api/` configura a **aplicação**.

### 3.5 Construir e subir

```bash
docker compose up -d --build
```

O primeiro build demora alguns minutos, porque baixa as dependências do npm, do bower e do UI5. Os builds seguintes aproveitam o cache do Docker e ficam mais rápidos.

### 3.6 Verificar

1. **Containers no ar**: os dois devem aparecer com o status `running`.
   ```bash
   docker compose ps
   ```
2. **API iniciou**: o log deve mostrar `Aplicação rodando em: http://localhost:4000`, sem erros de conexão com o banco.
   ```bash
   docker compose logs api --tail 50
   ```
3. **Proxy até a API**: a resposta deve ser `API BASE Funcionando`.
   ```bash
   curl http://localhost:8080/api/
   ```
4. **Configuração do front**: confira se `url`, `socketConfig` e `enviroment` vieram com os valores esperados.
   ```bash
   curl http://localhost:8080/utils/env.js
   ```
5. **No navegador**: abra `http://<servidor>:8080` e faça login com um usuário real.
   - Abra uma tela que carrega dados, por exemplo Biblioteca → Consulta de livros.
   - No DevTools (F12) → Network, confira que as chamadas vão para `/api/...` e respondem com status 200. Confira também que existe uma conexão `socket.io` com status 101 (websocket).

### 3.7 HTTPS e domínio (opcional)

O container `web` só fala HTTP. Para publicar com domínio e HTTPS, coloque um proxy reverso do servidor na frente, como nginx, Caddy ou Traefik, apontando para `http://127.0.0.1:${WEB_PORT}`. A configuração do proxy precisa **repassar websocket**: sem isso, o socket não conecta.

Exemplo com nginx no host:

```nginx
server {
    listen 443 ssl;
    server_name backoffice.exemplo.com.br;
    # ssl_certificate / ssl_certificate_key ...

    location / {
        proxy_pass http://127.0.0.1:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_read_timeout 1h;
    }
}
```

Nesse caso, publique a porta só para o próprio servidor: no `.env` da raiz, use `WEB_PORT=127.0.0.1:8080`.

> O `proxy_read_timeout` alto é importante. Em várias operações (devolução com multa, renovação de assinatura, remover reserva), a API **segura a requisição por até 1 minuto** esperando o operador responder Sim/Não no navegador. Um timeout menor que isso corta a operação no meio.

---

## 4. Deploys seguintes

### 4.1 Atualização de código

```bash
cd /opt/beone/Beone_BackOffice

# 1. Anote a versão atual, para o caso de precisar voltar (seção 5)
git log --oneline -1

# 2. Baixe a nova versão
git pull

# 3. Se houver script de banco nesta versão, aplique agora (seção 4.3)

# 4. Reconstrua e recrie os containers que mudaram
docker compose up -d --build

# 5. Verifique (seção 3.6: logs, curl /api/, login)
docker compose ps
docker compose logs api --tail 50

# 6. Remova imagens antigas sem uso, para liberar disco
docker image prune -f
```

Comportamento esperado durante a atualização:
- O `docker compose up -d --build` só recria os containers cuja imagem mudou. A indisponibilidade costuma ser de alguns segundos.
- Se a API for recriada, as operações que estiverem esperando resposta do operador no momento (Sim/Não) são perdidas. **Prefira fazer o deploy fora do horário de uso.**
- Os usuários que estão com o sistema aberto precisam **recarregar a página** (F5) para pegar o front novo. Se alguém continuar vendo a tela antiga, peça um recarregamento forçado (Ctrl+F5).

Para fixar versões, é recomendado criar uma tag em cada release e fazer o deploy pela tag:

```bash
# na máquina de desenvolvimento
git tag -a v1.1.0 -m "Biblioteca: cancelar reserva e consulta com empréstimo/reserva"
git push origin v1.1.0

# no servidor
git fetch --tags
git checkout v1.1.0
docker compose up -d --build
```

### 4.2 Mudança só de configuração

| O que mudou | Comando |
|---|---|
| `api/.env` (banco, JWT etc.) | `docker compose up -d --force-recreate api` |
| `.env` da raiz (`WEB_PORT`, `APP_ENVIRONMENT`) | `docker compose up -d` |

> `docker compose restart` **não** relê o `env_file`. Depois de mudar `api/.env`, o container precisa ser **recriado** (`up -d --force-recreate`).

### 4.3 Mudanças no banco de dados

O projeto **não tem migrations**: o schema do banco é mantido manualmente. Por isso:

1. Quando uma versão precisar de mudança no banco (tabela ou coluna nova), o script SQL tem que acompanhar a release, por exemplo em `docs/sql/<versão>.sql`.
2. **Faça backup antes** de aplicar:
   ```bash
   pg_dump -h <host> -U <usuario> -d <banco> -F c -f backup_$(date +%Y%m%d_%H%M).dump
   ```
3. Aplique o script **antes** de subir o código novo, quando a mudança for compatível com a versão anterior (como adicionar uma coluna ou tabela). Se a mudança quebrar a versão anterior (como renomear ou remover algo), pare a API, aplique o script e suba a versão nova:
   ```bash
   docker compose stop api
   psql -h <host> -U <usuario> -d <banco> -f docs/sql/<versão>.sql
   docker compose up -d --build
   ```

---

## 5. Rollback

Para voltar para a versão anterior:

```bash
cd /opt/beone/Beone_BackOffice
git log --oneline -10                 # encontre o commit ou a tag anterior
git checkout <commit-ou-tag>
docker compose up -d --build
```

Depois que o problema for corrigido e houver uma versão nova, volte para a branch:

```bash
git checkout master
git pull
docker compose up -d --build
```

> Se a versão nova aplicou um script de banco que não é compatível com a anterior, o rollback do código **também precisa** do rollback do banco. Use o backup da seção 4.3 ou um script de reversão.

---

## 6. Operação do dia a dia

| Tarefa | Comando |
|---|---|
| Ver o status | `docker compose ps` |
| Logs ao vivo da API | `docker compose logs -f api` |
| Logs do nginx (acessos/erros) | `docker compose logs -f web` |
| Reiniciar a API | `docker compose restart api` |
| Parar tudo | `docker compose down` (mantém o volume de logs) |
| Subir de novo | `docker compose up -d` |
| Abrir um terminal na API | `docker compose exec api sh` |
| Logs em arquivo da API (winston, rotacionados por 7 dias) | `docker compose exec api ls -R /app/Logs` |
| Uso de disco do Docker | `docker system df` |

Os containers usam `restart: unless-stopped`: voltam sozinhos depois de um reboot do servidor, desde que o serviço do Docker inicie com o sistema (`sudo systemctl enable docker`).

> **Não use `docker compose down -v`**: o `-v` apaga o volume `api-logs`.

---

## 7. Solução de problemas

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| `env file .../api/.env not found` ao subir | O `api/.env` não foi criado | Seção 3.2 |
| A API reinicia em loop ou os logs mostram `ECONNREFUSED` / `getaddrinfo` com o banco | `DB_HOST=localhost`; Postgres ainda com `listen_addresses = 'localhost'` (falta restart); ou firewall bloqueando a 172.30.0.0/24 | Seção 3.3, passos 2, 4, 5 e 6. Teste com `docker compose exec api sh -c 'nc -zv "$DB_HOST" "${DB_PORT:-5432}"'` |
| `no pg_hba.conf entry for host "172.30.0.x"` | Falta a regra da rede do Docker no `pg_hba.conf`, ou o banco/usuário da regra não confere com o `api/.env` | Seção 3.3, passos 3 e 4 |
| `password authentication failed` | Senha errada, ou o método da regra (`scram-sha-256`/`md5`) não bate com o do usuário | Corrija o `api/.env` e recrie a API (seção 4.2), ou ajuste o método no `pg_hba.conf` |
| A rede do compose não sobe: `Pool overlaps with other one on this address space` | A faixa `172.30.0.0/24` já está em uso no servidor | Troque a faixa no `docker-compose.yml` e no `pg_hba.conf`/firewall (seção 3.3) |
| A tela abre, mas as chamadas dão **502 Bad Gateway** (atrás da Cloudflare aparece como `origin_bad_gateway`) | O container `api` está parado, ou cai a cada requisição e reinicia | `docker compose ps` (veja se o `Up` fica reiniciando) e `docker compose logs api`. Um `ENOENT ... /app/Utils/constants.json` indica uma imagem antiga, de antes da correção no `api/Dockerfile`: rode `git pull` e `docker compose up -d --build` |
| `/api/` responde (`API BASE Funcionando`), mas o login dá 502 | A rota `GET /` não passa pelo `AsyncHandler`; as outras rotas passam e é nelas que a API cai | Mesma verificação da linha acima: `docker compose logs api` mostra o erro |
| Login funciona, mas os avisos Sim/Não nunca aparecem, ou o socket fica reconectando | Websocket bloqueado por um proxy na frente | Seção 3.7: os headers `Upgrade`/`Connection` precisam ser repassados |
| Operações com pergunta ao operador dão timeout em ~60s | `proxy_read_timeout` baixo no proxy externo | Aumente para pelo menos 120s (seção 3.7) |
| Usuários deslogados depois do deploy | `JWT_SECRET` mudou | Esperado. Mantenha o mesmo valor entre deploys |
| Tela antiga depois do deploy | Cache do navegador | Ctrl+F5. Confira se o `web` foi recriado (`docker compose ps`, coluna CREATED) |
| Rótulo de ambiente ou URL errada no front | `env.js` gerado com outras variáveis | `curl http://localhost:8080/utils/env.js` e ajuste o `.env` da raiz |
| No build do `web`: erro no `bower install` | Sem acesso ao GitHub durante o build | Libere a saída para `github.com` e o registro do npm |
| No build do `web`: `ERRO: bower_components/... nao encontrado`, ou no navegador as libs (axios, md5, moment, socket.io) dão 404 | Uma versão do bower veio sem o arquivo que o `index.html` carrega | As versões em `web/webapp/bower.json` precisam ser **exatas** (sem `^`). Para atualizar uma lib, teste a versão nova localmente antes de mudar o `bower.json` |
| O container `web` sobe e cai com `not found` em `40-generate-env-js.sh` | O script foi salvo com quebra de linha CRLF (checkout no Windows) | O `.gitattributes` força LF. Se o arquivo foi editado fora do git, converta com `dos2unix web/docker/40-generate-env-js.sh` |
| `port is already allocated` | `WEB_PORT` em uso por outro serviço | Troque o `WEB_PORT` no `.env` da raiz |

---

## 8. Checklist rápido

**Primeiro deploy**
- [ ] Docker e Compose v2 instalados; serviço do Docker habilitado no boot
- [ ] Repositório clonado em `/opt/beone/Beone_BackOffice`
- [ ] `api/.env` criado e preenchido, com `chmod 600`
- [ ] Postgres: `listen_addresses = '*'`, regra da `172.30.0.0/24` no `pg_hba.conf`, `systemctl restart postgresql`
- [ ] Firewall: 5432 liberada só para `172.30.0.0/24`; conexão de outra máquina na 5432 recusada
- [ ] `DB_HOST=host.docker.internal` no `api/.env`
- [ ] `.env` da raiz com `WEB_PORT` e `APP_ENVIRONMENT`
- [ ] `docker compose up -d --build` sem erros
- [ ] `curl http://localhost:8080/api/` → `API BASE Funcionando`
- [ ] Login, uma tela com dados e o socket conectado no navegador
- [ ] (Opcional) proxy HTTPS com websocket e timeout ≥ 120s

**Cada deploy seguinte**
- [ ] Versão atual anotada (`git log --oneline -1`)
- [ ] Backup do banco e script aplicado, se a versão tiver mudança de banco
- [ ] `git pull` (ou `git checkout <tag>`)
- [ ] `docker compose up -d --build`
- [ ] Logs da API sem erros, `curl /api/` respondendo, login funcionando
- [ ] `docker image prune -f`
- [ ] Usuários avisados para recarregar a página
