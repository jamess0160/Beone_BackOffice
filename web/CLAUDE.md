# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Visão geral

Front-end OpenUI5 + TypeScript do BackOffice Beone (namespace UI5 `bti_framework`). É uma SPA que fala com uma API REST separada (axios) e um servidor Socket.IO. Os módulos de negócio atuais são `base` (login, usuários, permissões, shell), `Biblioteca` e `Cantina`.

## Comandos

```bash
npm install                     # o script "install" também roda `npx bower install` dentro de webapp/
cd webapp && npx bower install  # libs de runtime (axios, moment, js-md5, socket.io) em webapp/bower_components
npm start                       # ui5 serve na porta 8080, transpila TS em tempo real + livereload
npm run ts                      # checagem de tipos (tsc --noEmit) — é a única verificação automática do projeto
npm run build                   # ui5 build --clean-dest -> dist/
```

- Não há suíte de testes nem configuração de ESLint no repositório (karma/wdio/eslint aparecem só como devDependencies). Para validar mudanças use `npm run ts` e a execução no navegador.
- `ui5-dist.yaml` serve a pasta `dist/` já buildada.
- Endpoints da API/socket e o rótulo do ambiente vêm de [webapp/utils/env.js](webapp/utils/env.js) (`globalThis.env`), carregado por `index.html` e excluído do build — cada ambiente fornece o seu.

## Arquitetura

### Bootstrap e globais
- [webapp/index.html](webapp/index.html) carrega o UI5 do CDN, `env.js`, as libs do bower e o Chart.js como **scripts globais**, e configura o axios (`baseURL`, header `Authorization` vindo de `localStorage.token`, header `Messagekey` aleatório por aba).
- Por isso `axios`, `md5`, `Chart`, `io` são usados sem import; os tipos estão em [webapp/utils/globals.d.ts](webapp/utils/globals.d.ts). `moment` é mapeado via `sap.ui.loader.config` e pode ser importado (`import moment from "moment"`).
- Imports internos usam o alias `bti_framework/...` → `webapp/...` (tsconfig `paths` + resourceroots do UI5).

### Módulos, rotas e menu
- `manifest.json` tem `routes: []`. As rotas são registradas em runtime por [webapp/Component.ts](webapp/Component.ts) a partir de `modulesRoutes` em [webapp/modules/index.ts](webapp/modules/index.ts), que agrega o `*ModuleRoutes` de cada módulo.
- Cada `webapp/modules/<Modulo>/index.ts` faz duas coisas: exporta suas rotas (`view: "<Modulo>.pages.<Pagina>.index"`, relativo a `viewPath: bti_framework.modules`) e chama `modulesMenus.push(...)` para registrar o menu lateral com `Key`s de permissão (incluindo `InternalPermissions` para permissões dentro da página).
- **Novo módulo**: criar `modules/<Modulo>/index.ts` e adicioná-lo a `modules/index.ts`. **Nova página**: adicionar rota + item de menu no `index.ts` do módulo.
- Permissões: o usuário logado (`getSelf`) fica no model de componente `dadosUsuario`; `user.permissions[].Key` é comparado com as `Key`s do menu (ver `modules/base/utils/getUserPermission.ts` / `getUserModules.ts`).
- O shell da aplicação (rootView) é `modules/base/pages/app` — ele carrega o usuário, redireciona para login em 401 e monta o menu.

### Estrutura de uma página
```
modules/<Modulo>/pages/<Pagina>/
  index.view.xml          # view XML
  config.controller.ts    # controller (estende utils/base/BaseController)
  sections/               # lógica da página, em classes BaseSection
modules/<Modulo>/connections/*.connection.ts   # chamadas à API
```
- **Controller fino**: o controller instancia sections como propriedades (`private readonly X = new X(this)`) e cada handler só delega para `X.run()`. Estado compartilhado (ex.: `selectedRow`) e sections usadas por outras sections (ex.: `LoadData`) ficam públicos no controller.
- **Sections** estendem [webapp/utils/base/BaseSection.ts](webapp/utils/base/BaseSection.ts) (`run()` público + métodos privados; acesso ao controller via `this.instance`). Subpastas usuais: `sections/onInit/`, `sections/actions/`, `sections/fields/`, mais um `type.ts` com o namespace de tipos da página. Segue o padrão de sections das instruções globais do usuário (um `run` público, privados só chamados por ele, sub-fluxos viram nova section em arquivo próprio).
- **Connections**: classe com métodos async que retornam `data` do axios, exportada como singleton `<Modulo>_<Recurso>_Connection(s)`. Parâmetros de rota seguem o formato `/Modulo/Recurso/IdCampo=${id}`.
- Tipos das tabelas do banco ficam centralizados em [webapp/utils/Database.ts](webapp/utils/Database.ts) (`namespace Database`).

### Frame (componentes reutilizáveis)
[webapp/Frame/](webapp/Frame/) contém fragments com controller próprio, carregados dinamicamente por `FrameComponents.loadComponent` (cria `<path>.config` + `<path>.index` e retorna `{ component, ...métodos }`):
- `controlsController.renderTable(...)` — tabela padrão (`sap.ui.table`) com colunas/formatters declarativos e um JSONModel.
- `controlsController.renderDinamycForm(...)` — formulário dinâmico.
- `templatesController.renderRegister(...)` — tela de CRUD genérica ("Cadastros"). As páginas de cadastro passam uma lista de abas e um objeto `registerData` (ver `modules/*/pages/Cadastro/registerData/*.controller.ts`) declarando endpoints `get/post/put/delete`, colunas e campos (componente UI5 + props + `customData.required/path`). Para cadastro simples, prefira estender esse template em vez de criar página nova.

O componente retornado é inserido na view manualmente (ex.: `getById<DynamicPage>("page").setContent(table.component)`).

### Utilitários
- [webapp/utils/Utils/Utils.ts](webapp/utils/Utils/Utils.ts) — singleton `utils`: `HandleError.run(error, msg)` (padrão para erros de API), `Formatters` (ex.: `priceFormatter`), `pooling(fn, ms, errorMsg, instance)` (refresh periódico que pausa quando a aba está oculta ou a rota mudou e para no primeiro erro), `asyncMessageBox`, export CSV.
- [webapp/utils/events.ts](webapp/utils/events.ts) — barramento de eventos interno tipado (`RegisteredEvents`).
- [webapp/utils/socket.ts](webapp/utils/socket.ts) — conexão Socket.IO com rooms/cache keys; o servidor pode emitir `reload` para recarregar os clientes.

## Convenções
- Textos de UI, mensagens e nomes de páginas em português; nomes de campos seguem o banco (PascalCase, `IdXxx`, `CreatedDate`).
- Versão do OpenUI5: `ui5.yaml` aponta 1.109 para o tooling, mas o runtime vem do CDN (`sdk.openui5.org`, versão mais recente) e o manifest exige mínimo 1.115 — evite APIs muito novas ou removidas sem checar.
