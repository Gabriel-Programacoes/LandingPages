# Brand Guide — Mídias Sociais (Gabriel Henrique)

Identidade visual unificada com o **Landing Page Hub** (`landingpages-hub.vercel.app`) para garantir reconhecimento imediato entre Instagram, portfólio e propostas comerciais.

## 1. Paleta Oficial (Obsidiana & Lima Ácido)

| Token | Hex | Uso |
|---|---|---|
| **Obsidiana Base** | `#050507` | Fundo principal dos slides e capas |
| **Superfície Elevada** | `#0f1117` | Cards arredondados (`rounded-[32px]`) com borda `rgba(255,255,255,0.10)` |
| **Texto Principal** | `#f4f5f8` | Títulos, manchetes e métricas |
| **Texto Secundário** | `#9ca3b0` | Subtítulos, descrições e corpo |
| **Texto Mudo / Meta** | `#646b78` | Numeração (`01 / 05`), rodapé e assinaturas |
| **Acento Assinatura** | `#d7ff3f` | Palavras-chave, CTAs, métricas de impacto e destaque de marca |

## 2. Tipografia
- **Display / Títulos:** `Synonym` (600 / 700, tracking `-0.03em`, line-height `0.98`)
- **Corpo:** `Geist` / `Inter` (400 / 500, leitura limpa e respirada)
- **Metadados & Tags:** `Geist Mono` / `JetBrains Mono` (`uppercase`, `letter-spacing: 0.18em`, `tabular-nums`)

## 3. Linguagem Visual & Regras
- **Formato padrão de Carrossel:** `1080 × 1350 px` (proporção `4:5` — ocupa máxima área no feed do Instagram).
- **Cantos arredondados generosos:** `28px–36px` nos cards, `9999px` (pill) em CTAs e cápsulas de navegação.
- **Zero poluição:** sem bullets decorativos excessivos, sem molduras macOS, sem textos longos empilhados. Cada slide comunica **1 ideia clara**.
- **Assinatura fixa:** topo com `GABRIEL HENRIQUE` + contador `01 / 05`; rodapé com `landingpages-hub.vercel.app` e `@gabrielalves.fdev`.

## 4. Pipeline Criativo Oficial

- **Padrão oficial para Carrosséis (`1080×1350`) e Reels (`1080×1920`):** **HyperFrames** (HTML + GSAP + Shaders WebGL + artefatos visuais autorais por slide, editável no HyperFrames desktop app).
- **Variedade controlada:** cada peça pode explorar um sub-estilo editorial próprio (Radar Técnico, Topográfico Editorial, Pôster Suíço/Risografia, Monografia Lado a Lado, Split-Ledger), sempre ancorado na tríade `#050507`, `#efefe9` e `#d7ff3f`.

### Suite Auxiliar Local (ArtCraft CLIs)

| Ferramenta | Caminho | Uso Principal |
|---|---|---|
| **FigCraft** | `C:\Program Files\ArtCraft\FigCraft\figcraft-cli.exe` | Layouts, carrosséis editáveis (`.figcraft`), exportação multi-frame |
| **VectorCraft** | `C:\Program Files\VectorCraft\vectorcraft-cli.exe` | Ícones vetoriais, monogramas, capas de destaques (`.svg` / `.png`) |
| **PhotoCraft** | `C:\Program Files\PhotoCraft\photocraft-cli.exe` | Pós-produção, grão, tratamento de luz e mockups (`.pcraft` / `.psd`) |
| **EffectCraft** | `C:\Program Files\EffectCraft\effectcraft-cli.exe` | Motion graphics e efeitos visuais para Reels |
| **FilmCraft** | `C:\Program Files\FilmCraft\filmcraft-cli.exe` | Edição e renderização de Reels 1080×1920 |
| **SoundCraft** | `C:\Program Files\SoundCraft\soundcraft-cli.exe` | Trilha, SFX e design sonoro de Reels |

## 5. Regras de Legendas (Instagram / TikTok)

- Texto limpo pronto para copiar e colar: **sem `>`** (blockquote) e **sem `**`** (negrito Markdown).
- **Sem URLs/links na legenda:** citar apenas o nome da ferramenta, site ou software (ex.: `SwissTransfer`, `Photopea`, `Fontshare`, `Cal.com`) para não quebrar a atenção nem poluir o texto. Usar `"link na bio"` quando houver CTA.
