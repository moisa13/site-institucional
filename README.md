# Template - Site Institucional

Template de site institucional para empresas de tecnologia. Pronto para personalizar e publicar.

## Stack

- **Framework:** Next.js 14+ (App Router)
- **Linguagem:** TypeScript (strict)
- **Estilizacao:** Tailwind CSS 3+
- **Componentes:** shadcn/ui
- **Animacoes:** Framer Motion
- **Icones:** Lucide React
- **Fontes:** Outfit (display) + DM Sans (body)

## Como usar

1. Clone o repositorio
2. Instale as dependencias:

```bash
npm install
```

3. Personalize os dados da sua empresa em `src/lib/constants.ts`:
   - `SITE_NAME` - nome da empresa
   - `SITE_URL` - dominio do site
   - `SITE_DESCRIPTION` - descricao para SEO
   - `CONTACT` - email, telefone, WhatsApp, endereco
   - `SOCIAL_LINKS` - redes sociais
   - `PORTFOLIO_CASES` - seus projetos
   - `STATS` - numeros da empresa
   - `TEAM_MEMBERS` - equipe
   - `COMPANY_HISTORY` - historia, missao e visao

4. Substitua as imagens em `public/`:
   - `logo.png` e `logo-white.png` - logotipos
   - `icon-192.png` e `icon-512.png` - icones PWA
   - `og/og-default.png` - imagem Open Graph (1200x630)
   - `images/portfolio/` - imagens dos projetos

5. Atualize o `public/manifest.webmanifest` com o nome da sua empresa

6. Atualize as coordenadas geograficas em `src/lib/metadata.ts` (funcao `createLocalBusinessJsonLd`)

7. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Comandos

```bash
npm run dev        # servidor de desenvolvimento
npm run build      # build de producao
npm run start      # servir build
npm run lint       # ESLint
npx tsc --noEmit   # verificar tipagem
```

## Estrutura

```
src/
├── app/            # Rotas (App Router)
├── components/
│   ├── layout/     # Navbar, Footer, WhatsApp FAB
│   ├── sections/   # Secoes da Home
│   ├── seo/        # JSON-LD
│   └── ui/         # shadcn/ui
├── lib/            # Constants, utils, metadata
├── hooks/          # Custom hooks
└── types/          # Interfaces TypeScript
```

## Deploy

Docker multi-stage (Node 22 Alpine) + Nginx reverse proxy.

CI/CD via GitHub Actions:
- **PR para main:** lint + typecheck + build
- **Push na main:** build da imagem GHCR + deploy via SSH na VPS

### Secrets necessarios (GitHub Actions)

| Secret | Descricao |
|---|---|
| `SSH_HOST` | IP do servidor |
| `SSH_USER` | Usuario SSH |
| `SSH_KEY` | Chave privada SSH (ed25519) |
| `SSH_PORT` | Porta SSH (padrao: 22) |

### Setup no servidor

1. Atualize a imagem Docker em `docker-compose.yml` com seu usuario/repositorio do GHCR
2. Atualize o path de deploy em `.github/workflows/deploy.yml`
3. No servidor:

```bash
mkdir -p /opt/your-project/site/{nginx,.deploy/static,.deploy/public}
```

4. Copie `docker-compose.yml`, `nginx/nginx.conf` e `.env` para o diretorio do servidor.

## Licenca

MIT
