# Design System — Dom F Barber Club

> Sistema sintetizado para a landing page da Dom F Barber Club. Une a identidade verde-floresta e dourada da marca a uma direção editorial de clube privado: fotografia real do atendimento, tipografia serifada de traços encorpados, muito respiro e dourado usado com parcimônia.

## 1. Tema visual e atmosfera

A Dom F é uma barbearia premium em Fortaleza. O site deveria parecer um clube privado à luz de veludo — não um template genérico de barbearia. A atmosfera vem de quatro decisões:

1. **Verde-floresta profundo** como palco principal (herói, serviços, visita, rodapé e cartão de agendamento), com textura de grão sutil que ecoa o fundo do logotipo.
2. **Dourado antigo** como único acento cromático: ações primárias, fios, etiquetas e itálicos de destaque.
3. **Papel quente** (creme e areia) em duas seções editoriais para descansar a vista e valorizar a fotografia.
4. **Bloco de ouro maciço** apenas na seção de agendamento, criando um clímax cromático antes do rodapé escuro.

A tipografia faz o trabalho pesado: títulos em **Bodoni Moda Variable** (serifa didone de traços encorpados, com itálicos expressivos) e interface em **Manrope Variable** (sans humanista, limpa e legível em tamanhos pequenos). As formas são predominantemente retas, com raio máximo de 4px em cartões e 3px em imagens; botões primários têm cantos quase vivos (2px), e as etiquetas de categoria usam pílula (999px) como único contraponto arredondado.

**Palavra-chave:** clube privado, editorial, quente, preciso, noturno.

## 2. Cores e papéis

### Paleta principal

| Token | Hex | Papel |
| --- | --- | --- |
| `--ink` | `#07140E` | Rodapé, texto sobre dourado, fundo do body |
| `--forest-950` | `#071710` | Base da seção "Visite o clube" |
| `--forest-900` | `#0A1F15` | Palco do herói, serviços e cartão de agendamento |
| `--forest-800` | `#0F2A1D` | Superfícies de imagem e cartões escuros |
| `--forest-700` | `#173D2A` | Realce em fundos claros, foco em seções claras |
| `--forest-600` | `#1F4D38` | Acento secundário |
| `--gold` | `#D4A950` | Ação primária, bloco de agendamento, fios e etiquetas |
| `--gold-bright` | `#E3BF73` | Hover do dourado, itálicos e ícones sobre verde |
| `--gold-deep` | `#B4883A` | Estado pressionado do botão dourado |
| `--gold-ink` | `#866122` | Dourado escuro para texto sobre creme/areia (contraste) |
| `--cream` | `#F4EFE5` | Seção "O clube", texto principal sobre verde |
| `--sand` | `#E9E2D4` | Seção de galeria |
| `--paper` | `#FBF8F2` | Reserva para superfícies claras extras |

### Texto e linhas

| Token | Valor | Uso |
| --- | --- | --- |
| `--text-on-dark` | `#F6F1E7` | Texto principal em fundos escuros |
| `--muted-on-dark` | `#B7C2B6` | Parágrafos de apoio em fundos escuros |
| `--text-on-light` | `#14231B` | Texto principal em creme/areia |
| `--muted-on-light` | `#58665D` | Parágrafos de apoio em creme/areia |
| `--line-dark` | `rgba(212,169,80,.22)` | Fios e divisores sobre verde |
| `--line-light` | `rgba(10,31,21,.14)` | Fios e divisores sobre creme/areia |

### Regras de cor

- O dourado `#D4A950` é reservado para **ação, destaque e hierarquia**; nunca é usado em parágrafos longos sobre fundos claros.
- Em superfícies claras, o itálico de destaque usa `--gold-ink` (`#866122`) para manter contraste de leitura.
- Na seção dourada, o texto é `--ink` e o itálico de destaque usa `#143A29` (verde profundo).
- O fundo verde do logotipo original (`#294C29`) aparece na arte oficial e nos ícones do app; a interface usa uma versão mais profunda (`#0A1F15`) para dar contraste ao dourado.
- Não há gradientes decorativos coloridos; os gradientes existentes são radiais tonais dentro da mesma família verde e máscaras de leitura sobre fotos.

## 3. Tipografia

### Famílias

- **Display:** `"Bodoni Moda Variable"`, fallback `"Bodoni MT", Didot, "Times New Roman", serif`. Peso **650** nos títulos (600 em nomes e subtítulos), itálico herda o peso do título. Eixo óptico fixado em `"opsz" 28` (`--display-opsz`) para engrossar os traços finos e afastar a aparência frágil do opsz alto.
- **Texto e UI:** `"Manrope Variable"`, fallback system-ui. Pesos 450 (corpo), 500–600 (apoio e etiquetas) e 700 (botões e micro-rótulos).
- Carregamento local via `@fontsource-variable/bodoni-moda/opsz.css`, `opsz-italic.css` e `@fontsource-variable/manrope` em `src/app/layout.tsx`. Sem requisições a fontes externas em runtime.

### Hierarquia

| Papel | Classe | Tamanho (desktop → mobile) | Linha | Detalhes |
| --- | --- | --- | --- | --- |
| H1 do herói | `.hero__title` | `clamp(3.35rem, 6.35vw, 6.55rem)` → `clamp(3rem, 14.6vw, 4.1rem)` | 0.92–0.95 | Duas linhas; segunda em itálico dourado; entrada por máscara |
| H2 de seção | `.display` | `clamp(2.8rem, 5vw, 4.9rem)` → `clamp(2.45rem, 11.2vw, 3.35rem)` | 0.98 | Uma palavra/frase em itálico por título |
| Título de cartão | `.booking-card__headline` | `clamp(1.85rem, 2.45vw, 2.5rem)` | 1.08 | Bodoni 600, opsz 28 |
| Nome de serviço | `.menu__item-name` | `clamp(1.45rem, 2vw, 1.85rem)` | 1.15 | Nome e duração; valores não são exibidos no site |
| Subtítulo de passo | `.steps__title` | `clamp(1.35rem, 1.7vw, 1.6rem)` | 1.15 | Bodoni 650, opsz 28 |
| Número de passo | `.steps__num` | `clamp(1.5rem, 2vw, 1.85rem)` | 1.1 | Itálico verde |
| Lead | `.hero__lead`, `.experience__lead` | 16–20px | 1.62–1.72 | Manrope 500, `text-wrap: pretty` |
| Corpo | parágrafos | 13.5–16px | 1.65–1.8 | Manrope 400–500 |
| Sobrancelha | `.eyebrow` | 11px | 1.4 | Uppercase, tracking `.24em`, fio de 28px antes |
| Microetiqueta | `.visit__label`, `.booking-card__info dt` | 10px | 1.4–1.5 | Uppercase, tracking `.18–.20em`, dourado |
| Botão | `.btn` | 12–13px | 1.1 | Uppercase, tracking `.07–.08em`, peso 700 |

### Princípios

- Todo título de seção tem um **verbo e um objeto** ("Escolha o seu ritual.", "Reserve seu horário.").
- O itálico é reservado para a metade emocional do título: "fala por você.", "Um ritual.", "Sem complicação.", "Cônego Braveza.".
- Palavras da marca (`Dom F`, `Barber Club`, `@domfbarberclub`) usam `translate="no"`.
- Evita-se texto em caixa alta em parágrafos; caixa alta fica para etiquetas, botões e navegação.

## 4. Componentes

### Botões

- **Primário** (`.btn--primary`): fundo `--gold`, texto `--ink`, borda 1px, raio 2px, altura mínima 48–54px, ícone à esquerda e seta à direita. Hover: `--gold-bright`, elevação de 2px e seta deslocando 2px para cima/direita. Ativo: volta 1px e usa `--gold-deep`.
- **Fantasma** (`.btn--ghost`): fundo transparente, borda `rgba(246,241,231,.32)`, texto creme. Hover: borda dourada, fundo `rgba(212,169,80,.08)`, elevação de 2px.
- **Contorno escuro** (`.btn--outline-dark`): usado sobre areia (botão do Instagram). Hover: inverte para fundo `--ink` e texto creme.
- Tamanhos: `--sm` (44px), padrão (48px), `--lg` (54px), `--full` (100%). Nunca há mais de um botão primário por bloco de decisão.

### Header

- Fixo, 84px de altura, transparente sobre o herói. Ao rolar (`scrollY > 24`), ganha fundo `rgba(7,20,14,.86)` com `backdrop-filter: blur(16px)` e fio dourado inferior.
- Marca: emblema dourado transparente (`logo-mark.png`, 44px) + "DOM F" em Bodoni + "BARBER CLUB" em Manrope 8,5px com tracking `.32em`.
- Navegação: cinco links de 13px, sublinhado dourado que se desenha da esquerda no hover. CTA dourado compacto à direita.
- Em ≤1060px, a navegação e o CTA somem; aparece o botão de menu 48×48px.

### Menu mobile

- Overlay fixo em tela cheia, fundo verde radial, `z-index: 95` (abaixo do header, que permanece com o botão fechar).
- Links numerados (`01`–`05`) em Bodoni 2–2.85rem, separados por fios dourados; seta diagonal que desloca no hover.
- Rodapé do menu com CTA primário, botão fantasma de WhatsApp, endereço e Instagram.
- Comportamento: `aria-expanded`, `inert` quando fechado, trava de scroll no `<html>`, foco preso entre o botão e os links, `Esc` fecha e devolve o foco ao botão.

### Menu de serviços

- Abas em pílula (`role="tablist"`), com estado ativo em dourado sólido e texto verde; setas ← → ↑ ↓, Home e End funcionam por teclado; `tabIndex` itinerante.
- Cada painel: imagem 4:5 à esquerda com legenda editorial sobre gradiente (categoria + "a partir de") e lista à direita.
- Linhas de serviço: nome em Bodoni, duração com ícone de relógio e círculo com seta à direita. Valores não são exibidos no site. A linha inteira é um link para a agenda; hover escurece levemente o fundo, o nome vira dourado e o círculo preenche.
- Em ≤960px, o layout vira coluna única: imagem 16:9 (16:10 no celular), lista e CTA; as abas viram trilho horizontal com scroll.

### Cartões e superfícies

- **Fato** (`.facts`): faixa de três colunas entre fios, número grande em Bodoni (ordem visual antes do rótulo via `order: -1`) e rótulo em caixa alta.
- **Selo** (`.experience__seal`): carimbo circular dourado com "F" e os três valores da marca; decorativo, oculto em telas ≤640px.
- **Cartão de agendamento** (`.booking-card`): verde profundo com borda dourada de 1px, raio 4px, marca no topo, chip "AGENDA 24H", título em Bodoni, grade de endereço/atendimento, CTA dourado de largura total, link de WhatsApp e nota de redirecionamento ao Orbeauty. Marca-d'água do emblema a 5,5% de opacidade no canto inferior direito. Em ≤1020px, centralizado com largura máxima de 600px.
- **Galeria**: grade de cinco retratos 4:5; em ≤1020px vira 3+2 (dois primeiros com 16:10); em ≤640px vira 2×2 + um cartão largo. Hover: zoom de 5% na imagem e ícone de ampliar; lightbox em `<dialog>` nativo com contador, setas, Esc e retorno de foco.

### Rodapé

- Fundo `--ink`, fio superior dourado. Coluna de marca com emblema, descrição, Instagram e WhatsApp; três colunas de navegação (Navegar, Atendimento, Agende). Links com alvo mínimo de 44px. Linha final com copyright, crédito de imagens e "Feito em Fortaleza, CE.".

### Barra móvel

- Fixa no rodapé da viewport em ≤767px, com `env(safe-area-inset-bottom)`: CTA dourado "Agendar horário" (flex 1) + botão quadrado de WhatsApp 50×50px. O rodapé ganha padding inferior equivalente para nada ficar encoberto.

### Movimento

- **Entrada do herói (uma vez):** sobrancelha sobe, linhas do título saem de máscara `overflow: hidden`, lead/botões/fatos surgem em cascata, moldura da foto revela com `clip-path` e a etiqueta de destaque sobe por último. `heroReveal` dura 1,25s; `heroLine`, 1,1s.
- **Microinterações:** botões elevam 2px e pressionam; cartões-link elevam 2–3px; imagens fazem zoom de 2,5–5%; sublinhados encolhem; setas deslocam 2–3px; ícones circulares preenchem de dourado.
- **Sem** animações de rolagem, parallax, tilt, carrosséis automáticos ou fade-in de seção. A única animação contínua é o fio do cue do herói (2,8s), decorativo e oculto no mobile.
- `prefers-reduced-motion`: todas as animações e transições são reduzidas a ~0ms e os estados finais ficam visíveis.

## 5. Layout e espaçamento

- **Container:** `max-width: 1368px`, padding lateral `clamp(20px, 4vw, 48px)`; conteúdo útil de até 1272px em 1440px.
- **Ritmo de seção:** padding vertical `clamp(84px, 9vw, 132px)`; 70px no celular.
- **Grid:** 12 colunas implícitas via CSS Grid; splits editoriais 1.04/0.96 (herói), 0.9/1.1 (O clube), 0.86/1.14 (menu), 1.04/0.96 (agendamento), 1/1.02 (visita).
- **Alinhamento:** todas as seções usam `.wrap`; bordas esquerdas e direitas coincidem. O herói ocupa exatamente 900px em 1440×900; as demais seções têm ~840–1200px (1 a 1,3 telas).
- **Breakpoints:** 1280 (nota lateral do herói some), 1060 (nav → menu), 1020 (splits viram uma coluna; galeria 3+2), 960 (herói empilhado; menu em coluna), 767 (barra móvel), 640 (ajustes de telefone), 520 (herói e cartão), 360 (micro ajustes).

## 6. Profundidade e elevação

- A profundidade vem de **camadas de superfície e fotografia**, não de sombras difusas: verde 900 → 800 → 700, creme → areia, dourado → ink.
- Sombras existem apenas em três lugares: moldura do herói, cartão de agendamento e imagens sobrepostas da seção "O clube" — sempre longas, suaves e com deslocamento para baixo.
- Molduras de imagem usam `outline: 1px solid rgba(212,169,80,.35–.40)` com `outline-offset` de 6–10px, criando um fio de museu.
- Grão: SVG `feTurbulence` em data URI, 180×180px, opacidade 0.09, `mix-blend-mode: overlay`, aplicado via `.texture::before` em superfícies escuras.

## 7. Fazer e não fazer

### Fazer

- Manter o dourado como acento: uma ação principal por dobra, fios finos, nenhum preenchimento dourado em blocos grandes além da seção de agendamento.
- Usar fotografia real e branded (avental, capa, interior) em vez de banco de imagens genérico.
- Deixar o Bodoni respirar: linhas curtas, itálico em apenas uma parte do título, `text-wrap: balance`.
- Manter o texto em português natural, com fatos verificáveis (endereço, horários, duração e serviços).
- Deixar os valores e condições comerciais somente no app Orbeauty, destino de todos os CTAs de agendamento.
- Preservar os alvos de toque de 44–54px e o foco visível (`--focus`: dourado brilhante no escuro, verde 700 no claro).
- Escrever `alt` descritivo em todas as imagens de conteúdo.

### Não fazer

- Não usar violeta, azul ou gradientes multicoloridos.
- Não adicionar avaliações, números de clientes, "desde 19xx" ou prêmios não confirmados.
- Não exibir preços, cifrões, tabelas de valores ou faixas de preço no site; o visitante consulta os valores atuais no app Orbeauty.
- Não usar cantos totalmente arredondados em botões/cartões (o raio fica em 2–4px; só as abas e chips usam pílula).
- Não usar `transition: all`, nem animar propriedades de layout.
- Não colocar legendas explicativas abaixo de imagens; a informação vive em overlays quando é útil (menu e etiqueta do herói).
- Não repetir o mesmo título ou a mesma foto em seções diferentes.
- Não esconder o CTA principal no celular: a barra fixa garante "Agendar horário" sempre à mão.

## 8. Responsividade

| Faixa | Comportamento |
| --- | --- |
| ≥1280px | Layout completo; herói em duas colunas; nota vertical "Dom F Barber Club — Fortaleza, CE" à direita da moldura |
| 1061–1279px | Nota lateral oculta; herói segue em duas colunas |
| 1021–1060px | Nav e CTA do header ocultos; menu hambúrguer; demais seções ainda em duas colunas |
| 961–1020px | Seções empilhadas; galeria 3+2; cartão de agendamento centralizado (máx. 600px) |
| 768–960px | Herói empilhado (texto → foto 16:10); menu de serviços vira imagem 16:9 + painel; abas com scroll horizontal |
| 521–767px | Barra fixa de ações aparece; rodapé ganha padding inferior; CTAs do herói empilham a partir de 520px |
| ≤520px | Tipografia de herói reduzida; fatos do herói em coluna; cartão de agendamento com informações em coluna única |
| ≤360px | Detalhe de telefone no botão de WhatsApp da visita é ocultado; nomes de serviço reduzem para 1,25rem |

## 9. Guia para agentes

### Referência rápida de tokens

```css
--ink: #07140e;
--forest-900: #0a1f15;
--forest-800: #0f2a1d;
--gold: #d4a950;
--gold-bright: #e3bf73;
--gold-ink: #866122;
--cream: #f4efe5;
--sand: #e9e2d4;
--font-display: "Bodoni Moda Variable", serif;
--display-weight: 650;
--display-opsz: 28;
--font-sans: "Manrope Variable", sans-serif;
--focus: var(--gold-bright);
```

### Prompts de exemplo

- "Crie uma seção de serviços em `#0a1f15` com título Bodoni Moda 76px em creme, itálico dourado `#e3bf73`, abas em pílula com estado ativo `#d4a950` e texto `#07140e`, e linhas de serviço com nome em Bodoni 30px, duração em Manrope 12px e círculo com seta à direita; nenhum valor deve aparecer."
- "Monte um cartão de agendamento em verde `#0a1f15` com borda dourada 1px, raio 4px, headline em Bodoni 40px, grade de duas colunas para endereço e horários, CTA dourado `#d4a950` de largura total e marca-d'água do emblema a 5,5% no canto."
- "Ajuste o herói para 1440×900: coluna esquerda com sobrancelha em Manrope 11px/0.24em, H1 Bodoni 92px em duas linhas, lead 17px/1.72, botão primário dourado e fantasma; coluna direita com foto 576×630, outline dourado offset 10px e etiqueta de serviço em vidro escuro no rodapé da foto."

### Fontes de inspiração (Awesome DESIGN.md)

- `design-md/lamborghini/DESIGN.md`: disciplina de fundo escuro absoluto com um único acento dourado e CTAs de alto contraste.
- `design-md/ysl/DESIGN.md`: estrutura editorial rigorosa, tipografia contida e fotografia como protagonista.
- Nenhum código, texto ou imagem dessas referências foi copiado; o sistema foi criado para a Dom F com sua própria paleta, fotos e conteúdo.
