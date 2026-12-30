# TIMELINE.md — Linha do Tempo de Alterações

Registro cronológico de todas as alterações feitas no projeto **Loja Aquário LP** (por pessoas ou IAs).
As regras de preenchimento estão em [GUIDE.md](./GUIDE.md#10-regras-para-ias-trabalhando-neste-projeto).

### Legenda de status
- **Validado**: build passou e foi testado/confirmado visualmente.
- **Build OK / Não validado visualmente**: `npm run build` passou, mas ainda precisa de revisão no navegador / aprovação do dono do projeto.
- **Não validado**: alteração ainda sem build ou com pendência em aberto.

### Modelo para novas entradas (adicione no topo)

```markdown
| AAAA-MM-DD | Autor/IA | Arquivo(s) | O que foi feito | Status |
```

---

## Histórico

| Data | Autor/IA | Arquivo(s) | O que foi feito | Status |
| :--- | :--- | :--- | :--- | :--- |
| 2026-12-29 | Gemini (IA) | `src/components/sections/Hero.astro`, `TIMELINE.md` | Adicionada marca d'água editorial `AQUÁRIO` em fonte serif (`outline`/contorno transparente via `-webkit-text-stroke`) cortada na base do `Hero`, com animação de entrada (`hero-watermark-rise`) sincronizada aos demais textos. Indicador central *"Role para descobrir"* atualizado com seta vertical fina mantendo animação de deslocamento e mudança de cor para `aquario-ice`. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `src/components/sections/Hero.astro`, `TIMELINE.md` | Implementada animação de entrada editorial "submersa" em CSS puro no `Hero`: estabilização suave do vídeo (`scale 1.06 → 1` e `brightness 0.75 → 1`), entrada escalonada do texto (eyebrow, linhas do `<h1>` com máscara vertical, subtítulo e CTAs), raios de luz subaquáticos sutis, 5 bolhas translúcidas lentas e indicador vertical *"Role para descobrir"*. Respeita `prefers-reduced-motion`. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `public/hero-seahorse.mp4`, `src/components/sections/Hero.astro`, `TIMELINE.md` | Substituída temporariamente a imagem de fundo do `Hero` por vídeo em loop (`autoplay`, `loop`, `muted`, `playsinline`) mantendo `heroSeahorse.webp` como `poster` para teste visual. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `src/assets/images/heroSeahorse.webp`, `src/components/sections/Hero.astro`, `TIMELINE.md` | Adicionada imagem de fundo do cavalo-marinho no `Hero` via `<Image />` (`astro:assets`, `loading="eager"`, `fetchpriority="high"`) com gradientes sutis para contraste. Layout reorganizado à esquerda (inspirado na referência enviada): eyebrow `Loja Aquário`, título empilhado em 2 linhas (`Há 52 anos,` / `vestindo gerações.` em itálico `aquario-ice`), subtítulo e CTAs alinhados à esquerda. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `src/data/siteConfig.ts`, `src/components/common/Header.astro`, `TIMELINE.md` | Corrigidos links de âncora (`#...` → `/#...`) em `siteConfig.nav` e na logo do `Header` para funcionar a partir de páginas internas (`/privacidade`, `/obrigado`). Atualizado o `IntersectionObserver` e estado inicial `data-active` para respeitar a rota atual (`isHome`) e extrair apenas o hash. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `src/components/common/Header.astro`, `src/components/sections/Hero.astro`, `TIMELINE.md` | Navbar atualizada para ficar fixa e 100% transparente no topo (Hero), ganhando fundo translúcido de baixa opacidade (`bg-aquario-deep/50 backdrop-blur-md`) e borda sutil ao rolar. Layout ajustado no estilo editorial (referência Astor): logo mais à esquerda (`w-full px-5 sm:px-8 lg:px-14`), links com sublinhado animado/ativo e botão pílula `WhatsApp` com seta diagonal agrupados à direita. `Hero` ajustado para `min-h-svh` com `pt-28` para preencher atrás da navbar. Classes Tailwind atualizadas para forma canônica (`ease-smooth`, `sm:h-18`). | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `GUIDE.md`, `TIMELINE.md` | Documentada a seção **6. Direção visual, referências e animações** no `GUIDE.md` (atmosfera oceânica, referência Astor, Hero animado com raios/bolhas/cavalo-marinho, scroll-reveal `data-reveal`, pílula flutuante de WhatsApp e checklist atualizado). | Validado |
| 2026-12-29 | Gemini (IA) | `src/styles/global.css`, `TIMELINE.md` | Adicionados tokens de curva de transição (`--ease-standard`, `--ease-smooth`, `--ease-spring`) no `@theme` e regra `@media (prefers-reduced-motion: reduce)` em `@layer base`. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `package.json`, `.prettierrc.mjs`, `.prettierignore`, `.github/workflows/ci.yml`, `AGENTS.md`, `GUIDE.md`, `TIMELINE.md`, `src/**/*.{astro,ts,css}` | Configurados Prettier (plugins Astro + Tailwind), `@astrojs/check`, TypeScript e CI (`npm ci`, `format:check`, `check`, `build`). Atualizado `AGENTS.md` para apontar para `GUIDE.md`/`TIMELINE.md` e adicionadas convenções de Conventional Commits (inglês), branches (`kebab-case`) e nomes de arquivo (`camelCase`) no `GUIDE.md`. Código formatado com Prettier. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `GUIDE.md`, `TIMELINE.md`, `src/data/siteConfig.ts`, `src/components/common/{Header,Footer}.astro`, `src/components/sections/{Hero,Channels,Gallery,Location,Story,ClosingCta}.astro`, `src/pages/index.astro` | Criadas as 6 seções base independentes (mobile-first) com os textos oficiais da Loja Aquário (52+ anos), atualizados `Header` (com `logo.svg` e menu mobile), `Footer`, `siteConfig.ts` (helper `getWhatsAppUrl`) e criados `GUIDE.md` e `TIMELINE.md`. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `public/logo.svg` | Logo PNG (`LOJA AQUÁRIO.com`) vetorizada em SVG real (32 contornos suaves, fundo transparente, `#f6f7f9`, `viewBox="0 0 275.2 142.5"`, ~19 KB) e validada como XML. | Build OK / Não validado visualmente |
| 2026-12-29 | Gemini (IA) | `src/styles/global.css`, `src/components/sections/Hero.astro` | Adicionado `letter-spacing: 0.02em` global em `.font-serif` (`Instrument Serif`) e removido `tracking-tight` do `<h1>` do Hero. Confirmado no CSS gerado do build. | Validado |
| 2026-12-29 | Gemini (IA) | `src/components/common/Seo.astro`, `src/styles/global.css`, `src/components/sections/Hero.astro`, `src/pages/index.astro` | Testadas as combinações `Instrument Serif + Instrument Sans` e `Inter Tight + Instrument Sans`; escolha final mantida em `Instrument Serif` (títulos) + `Instrument Sans` (corpo/UI). | Validado |
| 2026-12-29 | Gemini (IA) | `src/styles/global.css`, `src/components/ui/Button.astro`, `src/components/common/{Header,Footer}.astro`, `src/components/sections/Hero.astro`, `src/pages/{index,obrigado,privacidade}.astro` | Aplicada a paleta escura da marca (`#03153d`, `#0b2254`, `#2b5492`, `#abc9ff`, `#1a1d22`, `#23272e`, `#f6f7f9`, `#a6b4cc`) e criados botões `primary`, `secondary` e `outline`. | Validado |
| 2026-12-29 | Gemini (IA) | `tsconfig.json`, `.vscode/settings.json` | Removido `baseUrl` depreciado do TypeScript (prefixado `./` em `paths`) e ignorado aviso de at-rules do Tailwind v4 (`@theme`, `@apply`) no validador CSS nativo do editor. | Validado |
| 2026-12-28 | Gemini (IA) | `astro.config.mjs`, `tsconfig.json`, `package.json`, `public/robots.txt`, `src/{styles,data,layouts,components,pages,assets}/` | Instalados `tailwindcss` e `@tailwindcss/vite`, configurados path aliases, `BaseLayout`, `Seo`, `Header`, `Footer`, `Button`, `Hero`, `siteConfig.ts`, `obrigado.astro` e `privacidade.astro`. | Validado |
