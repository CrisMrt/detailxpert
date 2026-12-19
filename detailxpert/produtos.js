// Catálogo da loja. Para acrescentar um produto, copia um bloco { ... } e muda os valores.
//
//   id          texto único, sem espaços nem acentos (não mudar depois de publicado)
//   nome        nome do produto
//   categoria   os filtros da loja são criados a partir das categorias que aqui existirem
//   descricao   texto curto (aparece no cartão e no detalhe)
//   preco       número em euros, ex.: 24.90 — ou null para "Sob consulta"
//   imagens     caminhos das fotos, a primeira é a principal; [] mostra uma imagem neutra
//   disponivel  true ou false (false mostra "Indisponível" e bloqueia a encomenda)
//   exemplo     opcional: true mostra a etiqueta "Exemplo". Nos produtos reais, apaga esta linha
//
// O número de WhatsApp está em config.js.
//
// CONFIRMAR: todos os produtos abaixo são EXEMPLOS. Substituir pela lista real da empresa.
const PRODUTOS = [
  {
    id: 'kit-limpeza-exterior',
    nome: 'Kit de limpeza exterior',
    categoria: 'Kits de limpeza',
    descricao: 'Conjunto para lavar o carro em casa com cuidado: champô, luva de lavagem e pano de secagem.',
    preco: null,
    imagens: ['assets/espuma.jpg', 'assets/integra.jpg'],
    disponivel: true,
    exemplo: true
  },
  {
    id: 'kit-cuidado-pele',
    nome: 'Kit de cuidado de pele',
    categoria: 'Kits de limpeza',
    descricao: 'Produto de limpeza, creme hidratante e escova macia para manter os bancos em pele.',
    preco: null,
    imagens: ['assets/banco-depois.jpg', 'assets/porsche-banco-depois.jpg'],
    disponivel: true,
    exemplo: true
  },
  {
    id: 'selante-pintura',
    nome: 'Selante para pintura',
    categoria: 'Proteção',
    descricao: 'Proteção de aplicação manual para a pintura, a usar depois da lavagem.',
    preco: null,
    imagens: ['assets/porsche-911.jpg', 'assets/polimento.jpg'],
    disponivel: true,
    exemplo: true
  },
  {
    id: 'protetor-plasticos',
    nome: 'Protetor de plásticos interiores',
    categoria: 'Proteção',
    descricao: 'Cuidado para o tablier, a consola e os painéis das portas.',
    preco: null,
    imagens: ['assets/consola-depois.jpg'],
    disponivel: true,
    exemplo: true
  },
  {
    id: 'vale-polimento',
    nome: 'Vale de polimento',
    categoria: 'Vales de serviço',
    descricao: 'Vale para oferecer um serviço de polimento no estúdio, em Santa Iria de Azóia.',
    preco: null,
    imagens: ['assets/polimento.jpg', 'assets/integra.jpg'],
    disponivel: true,
    exemplo: true
  },
  {
    id: 'vale-restauro-volante',
    nome: 'Vale de restauro de volante',
    categoria: 'Vales de serviço',
    descricao: 'Vale para oferecer o restauro de um volante em pele no estúdio, em Santa Iria de Azóia.',
    preco: null,
    imagens: ['assets/volante-depois.jpg', 'assets/volante-antes.jpg'],
    disponivel: true,
    exemplo: true
  }
];
