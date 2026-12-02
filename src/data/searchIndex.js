/**
 * Índice da busca do site (lupa no menu).
 * Cada item aponta para uma página ou seção (âncora #id).
 * `keywords` amplia os termos encontrados além do título e do resumo.
 * Ao criar uma página ou seção nova, adicione um item aqui.
 */

const WHATSAPP_URL =
  'https://wa.me/5534999793418?text=Ol%C3%A1!%20Gostaria%20de%20falar%20com%20a%20equipe%20da%20Flycast.';

export const SEARCH_INDEX = [
  // Home
  {
    page: 'Home',
    title: 'Flycast — Transmissão aérea e dados de voo',
    excerpt: 'Conexão e inteligência aeronáutica para helicópteros, aviões e escolas de aviação.',
    to: '/',
    keywords: 'inicio início home pagina inicial flycast empresa',
  },
  {
    page: 'Home',
    title: 'Soluções por vertical',
    excerpt: 'Livecast PRO, Livecast IA, Air Bind, Extender, FlyBox, Fly Record e FlyHub.',
    to: '/#solucoes',
    keywords: 'solucoes produtos catalogo helicopteros avioes livecast extender flybox flyhub air bind fly record',
  },
  {
    page: 'Home',
    title: 'Livecast IA',
    excerpt: 'Reconhecimento facial, identificação de veículos e leitura de placas integrados à transmissão ao vivo.',
    to: '/#solucoes',
    keywords: 'ia inteligencia artificial visao computacional reconhecimento facial placas alpr veiculos carros seguranca publica monitoramento',
  },
  {
    page: 'Home',
    title: 'Comparativo de soluções',
    excerpt: 'Escolha o nível de inteligência que a sua operação exige.',
    to: '/#comparativo',
    keywords: 'comparar comparativo niveis planos diferenca',
  },
  {
    page: 'Home',
    title: 'Nossos clientes',
    excerpt: 'Helicoptero.tv, COMAVE, Águia, Aeromot, Inpaer, Golden Fly, Helinews, Aeroclube, Viasoft e i9 Hub.',
    to: '/#clientes',
    keywords: 'clientes parceiros cases pmmg pmesp policia militar comave aguia aeromot inpaer golden fly helinews aeroclube viasoft i9 hub helicoptero.tv',
  },

  // Helicópteros — Transmissão Aérea
  {
    page: 'Helicópteros',
    title: 'Transmissão Aérea',
    excerpt: 'Conexão e transmissão de vídeo ao vivo garantidas em qualquer altitude.',
    to: '/solucoes/transmissao-aerea',
    keywords: 'transmissao ao vivo live video streaming helicoptero helicopteros 5g 4g celular conectividade',
  },
  {
    page: 'Helicópteros',
    title: 'Livecast PRO',
    excerpt: 'Unidade embarcada de transmissão ao vivo em alta definição, com soma de banda para até 12 modems 5G.',
    to: '/solucoes/transmissao-aerea#livecast-pro',
    keywords: 'livecast pro hardware embarcado bonding soma de banda modems 5g livecooling aluminio aeronautico hd',
  },
  {
    page: 'Helicópteros',
    title: 'Extender',
    excerpt: 'Módulo portátil com modems e antenas de alto ganho para maior alcance em voos longos.',
    to: '/solucoes/transmissao-aerea#extender',
    keywords: 'extender antenas alcance longa distancia modems ethernet amplificador sinal',
  },
  {
    page: 'Helicópteros',
    title: 'Especificações técnicas',
    excerpt: 'Hardware e ficha técnica do Livecast PRO e do Extender.',
    to: '/solucoes/transmissao-aerea#hardware',
    keywords: 'ficha tecnica especificacoes pdf hardware datasheet',
  },
  {
    page: 'Helicópteros',
    title: 'Air Bind',
    excerpt: 'Garante a conectividade básica da aeronave com transmissão em tempo real de telemetria e áudio da cabine.',
    to: '/#solucoes',
    keywords: 'air bind airbind conectividade telemetria audio cabine tempo real',
  },

  // Helicópteros — Serviços Integrados
  {
    page: 'Helicópteros',
    title: 'Serviços Integrados',
    excerpt: 'Engenharia aeronáutica, integração e homologação de câmeras em helicópteros.',
    to: '/solucoes/servicos-integrados',
    keywords: 'servicos integrados engenharia aeronautica homologacao suporte tecnico emissoras tv televisao',
  },
  {
    page: 'Helicópteros',
    title: 'Instalação de câmeras em helicópteros',
    excerpt: 'Especialistas em instalação de câmeras e transmissão aérea.',
    to: '/solucoes/servicos-integrados#servicos',
    keywords: 'instalacao cameras camera helicoptero imagens estaveis integracao',
  },

  // Helicópteros — Setores Atendidos
  {
    page: 'Helicópteros',
    title: 'Setores atendidos',
    excerpt: 'Operações governamentais e militares, aviação executiva e setor privado.',
    to: '/solucoes/setores-atendidos',
    keywords: 'setores governo governamentais militar militares seguranca publica policia aviacao executiva privado corporativo empresas',
  },

  // Aviões
  {
    page: 'Aviões',
    title: 'Soluções para aviões',
    excerpt: 'Conheça melhor seu voo: mais informação para cuidar da sua aeronave.',
    to: '/solucoes/avioes',
    keywords: 'aviao avioes aeronave proprietario dono piloto',
  },
  {
    page: 'Aviões',
    title: 'Da aeronave à inteligência operacional',
    excerpt: 'Captura, sincronização e análise dos dados de voo.',
    to: '/solucoes/avioes#solucao',
    keywords: 'como funciona captura sincronizacao analise fluxo',
  },
  {
    page: 'Aviões',
    title: 'FlyHub — Dados de voo',
    excerpt: 'O histórico da sua aeronave em um só lugar: telemetria, áudio, vídeo e eventos.',
    to: '/solucoes/avioes#flyhub',
    keywords: 'flyhub fly hub plataforma nuvem historico registros telemetria replay 3d diario de bordo',
  },
  {
    page: 'Aviões',
    title: 'FlyBox',
    excerpt: 'Computador de bordo autônomo que grava telemetria, vídeo do cockpit e áudio da cabine.',
    to: '/solucoes/avioes#arquitetura',
    keywords: 'flybox fly box hardware gravador computador de bordo gps sensores cockpit',
  },
  {
    page: 'Aviões',
    title: 'Arquitetura técnica do ecossistema',
    excerpt: 'Fontes de dados (Air Bind, FlyBox e importação de arquivos), processamento e visualização no FlyHub.',
    to: '/solucoes/avioes#arquitetura',
    keywords: 'arquitetura ecossistema fonte de dados importacao arquivos processamento air bind airbind',
  },
  {
    page: 'Aviões',
    title: 'Inpaer Colt com FlyBox',
    excerpt: 'Tecnologia integrada de fábrica pela Inpaer.',
    to: '/solucoes/avioes#inpaer',
    keywords: 'inpaer colt fabrica homologado flybox',
  },

  // Escolas de Aviação
  {
    page: 'Escolas de Aviação',
    title: 'A nova era da instrução de voo',
    excerpt: 'FlyBox, Fly Record e FlyHub para escolas de aviação e CIACs.',
    to: '/solucoes/escolas-de-aviacao',
    keywords: 'escola escolas aviacao ciac ciacs aeroclube instrucao instrutor aluno alunos treinamento',
  },
  {
    page: 'Escolas de Aviação',
    title: 'O custo oculto da subjetividade na instrução',
    excerpt: 'Erros de julgamento de pilotagem, aplicação incorreta de comandos e falhas na supervisão.',
    to: '/solucoes/escolas-de-aviacao#subjetividade',
    keywords: 'erros pilotagem comandos supervisao subjetividade seguranca',
  },
  {
    page: 'Escolas de Aviação',
    title: 'Como funciona',
    excerpt: 'Etapas de captura, sincronização e análise centralizada.',
    to: '/solucoes/escolas-de-aviacao#como-funciona',
    keywords: 'como funciona etapas captura sincronizacao analise',
  },
  {
    page: 'Escolas de Aviação',
    title: 'Fly Record',
    excerpt: 'Aplicativo para celular e tablet que captura vídeo, áudio e GPS sem custo de hardware inicial.',
    to: '/solucoes/escolas-de-aviacao#fly-record',
    keywords: 'fly record flyrecord aplicativo app celular tablet smartphone gravacao',
  },
  {
    page: 'Escolas de Aviação',
    title: 'Inteligência artificial no debriefing',
    excerpt: 'O instrutor analisa. A inteligência artificial potencializa.',
    to: '/solucoes/escolas-de-aviacao#ia-multimodal',
    keywords: 'ia inteligencia artificial multimodal debriefing score avaliacao',
  },
  {
    page: 'Escolas de Aviação',
    title: 'Impacto na rentabilidade do CIAC',
    excerpt: 'Gestão de alunos e frotas com dados de voo.',
    to: '/solucoes/escolas-de-aviacao#ciac',
    keywords: 'rentabilidade custos gestao frota frotas alunos manutencao preditiva',
  },
  {
    page: 'Escolas de Aviação',
    title: 'Leve o FlyHub para sua escola',
    excerpt: 'Fale com a equipe e solicite uma demonstração.',
    to: '/solucoes/escolas-de-aviacao#contato',
    keywords: 'demonstracao demo contato flyhub escola',
  },

  // Sobre
  {
    page: 'Sobre Nós',
    title: 'Sobre a Flycast',
    excerpt: 'Tecnologia que conecta a aviação. Desenvolver, integrar e validar.',
    to: '/sobre-nos',
    keywords: 'sobre empresa quem somos historia institucional uberlandia minas gerais equipe',
  },

  // Contato
  {
    page: 'Contato',
    title: 'Falar com a equipe no WhatsApp',
    excerpt: '+55 34 99979-3418',
    href: WHATSAPP_URL,
    keywords: 'contato whatsapp telefone fone orcamento proposta comercial especialista consultor atendimento',
  },
];

// Minúsculas e sem acentos, para "aviao" encontrar "Avião"
export const normalize = (text) =>
  (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();

const PREPARED = SEARCH_INDEX.map((item) => ({
  item,
  title: normalize(item.title),
  body: normalize(`${item.page} ${item.excerpt} ${item.keywords}`),
}));

/** Todos os termos digitados precisam aparecer; título pesa mais. */
export const searchSite = (query, limit = 8) => {
  const terms = normalize(query).split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];

  return PREPARED.map(({ item, title, body }) => {
    let score = 0;
    for (const term of terms) {
      if (title.startsWith(term)) score += 6;
      else if (title.includes(term)) score += 4;
      else if (body.includes(term)) score += 1;
      else return null;
    }
    return { item, score };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.item);
};
