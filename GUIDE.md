# GUIDE.md — Guia do Projeto Loja Aquário LP

Este guia é a referência principal para **desenvolvedores e IAs** que forem alterar este repositório. Leia este arquivo e o [TIMELINE.md](./TIMELINE.md) **antes** de começar qualquer alteração.

---

## 1. Sobre o projeto

Landing page institucional de impacto da **Loja Aquário** (*"Há 52 anos, vestindo gerações."*).

- **Objetivo principal:** impactar visualmente logo na entrada e **redirecionar visitantes para WhatsApp, Instagram, telefone e loja física** (não é um e-commerce).
- **Textos oficiais:**
  - Slogan: `Há 52 anos, vestindo gerações.`
  - História/missão: `Há mais de 52 anos, nossa missão é oferecer produtos de qualidade, conforto e estilo para nossos clientes. Ao longo dessa trajetória, construímos uma história baseada em confiança, atendimento próximo e compromisso com cada pessoa que escolhe comprar conosco.`
  - Fechamento: `A Loja Aquário está sempre pronta para atender você.`

---

## 2. Stack e comandos

- **Framework:** Astro (`^7.5.4`) — saída estática (`static`)
- **Estilos:** Tailwind CSS v4 via plugin `@tailwindcss/vite`
- **Fontes:** `Instrument Serif` (títulos) + `Instrument Sans` (corpo/UI), carregadas via Google Fonts em `src/components/common/Seo.astro`
- **Linguagem:** TypeScript estrito (`astro/tsconfigs/strict`)

Comandos principais:

```bash
npm run dev           # servidor de desenvolvimento local
npm run format        # formata código e ordena classes Tailwind (Prettier)
npm run format:check  # verifica formatação sem alterar arquivos
npm run check         # checagem de tipos TypeScript e templates Astro
npm run build         # gera build de produção em dist/
npm run preview       # pré-visualiza o build final
```

### CI (`.github/workflows/ci.yml`)

A cada `push` ou `pull_request` na branch `main`, o GitHub Actions executa:

1. `npm ci` (instalação limpa pelo `package-lock.json`)
2. `npm run format:check` (Prettier + plugins Astro e Tailwind)
3. `npm run check` (`astro check`)
4. `npm run build` (build de produção estático)

> Em ambientes sem acesso ao diretório global de config do Astro, use `ASTRO_TELEMETRY_DISABLED=1 npm run build`.
> Para servidor em background no ambiente de agente, prefira `astro dev --background` (gerencie com `astro dev status`, `astro dev logs` e `astro dev stop`).

---

## 3. Estrutura de pastas

```text
Aquarios-lp/
├── public/                     # Arquivos servidos na raiz sem processamento
│   ├── logo.svg                # Logo vetorial oficial (fundo transparente, #f6f7f9)
│   ├── robots.txt
│   ├── favicon.svg
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   ├── images/             # Fotos da loja/lookbook otimizadas via <Image />
│   │   └── icons/              # SVGs locais pequenos
│   ├── components/
│   │   ├── common/             # Header.astro, Footer.astro, Seo.astro
│   │   ├── ui/                 # Peças reutilizáveis (ex.: Button.astro)
│   │   └── sections/           # 6 seções independentes (1 arquivo por responsável)
│   ├── data/
│   │   └── siteConfig.ts       # Fonte única de verdade (links, textos, contato, endereço)
│   ├── layouts/
│   │   └── BaseLayout.astro    # Shell HTML, <head>/SEO, Header, <slot /> e Footer
│   ├── pages/
│   │   ├── index.astro         # Compõe as 6 seções em ordem
│   │   ├── obrigado.astro      # Página de confirmação (noindex)
│   │   └── privacidade.astro   # Política de privacidade
│   └── styles/
│       └── global.css          # Tokens de cor/fonte (@theme) e regras globais
├── GUIDE.md                    # Este guia
├── TIMELINE.md                 # Linha do tempo obrigatória de todas as alterações
├── astro.config.mjs
├── package.json
└── tsconfig.json               # Path aliases configurados
```

### Path aliases (`tsconfig.json`)

Sempre use os aliases em vez de caminhos relativos longos (`../../../`):

- `@components/*` → `./src/components/*`
- `@data/*` → `./src/data/*`
- `@layouts/*` → `./src/layouts/*`
- `@styles/*` → `./src/styles/*`
- `@assets/*` → `./src/assets/*`

---

## 4. As 6 seções da landing page (colaboração em paralelo)

A página é dividida em **6 arquivos independentes** em `src/components/sections/` para que várias pessoas trabalhem ao mesmo tempo sem conflitos no Git.

| # | Arquivo | Âncora | Fundo | Responsabilidade |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `Hero.astro` | `#inicio` | `#03153d` (`bg-aquario-deep`) | Logo, slogan principal, animação de entrada e CTAs discretos. |
| 2 | `Channels.astro` | `#contato` | `#1a1d22` (`bg-aquario-neutral`) | **Prioridade máxima:** redirecionamentos para WhatsApp, Instagram, telefone e e-mail. |
| 3 | `Gallery.astro` | `#galeria` | `#03153d` (`bg-aquario-deep`) | Galeria animada mostrando a loja física e o ambiente. |
| 4 | `Location.astro` | `#localizacao` | `#1a1d22` (`bg-aquario-neutral`) | Mapa (Google Maps embed), endereço, horário e botão "Abrir no Google Maps". |
| 5 | `Story.astro` | `#historia` | `#03153d` (`bg-aquario-deep`) | Texto oficial de 52+ anos e 3 pilares de confiança. |
| 6 | `ClosingCta.astro` | `#fechamento` | `#1a1d22` (`bg-aquario-neutral`) | Fechamento com *"A Loja Aquário está sempre pronta para atender você."* e CTAs finais. |

> `Header.astro` e `Footer.astro` ficam em `src/components/common/` e são compartilhados entre todas as páginas.
> A alternância de fundo (`deep` ↔ `neutral`) dá ritmo visual sem precisar de divisórias pesadas.

---

## 5. Design System (cores e tipografia)

Todos os tokens ficam centralizados em `src/styles/global.css` dentro de `@theme`.

### Paleta escura (Imersiva & Noturna)

| Token Tailwind | Hex / Valor | Uso recomendado |
| :--- | :--- | :--- |
| `aquario-deep` | `#03153d` | Fundo principal da marca (Hero, Galeria, História, Header, Footer) |
| `aquario-surface` | `#0b2254` | Cards/superfícies elevadas sobre fundo azul |
| `aquario-primary` | `#2b5492` | Botão secundário e brilhos radiais sutis (**não usar como texto sobre fundo escuro**) |
| `aquario-primary-hover` | `#3766ad` | Hover do botão secundário |
| `aquario-ice` | `#abc9ff` | Destaque, itálicos no título, badges, links no hover e **CTA principal** (com texto `#03153d`) |
| `aquario-neutral` | `#1a1d22` | Fundo neutro de contraste entre seções |
| `aquario-neutral-elevated` | `#23272e` | Cards/superfícies elevadas sobre fundo neutro |
| `aquario-text` | `#f6f7f9` | Texto principal e títulos |
| `aquario-muted` | `#a6b4cc` | Texto secundário, descrições e links inativos |
| `aquario-border` | `rgba(171, 201, 255, 0.18)` | Bordas sutis e divisórias |

### Tipografia

- **Títulos:** `font-serif` (`Instrument Serif`) — já possui `letter-spacing: 0.02em` global em `src/styles/global.css`. **Evite adicionar `tracking-tight` em elementos `font-serif`** para não sobrescrever esse espaçamento.
- **Corpo, nav e botões:** `font-sans` (`Instrument Sans`).
- **Destaque editorial:** use `<em class="italic text-aquario-ice">...</em>` em 1–2 palavras-chave nos títulos.

### Logo

- Arquivo: `public/logo.svg` (fundo transparente, cor `#f6f7f9`, `viewBox="0 0 275.2 142.5"`).
- Sempre referencie via `siteConfig.logo` com `alt={siteConfig.name}` e preserve a proporção (`w-auto`).

---

## 6. Responsividade (mobile-first)

- **Não separe mobile e desktop em arquivos/rotas diferentes.**
- Escreva sempre estilos mobile por padrão e use prefixos `sm:`, `md:`, `lg:` para telas maiores no mesmo componente.
- Exceção permitida: pequenos trechos com estrutura visual distinta (como o menu hambúrguer mobile em `Header.astro`) devem ficar no **mesmo arquivo**, alternando com `md:hidden` e `hidden md:flex`.

---

## 7. Centralização de dados

Nunca escreva telefone, WhatsApp, Instagram, endereço, horário ou URLs diretamente nos componentes.

- Edite `src/data/siteConfig.ts`.
- Para links de WhatsApp, use o helper `getWhatsAppUrl()`.
- Ao adicionar novas fotos da loja na galeria, salve em `src/assets/images/` e importe usando `<Image />` de `astro:assets` para otimização automática.

---

## 8. Convenções de Git, commits, branches e arquivos

### Commits — Conventional Commits (em inglês)

Use o formato **`<type>: <short description>`**, sempre **em inglês**, no imperativo e em letras minúsculas:

- `feat: add google login`
- `fix: adjust mobile menu closing behavior`
- `style: format hero section classes`
- `refactor: simplify whatsapp url helper`
- `docs: update timeline with gallery changes`
- `chore: configure prettier and ci workflow`

Tipos mais comuns: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`, `perf`.

### Branches — em inglês (`kebab-case`)

Use o formato **`<type>/<short-description>`**:

- `feat/google-login`
- `feat/store-gallery`
- `fix/mobile-menu`
- `chore/setup-ci`
- `docs/update-guide`

### Nomenclatura de arquivos — em inglês (`camelCase`)

Novos arquivos do projeto devem usar **inglês em `camelCase`**:

- Exemplos: `siteConfig.ts`, `closingCta.astro`, `whatsappLink.ts`, `socialCard.astro`.
- *(Nota: os componentes iniciais criados em PascalCase como `Hero.astro`, `Button.astro`, etc., ainda existem no repo; novos arquivos devem seguir `camelCase`.)*

---

## 9. Regras para IAs trabalhando neste projeto

1. **Leia antes de agir:** consulte `GUIDE.md` e `TIMELINE.md` para entender o estado atual e decisões já tomadas.
2. **Respeite o escopo:** se a tarefa for sobre uma seção específica (ex.: `Gallery.astro`), altere apenas aquele arquivo — evite mexer em outras seções ou no `global.css` sem necessidade.
3. **Preserve a identidade:** não troque a paleta (`aquario-*`), não remova as fontes `Instrument Serif`/`Instrument Sans` e não remova o `letter-spacing: 0.02em` de `.font-serif`.
4. **Mobile-first e sem JS desnecessário:** prefira HTML/CSS nativo e componentes `.astro`. Só adicione `<script>` inline quando houver interatividade real (ex.: animações de scroll ou carrossel). Não instale React/frameworks sem aprovação.
5. **Use os aliases** (`@components/*`, `@data/*`, `@layouts/*`, `@styles/*`, `@assets/*`) em todos os imports.
6. **Siga as convenções de nomeação:** novos arquivos em inglês `camelCase`, branches em inglês `kebab-case` e commits no padrão Conventional Commits em inglês.
7. **Valide alterações:** rode `npm run format:check`, `npm run check` e `npm run build` (ou `ASTRO_TELEMETRY_DISABLED=1 npm run build`) após editar código.
8. **Registre TUDO no [TIMELINE.md](./TIMELINE.md):** toda vez que fizer uma alteração (mesmo pequena, como ajustar um botão, cor ou texto), adicione uma nova entrada no topo da tabela/lista do `TIMELINE.md` informando:
   - **Data** (`AAAA-MM-DD`)
   - **Autor / IA** (quem realizou a mudança)
   - **Arquivo(s) / Escopo**
   - **O que foi feito** (objetivo e direto)
   - **Status de validação:**
     - `Validado` — build/checks passaram e foi revisado/aprovado visualmente (ou confirmado pelo usuário)
     - `Build OK / Não validado visualmente` — checks e `npm run build` passaram, mas falta checar no navegador / aprovação humana
     - `Não validado` — alterado sem rodar build ou com pendência/erro aberto

---

## 10. Pendências conhecidas

- [ ] Preencher dados reais em `src/data/siteConfig.ts` (WhatsApp, Instagram, telefone, e-mail, endereço, horário, `embedUrl` do Google Maps e domínio final).
- [ ] Adicionar fotos reais da loja em `src/assets/images/` e implementar a galeria animada em `Gallery.astro`.
- [ ] Criar animação de entrada no `Hero.astro`.
- [ ] Gerar `public/og-image.jpg` (1200×630) e atualizar `public/favicon.svg` com ícone da marca.
- [ ] Revisar texto oficial em `src/pages/privacidade.astro`.
