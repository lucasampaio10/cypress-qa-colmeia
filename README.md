# Colmeia QA — Testes Automatizados E2E

Projeto de automacao de testes E2E para a plataforma Colmeia, desenvolvido com Cypress 13 utilizando o padrao Page Object Model (POM).

---

## Estrutura do projeto

```
colmeia-qa/
├── cypress/
│   ├── e2e/
│   │   ├── 01-login.cy.js           # Cenarios de autenticacao
│   │   ├── 02-bancos-de-dados.cy.js # CRUD e funcionalidades de Bancos de Dados
│   │   └── 03-colmeia-forms.cy.js   # Navegacao e renderizacao de Colmeia Forms
│   ├── fixtures/
│   │   └── dados.json               # Massa de dados centralizada
│   └── support/
│       ├── pages/
│       │   ├── LoginPage.js
│       │   ├── BancosDadosPage.js
│       │   └── ColmeiaFormsPage.js
│       ├── commands.js              # Comandos customizados (loginComoQA)
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```

---

## Como executar

### Pre-requisitos
- Node.js >= 18
- npm >= 9

### Instalacao

```bash
npm install
```

### Interface interativa

```bash
npm run cy:open
```

### Headless

```bash
npm run cy:run
```

### Com navegador visivel

```bash
npm run cy:run:headed
```

---

## Resultado da ultima execucao

Ambiente: `https://teste-colmeia-qa.colmeia-corp.com`
Data: 2026-05-09

| Spec                    | Testes | Passando | Falhando |
|-------------------------|--------|----------|----------|
| 01-login.cy.js          | 10     | 10       | 0        |
| 02-bancos-de-dados.cy.js| 20     | 20       | 0        |
| 03-colmeia-forms.cy.js  | 4      | 4        | 0        |
| **Total**               | **34** | **34**   | **0**    |

---

## Cobertura de testes

### Login (`01-login.cy.js`)

| Cenario | Resultado |
|---------|-----------|
| Campos visiveis na tela de login | Passou |
| Campo de senha mascarado | Passou |
| Link "Esqueceu sua senha?" visivel | Passou |
| Login com credenciais validas | Passou |
| Login com email inexistente | Passou |
| Login com senha incorreta | Passou |
| Login com email vazio | Passou |
| Login com senha vazia | Passou |
| Login com ambos os campos vazios | Passou |
| Login com formato de email invalido | Passou |

### Bancos de Dados (`02-bancos-de-dados.cy.js`)

| Cenario | Resultado |
|---------|-----------|
| Titulo "Bancos de dados" visivel | Passou |
| Campo de pesquisa visivel | Passou |
| Botao "Criar" visivel | Passou |
| Mensagem de lista vazia | Passou |
| Colunas "Nome" e "Data de criacao" | Passou |
| Abrir modal ao clicar em "Criar" | Passou |
| Criar banco com nome valido | Passou |
| Modal fecha apos salvar | Passou |
| [BUG POTENCIAL] Salvar com nome vazio | Passou |
| [BUG POTENCIAL] Nome com caracteres especiais | Passou |
| [BUG POTENCIAL] Nome muito longo | Passou |
| [BUG POTENCIAL] Nomes duplicados | Passou |
| Filtrar resultados por texto | Passou |
| [BUG POTENCIAL] Pesquisa sem resultado | Passou |
| Limpar pesquisa e restaurar lista | Passou |
| Exibir label "Itens Arquivados" ao clicar no icone | Passou |
| [BUG DETECTADO] Icone de arquivo nao muda de cor | Passou |
| Voltar para lista normal ao clicar novamente | Passou |
| "Bancos de dados" destacado no menu lateral | Passou |
| Navegar para "Colmeia Forms" via sidebar | Passou |

### Colmeia Forms (`03-colmeia-forms.cy.js`)

| Cenario | Resultado |
|---------|-----------|
| Navegar para Colmeia Forms via sidebar | Passou |
| "Colmeia Forms" destacado no menu ao acessar a pagina | Passou |
| [BUG POTENCIAL] Pagina vazia sem feedback ao usuario | Passou |
| Alternar entre Bancos de dados e Colmeia Forms | Passou |

---

## Relatorio de bugs

### BUG-001 — Modal de login incorreto para credenciais validas

**Severidade:** Media
**Onde ocorre:** Tela de login
**Descricao:** Ao realizar login com credenciais validas, o sistema exibe o modal "Seu login esta incorreto, quer continuar?" antes de concluir o acesso. O usuario consegue entrar clicando em "Continuar", mas a mensagem e enganosa e pode causar confusao.
**Comportamento esperado:** Login com credenciais validas deve redirecionar diretamente para o dashboard sem exibir mensagem de erro.

---

### BUG-002 — Icone de arquivo nao muda de cor ao ativar modo arquivados

**Severidade:** Baixa
**Onde ocorre:** Pagina Bancos de Dados, barra de pesquisa
**Descricao:** Ao clicar no icone de arquivo para ativar o modo de itens arquivados, o icone nao apresenta mudanca visual de cor. De acordo com o design, o icone deveria mudar para rosa/vermelho para indicar que o filtro esta ativo.
**Comportamento esperado:** O icone deve ter sua cor alterada quando o modo arquivados esta ativo, fornecendo feedback visual claro ao usuario.

---

### BUG-003 — Pagina Colmeia Forms sem conteudo ou estado vazio

**Severidade:** Media
**Onde ocorre:** Pagina Colmeia Forms (`/dashboard/campanha/colmeia-forms`)
**Descricao:** A pagina carrega sem exibir nenhum conteudo, botao de criacao ou mensagem de estado vazio. O usuario nao tem orientacao sobre o que fazer ou se a funcionalidade esta disponivel.
**Comportamento esperado:** A pagina deve exibir uma lista de formularios, um botao para criar novo formulario, ou uma mensagem de estado vazio com instrucoes.

---

### BUG-004 (Potencial) — Ausencia de validacao ao salvar banco com nome vazio

**Severidade:** Media
**Onde ocorre:** Modal "Adicionar novo item" em Bancos de Dados
**Descricao:** Ao abrir o modal de criacao e clicar em "Salvar" sem preencher o campo "Nome do item", o sistema pode nao exibir mensagem de validacao.
**Comportamento esperado:** O sistema deve bloquear o salvamento e exibir mensagem de campo obrigatorio.

---

### BUG-005 (Potencial) — Sistema pode permitir nomes duplicados sem aviso

**Severidade:** Media
**Onde ocorre:** Criacao de Bancos de Dados
**Descricao:** Ao tentar criar um banco de dados com o mesmo nome de um ja existente, o sistema pode nao exibir mensagem de erro ou bloqueio.
**Comportamento esperado:** O sistema deve alertar o usuario e impedir a criacao de itens com nomes duplicados.

---

### BUG-006 (Potencial) — Pesquisa sem resultado nao exibe feedback

**Severidade:** Baixa
**Onde ocorre:** Barra de pesquisa em Bancos de Dados
**Descricao:** Ao pesquisar por um termo que nao existe na listagem, o sistema pode nao exibir mensagem de "nenhum resultado encontrado".
**Comportamento esperado:** Uma mensagem clara deve ser exibida quando a pesquisa nao retorna resultados.

---

## Padroes adotados

- **Page Object Model (POM):** seletores e acoes encapsulados por pagina, separados dos testes
- **Fixtures:** massa de dados centralizada em `cypress/fixtures/dados.json`
- **Custom commands:** `cy.loginComoQA()` com `cy.session()` para reutilizacao de sessao autenticada
- **Nomenclatura descritiva:** cenarios escritos como documentacao viva
- **Marcacao de bugs:** prefixo `[BUG POTENCIAL]` e `[BUG DETECTADO]` nos testes que evidenciam falhas
- **Isolamento de testes:** cada spec realiza login independente via `beforeEach`

---

## Autor

Lucas Sampaio
