# Dom F Barber Club — site oficial

Landing page premium em **Next.js 16 (App Router)** para a Dom F Barber Club, barbearia em Fortaleza (CE). O site apresenta a casa, o menu completo de serviços com a duração de cada um, uma galeria com fotos reais do clube e leva o visitante para a agenda online no app Orbeauty ou para o WhatsApp. **Os valores dos serviços não são exibidos no site** — ficam disponíveis apenas no app de agendamento.

> **Dados verificados em 18/12/2026** na API pública do app Orbeauty (`/api/agendar/domf-barberclub/dados`) e no perfil [@domfbarberclub](https://www.instagram.com/domfbarberclub/).

## O que tem no site

- **Hero editorial** em verde-floresta e dourado, com foto de atendimento, horário, endereço e CTA principal para a agenda.
- **O clube** — posicionamento baseado no texto oficial da casa ("tradição, modernidade e excelência"), fatos verificáveis (14 serviços, 6 dias de atendimento, agenda online 24h) e fotos de barboterapia e corte.
- **Serviços & cuidados** — menu interativo por categoria (Cortes, Barba, Coloração, Cuidados capilares, Estética facial) com os 14 serviços e a duração de cada um; cada linha leva para a agenda. Os valores não aparecem no site.
- **Galeria** — cinco imagens do perfil do Instagram com lightbox acessível (teclado, foco preso ao diálogo, setas e Esc).
- **Agendamento online** — bloco em dourado com passo a passo e cartão de agendamento; botões para o app Orbeauty e WhatsApp.
- **Visite o clube** — endereço, horários, mapa incorporado do Google Maps, rota, WhatsApp e Instagram.
- **Mobile**: menu em tela cheia e barra fixa de ações (Agendar + WhatsApp).
- **SEO e compartilhamento**: metadata em pt-BR, Open Graph/Twitter com imagem própria (`public/images/og-domf.jpg`), JSON-LD de `BarberShop` com catálogo de serviços, `sitemap.xml` e `robots.txt`.
- **Acessibilidade**: link "Pular para o conteúdo", foco visível, navegação por teclado nas abas e no lightbox, `aria-*`, textos alternativos e `prefers-reduced-motion`.

## Stack

| Camada | Escolha |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, Turbopack, saída estática) |
| UI | React 19.3, componentes de servidor por padrão e client components só onde há interação |
| Estilo | CSS artesanal em `src/app/globals.css` com design tokens |
| Fontes | `@fontsource-variable/bodoni-moda` (display, eixo óptico) e `@fontsource-variable/manrope` (texto), auto-hospedadas |
| Ícones | `lucide-react` + ícone social próprio em `src/components/icons.tsx` |
| Imagens | WebP/PNG locais otimizados com `sharp` em `public/images` |
| Qualidade | ESLint 10, TypeScript, build estático |

## Rodar localmente

Requisitos: Node.js 20.9+ (recomendado 22) e npm.

```bash
npm install
npm run dev
# http://localhost:3000
```

Build de produção:

```bash
npm run build
npm start
```

Lint:

```bash
npm run lint
```

## Publicar na Vercel

O projeto já está pronto para a Vercel (Next.js detectado automaticamente, sem configuração extra).

**Importar direto:** [vercel.com/new/clone?repository-url=https://github.com/Alexandre3000z/domf-barberclub](https://vercel.com/new/clone?repository-url=https://github.com/Alexandre3000z/domf-barberclub)

1. Suba o repositório no GitHub (ou use o repositório já criado `domf-barberclub`).
2. Em [vercel.com/new](https://vercel.com/new), importe o repositório.
3. Mantenha as configurações padrão: Framework **Next.js**, Build Command `next build`, Output `Next.js default`.
4. (Opcional) Em **Environment Variables**, defina `NEXT_PUBLIC_SITE_URL` com o domínio final (ex.: `https://domfbarberclub.com.br`). Sem essa variável, o site usa `https://domf-barberclub.vercel.app` em canonical, Open Graph, sitemap e robots.
5. Clique em **Deploy**. Cada push na branch `main` gera um novo deploy de produção.

Para usar domínio próprio: **Project → Settings → Domains → Add** e aponte o DNS conforme as instruções da Vercel. Depois atualize `NEXT_PUBLIC_SITE_URL` e faça um novo deploy.

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| Serviços, duração, endereço, horários, links (agenda, WhatsApp, Instagram) | `src/data/site.ts` |
| Textos das seções | `src/components/*.tsx` e `src/app/page.tsx` |
| Cores, fontes, espaçamentos, animações e responsividade | `src/app/globals.css` |
| Tokens e regras de design | `DESIGN.md` |
| Metadados, Open Graph, ícones | `src/app/layout.tsx`, `src/app/icon.png`, `src/app/apple-icon.png`, `public/images/og-domf.jpg` |
| Imagens | `public/images/` |

### Dados da casa

- **Endereço:** Rua Cônego Braveza, 526 — Cidade dos Funcionários, Fortaleza (CE), 60822-815
- **Horário:** segunda a sexta, 09h às 19h; sábado, 09h às 17h
- **WhatsApp:** (85) 99638-4896 → `https://wa.me/5585996384896`
- **Instagram:** [@domfbarberclub](https://www.instagram.com/domfbarberclub/)
- **Agenda online:** [app.orbeauty.com.br/agendar/domf-barberclub](https://app.orbeauty.com.br/agendar/domf-barberclub)

O agendamento acontece no app Orbeauty (externo). O site não processa pagamentos nem armazena dados de clientes.

### Serviços e durações

| Categoria | Serviço | Duração |
| --- | --- | --- |
| Cortes | Acabamento de corte | 35 min |
| Cortes | Corte de cabelo | 45 min |
| Cortes | Corte e barba | 60 min |
| Cortes | Corte e barboterapia | 70 min |
| Barba | Barba | 45 min |
| Barba | Barboterapia | 45 min |
| Barba | Pigmentação da barba | 35 min |
| Coloração | Luzes | 120 min |
| Coloração | Platinado | 120 min |
| Cuidados capilares | Hidratação | 40 min |
| Cuidados capilares | Selagem | 80 min |
| Estética facial | Depilação de nariz | 15 min |
| Estética facial | Limpeza de pele | 30 min |
| Estética facial | Sobrancelha | 30 min |

> A fonte única de verdade de serviços e durações é `src/data/site.ts`, extraído da API do app Orbeauty em 18/12/2026. **Valores não são exibidos no site** — o visitante consulta os valores atuais diretamente no app de agendamento pelo botão "Agendar horário".

## Imagens

Todas as imagens ficam em `public/images/` e foram otimizadas para WebP/PNG:

- **Serviços e capa**: imagens públicas do app Orbeauty da própria Dom F (`/uploads/1/...`), incluindo a arte com a marca.
- **Galeria**: publicações do perfil oficial [@domfbarberclub](https://www.instagram.com/domfbarberclub/) no Instagram (interior, atendimento, equipe/fundadores, cadeira e textura da marca).
- **Marca**: emblema `logo-mark.png` recortado e tratado a partir da arte oficial do clube; banner `logo-banner.webp`; ícones `src/app/icon.png` e `apple-icon.png`; cartão social `og-domf.jpg`.
- **Direitos**: as imagens pertencem à Dom F Barber Club. Ao publicar, mantenha os créditos de autoria das fotos caso sejam adicionadas novas imagens de terceiros.

## Skills e referências de design instaladas

Instaladas no ambiente do agente (escopo global) antes do desenvolvimento:

| Skill / plugin | Origem | Onde ficou |
| --- | --- | --- |
| **Taste Skill** (design-taste-frontend 2.5.1) | [tasteskill.dev](https://tasteskill.dev/) / [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `~/.agents/skills/design-taste-frontend` e `~/.config/opencode/skills/design-taste-frontend` |
| **Taste Copywriting** | instalado junto do pacote Taste Skill | `~/.agents/skills/taste-copywriting` |
| **Web Design Guidelines** | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `~/.agents/skills/web-design-guidelines` (além de `writing-guidelines`, `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions`, `deploy-to-vercel` e `vercel-optimize`) |
| **Awesome DESIGN.md** | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | `~/.config/opencode/references/awesome-design-md` |
| **Playwright CLI** `@playwright/cli@0.1.27` + skill | [microsoft/playwright-cli](https://github.com/microsoft/playwright-cli) | CLI global + `~/.agents/skills/playwright-cli` |

Referências do Awesome DESIGN.md usadas como bússola (sem copiar código, textos ou imagens): `design-md/lamborghini/DESIGN.md` (disciplina de fundo escuro + um único acento dourado) e `design-md/ysl/DESIGN.md` (grid editorial, tipografia contida, fotografia como protagonista). O sistema sintetizado para a Dom F está em [`DESIGN.md`](./DESIGN.md).

## Estrutura

```text
src/
  app/
    apple-icon.png        # ícone para iOS
    globals.css           # design system completo
    icon.png              # favicon
    layout.tsx            # fontes, metadata, viewport
    page.tsx              # composição da landing + JSON-LD
    robots.ts             # robots.txt
    sitemap.ts            # sitemap.xml
  components/
    Booking.tsx           # seção de agendamento (dourada)
    Experience.tsx        # o clube + fatos
    Footer.tsx
    Gallery.tsx           # galeria + lightbox (client)
    Hero.tsx
    MobileActionBar.tsx   # barra fixa mobile
    ServicesMenu.tsx      # abas de serviços (client)
    SiteHeader.tsx        # header + menu mobile (client)
    Visit.tsx             # endereço, horários e mapa
    icons.tsx             # ícone de câmera social
  data/site.ts            # conteúdo e tipos (sem valores)
  lib/site-url.ts         # URL pública/fallback
public/images/            # imagens otimizadas
DESIGN.md                 # guia de design
```

## Checklist rápido de publicação

- [ ] `npm run lint` e `npm run build` passando localmente.
- [ ] Nenhum valor/preço aparece no site (os valores ficam somente no app Orbeauty).
- [ ] `NEXT_PUBLIC_SITE_URL` definido na Vercel com o domínio final.
- [ ] Link da agenda (Orbeauty) e WhatsApp testados no celular.
- [ ] Perfil do Instagram e endereço conferidos.
- [ ] Imagens e textos aprovados pela Dom F.
