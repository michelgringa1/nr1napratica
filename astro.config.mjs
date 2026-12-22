// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Tabelas escritas em markdown (posts do blog) saem sem contêiner. A tabela de 3 colunas do post da Imersão
// tem 347 px de largura mínima e estourava a tela a 320 e 360 px. Cada <table> do markdown ganha um
// <div class="table-scroll"> (CSS em global.css: overflow-x auto, sem borda nem margem), que não muda
// nada em telas largas. As tabelas das páginas .astro já usam o <div class="table-wrap"> à mão.
function rehypeTabelaRolavel() {
  const envolver = (no) => {
    if (!no.children) return;
    no.children = no.children.map((filho) => {
      envolver(filho);
      return filho.type === 'element' && filho.tagName === 'table'
        ? { type: 'element', tagName: 'div', properties: { className: ['table-scroll'] }, children: [filho] }
        : filho;
    });
  };
  return (arvore) => envolver(arvore);
}

// https://astro.build/config
export default defineConfig({
  site: 'https://nr1napratica.online',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rehypeTabelaRolavel],
  },
  integrations: [
    sitemap({
      // /vai/ é redirect de afiliado e a política (noindex) ficam fora do sitemap
      filter: (page) =>
        !page.includes('/vai/') && !page.includes('/politica-de-privacidade/'),
      // lastmod: data da última atualização relevante do site (bump ao revisar em massa).
      // Páginas alteradas depois da base ganham data própria em ALTERADAS (caminho com barra final).
      serialize(item) {
        const ALTERADAS = {
          '/': '2026-12-03',
          '/fap-2027/': '2026-12-03',
          '/formacao-gestor-de-nr1-izabella-camargo-review/': '2026-12-03',
          '/blog/gestor-de-nr1-o-que-faz/': '2026-12-03',
          '/blog/quanto-ganha-consultor-nr1/': '2026-12-03',
          '/por-que-se-tornar-gestor-de-nr1-agora/': '2026-12-03',
          '/consultoria-de-nr1/': '2026-12-22',
          '/aep-avaliacao-ergonomica-preliminar/': '2026-12-22',
          '/mapeamento-de-riscos-psicossociais/': '2026-12-22',
          '/carreira-gestor-de-nr1-com-proposito/': '2026-12-22',
          '/ebook-nr1-por-onde-comecar/': '2026-12-22',
        };
        item.lastmod = `${ALTERADAS[new URL(item.url).pathname] ?? '2026-11-20'}T00:00:00.000Z`;
        return item;
      },
    }),
  ],
  build: {
    // gera dist/pagina/index.html — URLs limpas com barra final
    format: 'directory',
  },
});
