<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/icons/logo-horizontal-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="public/icons/logo-horizontal-light.png" />
    <img alt="Platina Detonada — Guias Pokémon, Detonados e RetroAchievements" src="public/icons/logo-horizontal-light.png" width="100%" />
  </picture>
</p>

# Platina Detonada — Guia de Platina Pokémon

> **Aviso Legal (Disclaimer):** Este é um guia não oficial feito por fãs, sem afiliação, patrocínio ou endosso da Nintendo, Game Freak ou The Pokémon Company. Pokémon e todos os nomes relacionados são marcas registradas de seus respectivos proprietários.

Aplicação web progressiva (PWA) feita em português para acompanhar e platinar **20 jogos clássicos de Pokémon** (do Game Boy ao Nintendo DS), reunindo detonado passo a passo para iniciantes, rotas de captura, estratégias de ginásio, Pokédex com evoluções e acompanhamento de conquistas em tempo real do **RetroAchievements**.

---

## Sumário

- [Funcionalidades](#funcionalidades)
- [Jogos Suportados](#jogos-suportados)
- [APIs e Sprites](#apis-e-sprites)
- [Créditos, Fontes e Inspirações](#créditos-fontes-e-inspirações)
- [Tecnologias](#tecnologias)
- [Como Executar Localmente](#como-executar-localmente)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Aviso Sobre Contribuição e Direitos](#aviso-sobre-contribuição-e-direitos)

---

## Funcionalidades

- **Galeria com saves independentes (`/`):** seleção entre 20 jogos (com favoritos e capas dedicadas), onde cada título mantém seu próprio save (inicial, etapas, capturas, evoluções, time, notas e conquistas manuais).
- **Detonado passo a passo (`/detonado`):** capítulos organizados em ordem de progressão, alertas de itens e eventos perdíveis, recomendações de nível, filtros rápidos e análise de vantagem de tipos do time contra cada ginásio.
- **Rotas e Pokédex (`/rotas`):** encontros por localidade, método de captura (grama alta, Surf, varas, trocas, fósseis, estáticos etc.), prioridade e marcação rápida de capturas e evoluções.
- **Conquistas RetroAchievements (`/conquistas`):** acompanhamento ao vivo (com atualização automática opcional a cada 30 segundos) ou marcação manual no modo offline/sem chave. As traduções em PT-BR usam exclusivamente o dicionário curado no código e regras determinísticas por padrão, sem dependência de geração por IA em tempo de execução.
- **Guia para iniciantes (`/guia`):** página de referência com dicas práticas e conceitos essenciais para quem está começando ou buscando o 100%.
- **Ajustes e dados (`/settings`):**
  - Preferências de exibição: modo **Padrão** ou **Compacto**, **Com dicas** ou **Sem dicas**, tema **Minimalista** ou **Vibrante**, fonte **Moderna** ou **Retrô (Pixelify)** e efeitos sonoros 8-bit.
  - Controle de sprites: ativar/desativar e alternar entre **Pixel Art (Clássico)** e **Arte Oficial**.
  - **Backup local (JSON):** exportação e importação completa dos saves e preferências globais.
  - **Sincronização em nuvem opcional (MongoDB Atlas):** conta com senha protegida por `bcrypt`, código de recuperação, gerenciamento de dispositivos conectados, tokens de acesso de 15 minutos e refresh tokens rotativos (`HttpOnly`) com validade deslizante de 10 dias.
- **PWA instalável:** suporte a manifesto web e service worker para instalação no desktop e celular.

---

## Jogos Suportados

| Região / Geração | Jogo | Plataforma | ID RetroAchievements | Conquistas (ref.) | Meta Pokédex |
| --- | --- | :---: | :---: | :---: | :---: |
| Kanto (Gen I) | Pokémon Red | GB | `724` | 93 | 151 |
| Kanto (Gen I) | Pokémon Blue | GB | `586` | 90 | 151 |
| Kanto (Gen I) | Pokémon Yellow | GB | `723` | 76 | 151 |
| Johto (Gen II) | Pokémon Gold | GBC | `576` | 72 | 251 |
| Johto (Gen II) | Pokémon Silver | GBC | `722` | 75 | 251 |
| Johto (Gen II) | Pokémon Crystal | GBC | `810` | 113 | 251 |
| Hoenn (Gen III) | Pokémon Ruby | GBA | `790` | 49 | 202 |
| Hoenn (Gen III) | Pokémon Sapphire | GBA | `791` | 49 | 202 |
| Hoenn (Gen III) | Pokémon Emerald | GBA | `668` | 197 | 202 |
| Kanto (Gen III) | Pokémon FireRed | GBA | `515` | 61 | 151 |
| Kanto (Gen III) | Pokémon LeafGreen | GBA | `788` | 128 | 151 |
| Sinnoh (Gen IV) | Pokémon Diamond | NDS | `9852` | 121 | 151 |
| Sinnoh (Gen IV) | Pokémon Pearl | NDS | `25369` | 210 | 151 |
| Sinnoh (Gen IV) | Pokémon Platinum | NDS | `11732` | 101 | 210 |
| Johto (Gen IV) | Pokémon HeartGold | NDS | `7212` | 125 | 221 |
| Johto (Gen IV) | Pokémon SoulSilver | NDS | `39076` | 236 | 221 |
| Unova (Gen V) | Pokémon Black | NDS | `3887` | 118 | 156 |
| Unova (Gen V) | Pokémon White | NDS | `16211` | 73 | 156 |
| Unova (Gen V) | Pokémon Black 2 | NDS | `5853` | 45 | 301 |
| Unova (Gen V) | Pokémon White 2 | NDS | `16197` | 45 | 301 |

---

## APIs e Sprites

### PokéAPI (Sprites e Metadados)
O projeto utiliza a **[PokéAPI](https://pokeapi.co/)** e os arquivos de imagem do repositório **[PokeAPI/sprites](https://github.com/PokeAPI/sprites)** para exibir os Pokémon nas tabelas do detonado, rotas, Pokédex e ajustes:

- **Pixel Art (Clássico) via `/api/sprite?id={id}`:** rota interna que busca o sprite clássico compatível com a geração (FireRed/LeafGreen para `#1–#151`, HeartGold/SoulSilver para `#152–#493` e sprite padrão para os demais com fallback automático), recorta bordas transparentes em um PNG quadrado centralizado e mantém cache em memória para carregamento rápido.
- **Arte Oficial:** carregamento direto do *official-artwork* hospedado em `PokeAPI/sprites`.
- **Teste de conectividade via `/api/pokeapi?id={id}`:** rota proxy utilizada na tela de Ajustes para consultar nome, tipos e URLs de sprites diretamente da PokéAPI com revalidação de 24 horas.

### RetroAchievements Web API
A rota interna `/api/retroachievements` consulta o progresso de um usuário público e a lista de conquistas do jogo selecionado, sem expor a chave da API no navegador. Sem a variável `RETROACHIEVEMENTS_API_KEY`, o aplicativo continua funcionando normalmente com a lista de conquistas integrada e marcação manual.

### MongoDB Atlas (Opcional)
As rotas em `/api/cloud/*` habilitam sincronização entre dispositivos usando MongoDB Atlas. Caso `MONGODB_URI` não esteja configurada, todo o progresso permanece salvo localmente no navegador (`localStorage`), com opção de backup manual em JSON.

---

## Créditos, Fontes e Inspirações

Este projeto foi construído com base em referências criadas pela comunidade Pokémon. Todos os direitos das obras e imagens pertencem aos seus respectivos autores e detentores:

- **Inspirações para os detonados e estrutura de guia:**
  - [Pokémon Mythology — Detonado FireRed / LeafGreen](https://www.pokemythology.net/detonados/detonado-firered-leafgreen/)
  - [Bulbapedia — Walkthroughs](https://bulbapedia.bulbagarden.net/wiki/Browse:Walkthroughs)
- **Capas dos jogos:**
  - [Bulbagarden Archives — Category:Game covers](https://archives.bulbagarden.net/wiki/Category:Game_covers)
- **Imagens das insígnias:**
  - [Pokémon Brasil Wiki (Fandom) — Insígnia](https://pokemonbrasil.fandom.com/pt-br/wiki/Ins%C3%ADgnia)
- **Sprites e dados dos Pokémon:**
  - [PokéAPI](https://pokeapi.co/) e [PokeAPI/sprites](https://github.com/PokeAPI/sprites)
- **Conquistas e progresso ao vivo:**
  - [RetroAchievements](https://retroachievements.org/)

---

## Tecnologias

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS 4](https://tailwindcss.com/), [Lucide React](https://lucide.dev/), [Motion](https://motion.dev/)
- **Linguagem:** TypeScript 5
- **Banco de dados (opcional):** MongoDB (`mongodb`) + `bcryptjs` para hash de senhas
- **Tipografia:** Plus Jakarta Sans, Bricolage Grotesque, JetBrains Mono e Pixelify Sans (modo retrô)

---

## Como Executar Localmente

### Pré-requisitos
- Node.js 20+ (ou Bun)
- npm (ou bun)

### Passos

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
   cd SEU_REPOSITORIO
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. (Opcional) Copie `.env.example` para `.env.local` e preencha apenas as integrações desejadas:
   ```bash
   cp .env.example .env.local
   ```

4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

5. Acesse `http://localhost:3000`.

### Scripts Disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento (`next dev`) |
| `npm run build` | Executa o build unificado de produção e copia arquivos estáticos para standalone (`scripts/build-prod.mjs`) |
| `npm run start` | Inicia o build standalone em produção (`node .next/standalone/server.js`) |
| `npm run lint` | Executa a verificação do ESLint (`eslint.config.mjs`) |
| `npm run clean` | Remove os diretórios de build e cache (`.next` e `.next-dev`) |

---

## Variáveis de Ambiente

Todas as variáveis abaixo são opcionais — sem elas, o aplicativo funciona localmente com salvamento no navegador:

| Variável | Descrição |
| --- | --- |
| `RETROACHIEVEMENTS_API_USER` | Nome de usuário da conta RetroAchievements usada na Web API |
| `RETROACHIEVEMENTS_API_KEY` | Chave da Web API do RetroAchievements para sincronização em tempo real |
| `MONGODB_URI` | String de conexão do MongoDB Atlas para ativar login e sincronização em nuvem |
| `APP_URL` | URL pública onde a aplicação está hospedada |

> **Nota:** Nunca envie arquivos `.env` ou `.env.local` com credenciais reais para o GitHub (eles já estão ignorados no `.gitignore`). O aplicativo não realiza mais chamadas à API do Gemini; a variável `GEMINI_API_KEY` presente em `.env.example` é apenas resquício do template inicial e não precisa ser preenchida.

---

## Estrutura do Projeto

```text
├── app/
│   ├── api/
│   │   ├── cloud/              # Autenticação, refresh token (10 dias), sessões e sync (MongoDB)
│   │   ├── pokeapi/            # Consulta proxy à PokéAPI
│   │   ├── retroachievements/  # Proxy seguro para a Web API do RetroAchievements
│   │   └── sprite/             # Cache e recorte de sprites clássicos da PokéAPI
│   ├── conquistas/             # Página de conquistas do RetroAchievements
│   ├── detonado/               # Página do detonado passo a passo
│   ├── guia/                   # Página do guia de iniciantes
│   ├── rotas/                  # Página de rotas e Pokédex
│   ├── settings/               # Ajustes globais, backup JSON e nuvem
│   ├── layout.tsx
│   ├── manifest.ts             # Manifesto PWA
│   └── page.tsx                # Galeria inicial de jogos
├── components/                 # Componentes de interface e visualização
├── context/                    # Estado global da aplicação (PlatinumContext)
├── data/                       # Dados dos 20 jogos, capítulos, rotas, Pokédex e conquistas
├── hooks/                      # Hooks customizados (tema, colapso de seções, montagem)
├── lib/                        # Storage local, traduções hardcode, auth e utilitários
├── public/                     # Capas, insígnias, ícones PWA e service worker
├── scripts/                    # Script de build para produção standalone
└── .env.example                # Modelo de variáveis de ambiente
```

---

## Aviso Sobre Contribuição e Direitos

- Caso publique um fork ou deploy próprio, mantenha o aviso legal no topo e os créditos às fontes originais (Pokémon Mythology, Bulbapedia, Bulbagarden Archives, Pokémon Brasil Wiki, PokéAPI e RetroAchievements).
- Sugestões de melhorias, correções de texto ou ajustes nos detonados são bem-vindas via *issues* e *pull requests*.
