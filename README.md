# Basketo

Frontend Vue 3 + TypeScript + Vite para explorar times, jogadores e estatísticas da NBA.

## Desenvolvimento

Requisitos: Node.js 18+ e npm.

```bash
npm ci
npm run dev
```

```bash
npm test
npm run build
npm run preview
```

## Interface

- Tema escuro, com cores padrão laranja (`#F9A03F`) e dourado (`#FFD5A4`).
- Logo de bola de basquete sem moldura no cabeçalho; SVG do futuro ícone de aplicativo reservado em `src/assets/basketo-app-icon.svg`.
- Menus Jogadores, Times e Números com ícones Lucide e layout responsivo.
- Time favorito das 30 franquias, agrupadas por conferência, escolhido no cabeçalho ou no modal da primeira visita. A preferência é persistida no navegador e pode ser removida (tema Basketo). Escolher “Agora não” também é lembrado.
- Paletas no arquivo `src/data/teamThemes.ts`, inspiradas nas cores das franquias e adaptadas à legibilidade do modo escuro. Não são códigos certificados por manuais de marca.
- Lista de franquias: [NBA — About the NBA](https://www.nba.com/news/about).
- Integração com a Basketo-API ainda não implementada. As seções Jogadores e Números indicam esse estado; a seção Times lista as 30 franquias e permite acessar suas páginas (sem alterar o favorito). Os detalhes apresentam apenas o catálogo local até a integração.

## Organização

- `src/router.ts`: rotas em hash para início, lista e detalhes (compatíveis com hospedagem estática).
- `src/views/`: páginas de início, lista e detalhes.
- `src/components/`: cabeçalho, menus e marca.
- `src/data/teamThemes.ts`: catálogo de temas independente da API.
- `src/composables/useTeamTheme.ts`: estado e persistência.
- `src/styles/main-page.css`: identidade visual e responsividade.
- `tests/`: integridade do catálogo, fallback e contraste de texto.
