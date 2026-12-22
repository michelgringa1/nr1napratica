// Configuração central do site. Troque valores aqui, refletem em todo o site.

export const SITE = {
  domain: 'nr1napratica.online',
  url: 'https://nr1napratica.online',
  name: 'NR1 na Prática',
  // Descrição curta usada como fallback de meta description e no schema Organization.
  tagline: 'Portal NR1 na Prática: NR-1, riscos psicossociais e a carreira de Gestor de NR1',
  lang: 'pt-BR',
  locale: 'pt_BR',
  // Rastreio de cliques (D34): todo botão de afiliado passa por /go/<produto>/?s=<pagina>_<posicao>
  // (api/go.php registra o clique e responde 302 para a Hotmart). Os destinos reais ficam em scripts/go-map.json
  // (fonte única; o PHP é gerado dele com o kit do Gestor, com --sinais). Rota da Formação:
  affiliatePath: '/go/formacao-gestor-nr1/',
  // Documentação apenas (nada lê isto): o link real da Formação está em scripts/go-map.json e, para os links
  // antigos /vai/formacao/ (mantidos), no .htaccess. O .htaccess responde 302 (não 301).
  affiliateTarget: 'https://go.hotmart.com/E107148543R?src=blogreview',
  // Data de atualização exibida ("Atualizado em ..."). Atualize a cada revisão.
  updatedLabel: 'Julho/2026',
  updatedISO: '2026-07-10',
  // Analytics: preencha quando tiver os IDs (deixe vazio para não renderizar).
  ga4Id: 'G-4LMQRL02CF',
  gtmId: '', // ex.: 'GTM-XXXXXXX'
  // Meta Pixel: SÓ o ID (público, client-side). NUNCA colocar o token/CAPI aqui.
  metaPixelId: '369012164131148',
  // Microsoft Clarity: mapa de calor + gravações ("onde clicaram"). Cole o ID do
  // projeto (grátis em clarity.microsoft.com) para ativar. Deixe vazio para não renderizar.
  clarityId: 'xn3u6ydyrv',
} as const;

// Persona-placeholder de autoria (E-E-A-T). Substitua pela bio real quando tiver.
export const AUTHOR = {
  name: 'Equipe NR1 na Prática',
  // Para artigos assinados por pessoa, troque por um nome/persona consistente.
  penName: 'Rafael Menezes',
  role: 'Analista de conteúdo em SST e gestão de pessoas',
  bio: 'Equipe editorial dedicada a acompanhar as mudanças da NR-1, os riscos psicossociais e o mercado de trabalho para gestores e consultores da área. Conteúdo informativo, com fontes oficiais (MTE, gov.br) e revisão periódica.',
  url: 'https://nr1napratica.online/sobre/',
  // Perfis do autor/portal (E-E-A-T). Preencha com URLs reais quando tiver.
  sameAs: [
    // 'https://www.linkedin.com/in/SEU-PERFIL/',
    // 'https://www.instagram.com/SEU-PERFIL/',
  ] as string[],
} as const;

// Itens de navegação principal.
export const NAV = [
  { label: 'Início', href: '/' },
  { label: 'NR-1 em 2026', href: '/nr-1-atualizada-2026/' },
  { label: 'Review da Formação', href: '/formacao-gestor-de-nr1-izabella-camargo-review/' },
  { label: 'Imersão NR1', href: '/imersao-nr1-na-pratica/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Sobre', href: '/sobre/' },
] as const;

// ---------------------------------------------------------------------------
// /go/ (D34): rotas dos botões de afiliado. Os slugs têm de existir em scripts/go-map.json (a trava-go confere).
// ---------------------------------------------------------------------------
// Imersão: o `s` do botão É o `src` que a Hotmart já recebia (bannerblg = banner, rvwimsao = links do post), então o
// endereço final sai idêntico ao de antes e a casa de vendas por `src` continua valendo. Só trocar com o Michel.
export const GO_IMERSAO = '/go/imersao-nr1-na-pratica/';

// Código curto de cada página que tem botão da Formação (entra no `s`: <pagina>_<posicao>, até 40 caracteres).
// Página nova com botão da Formação: acrescente aqui, senão o build para (de propósito: slug sem código = botão sem rastreio).
const GO_PAGINAS: Record<string, string> = {
  '/': 'home',
  '/multa-nr1-2026/': 'multa',
  '/riscos-psicossociais-exemplos/': 'riscos',
  '/gro-e-pgr-o-que-e/': 'gro-pgr',
  '/sobre/': 'sobre',
  '/blog/': 'blog',
  '/formacao-gestor-de-nr1-izabella-camargo-review/': 'review',
  '/carreira-gestor-de-nr1-com-proposito/': 'carreira',
  '/nr-1-atualizada-2026/': 'pilar',
  '/por-que-se-tornar-gestor-de-nr1-agora/': 'porque-gestor',
  '/blog/gestor-de-nr1-o-que-faz/': 'post-o-que-faz',
  '/blog/quanto-ganha-consultor-nr1/': 'post-quanto-ganha',
  '/blog/como-atuar-com-nr1-sem-diploma/': 'post-sem-diploma',
  '/blog/imersao-nr1-na-pratica-izabella-camargo/': 'post-imersao',
  '/mapeamento-de-riscos-psicossociais/': 'mapeamento',
  '/consultoria-de-nr1/': 'consultoria',
  '/fap-2027/': 'fap',
  '/aep-avaliacao-ergonomica-preliminar/': 'aep',
  '/o-que-e-nr-1/': 'onr1',
  '/nr-1-saude-mental-no-trabalho/': 'saudemental',
  '/nr1-para-psicologos/': 'psicologo',
};

// Livro "Dá um Tempo!" (Izabella Camargo), produto de apoio na Shopee (link autorizado pelo Michel em 10/11/2026). O card entra pelo
// componente CardLivro.astro, uma posição por página (card-livro): /go/livro-da-um-tempo-<codigo-da-pagina>/?s=<codigo-da-pagina>_card-livro.
// Desde 23/11/2026 cada página tem o SEU link curto da Shopee, gerado no painel com Sub_id (nr1 / página / cardlivro / daumtempo), e portanto
// o seu slug em scripts/go-map.json (a Shopee só rastreia por Sub_id se cada botão tiver o seu link). O slug antigo `livro-da-um-tempo`
// segue no mapa só para links antigos; nenhuma página o usa mais. Página nova com card: gerar o link no painel e acrescentar o slug no mapa.
export const GO_LIVRO = '/go/livro-da-um-tempo';

/** Endereço do botão da Formação numa página: /go/formacao-gestor-nr1/?s=<codigo-da-pagina>_<posicao>. */
export function goFormacao(pathname: string, pos: string): string {
  const pagina = GO_PAGINAS[pathname];
  if (!pagina) {
    throw new Error(`/go/: a página ${pathname} não tem código em GO_PAGINAS (src/data/site.ts). Acrescente antes de pôr um botão da Formação nela.`);
  }
  const s = `${pagina}_${pos}`;
  if (!/^[a-z0-9_-]{1,40}$/.test(s)) {
    throw new Error(`/go/: posição inválida "${s}" (use a-z, 0-9, _ e -, até 40 caracteres).`);
  }
  return `${SITE.affiliatePath}?s=${s}`;
}

/** Endereço do botão do card do livro numa página: /go/livro-da-um-tempo-<codigo-da-pagina>/?s=<codigo-da-pagina>_card-livro (uma posição só por página). */
export function goLivro(pathname: string): string {
  const pagina = GO_PAGINAS[pathname];
  if (!pagina) {
    throw new Error(`/go/: a página ${pathname} não tem código em GO_PAGINAS (src/data/site.ts). Acrescente antes de pôr o card do livro nela.`);
  }
  const s = `${pagina}_card-livro`;
  if (!/^[a-z0-9_-]{1,40}$/.test(s)) {
    throw new Error(`/go/: posição inválida "${s}" (use a-z, 0-9, _ e -, até 40 caracteres).`);
  }
  const slug = `${GO_LIVRO.replace('/go/', '')}-${pagina}`;
  if (!/^[a-z0-9-]{1,40}$/.test(slug)) {
    throw new Error(`/go/: slug inválido "${slug}" (use a-z, 0-9 e -, até 40 caracteres).`);
  }
  return `/go/${slug}/?s=${s}`;
}

/** Código curto da página (o mesmo de GO_PAGINAS), ou null se a página não tem código. Usado pela barra lateral. */
export function codigoPagina(pathname: string): string | null {
  return GO_PAGINAS[pathname] ?? null;
}

// Páginas fora de GO_PAGINAS que também têm barra lateral. Não têm link próprio da Shopee: usam o link geral do livro.
const SO_BARRA: Record<string, string> = {
  '/imersao-nr1-na-pratica/': 'imersao',
  '/contato/': 'contato',
  '/politica-de-privacidade/': 'privacidade',
};

/** Páginas com barra lateral (livro e artigos): todas, menos a Home e a 404. */
export function temBarraLateral(pathname: string): boolean {
  return pathname !== '/' && (GO_PAGINAS[pathname] !== undefined || SO_BARRA[pathname] !== undefined);
}

/** Código e endereço do botão do livro na barra lateral. */
export function livroDaBarra(pathname: string): { pagina: string; href: string } {
  const pagina = GO_PAGINAS[pathname];
  if (pagina) return { pagina, href: goLivro(pathname) };
  const codigo = SO_BARRA[pathname] ?? 'site';
  return { pagina: codigo, href: `${GO_LIVRO}/?s=${codigo}_lateral` };
}

// ---------------------------------------------------------------------------
// Ofertas low ticket (14/12/2026, links enviados pelo Michel; 22/12/2026: só o e-book e o Curso Aprofundada, Docs e Business viraram order bumps
// e saíram do site). Uma oferta por página, no lugar do banner da Imersão
// (BannerImersao.astro decide). Preço, garantia e conteúdo lidos em 14/12/2026 nas páginas dos produtos.
// O `s` do botão É o `src` que a Hotmart recebe: lt-<codigo-da-pagina> (sem "_", a Hotmart corta nele).
// ---------------------------------------------------------------------------
export type Oferta = 'ebook' | 'aprofundada';

const OFERTA_POR_PAGINA: Record<string, Oferta> = {
  '/blog/gestor-de-nr1-o-que-faz/': 'ebook',
  '/o-que-e-nr-1/': 'ebook',
  '/nr-1-saude-mental-no-trabalho/': 'ebook',
  '/nr-1-atualizada-2026/': 'ebook',
  '/nr1-para-psicologos/': 'ebook',
  '/blog/como-atuar-com-nr1-sem-diploma/': 'ebook',
  '/por-que-se-tornar-gestor-de-nr1-agora/': 'ebook',
  '/mapeamento-de-riscos-psicossociais/': 'ebook',
  '/gro-e-pgr-o-que-e/': 'ebook',
  '/aep-avaliacao-ergonomica-preliminar/': 'ebook',
  '/riscos-psicossociais-exemplos/': 'ebook',
  '/consultoria-de-nr1/': 'ebook',
  '/blog/quanto-ganha-consultor-nr1/': 'ebook',
  '/carreira-gestor-de-nr1-com-proposito/': 'ebook',
  '/multa-nr1-2026/': 'aprofundada',
  '/fap-2027/': 'aprofundada',
  '/blog/': 'aprofundada',
};

const SLUG_DA_OFERTA: Record<Oferta, string> = {
  ebook: 'nr1-ebook-comecar',
  aprofundada: 'nr1-aprofundada',
};

/** Oferta low ticket da página, ou null (a página segue com o banner da Imersão). */
export function ofertaDaPagina(pathname: string): { tipo: Oferta; href: string } | null {
  const tipo = OFERTA_POR_PAGINA[pathname];
  if (!tipo) return null;
  return { tipo, href: `/go/${SLUG_DA_OFERTA[tipo]}/?s=lt-${GO_PAGINAS[pathname]}` };
}
