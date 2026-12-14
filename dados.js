/* =========================================================
   DADOS DO SITE — "Nas Unidades"
   Para acrescentar uma plataforma: copie um bloco { ... }
   dentro da página certa e altere nome, descricao e link.
   Para acrescentar uma página nova: copie uma página inteira
   e crie um ficheiro .html igual aos outros (muda só data-pagina).
   ========================================================= */

const SITE = {
  titulo: "TIC Inclusiva",
  subtitulo: "2026/2027",
  saudacao: "Olá! O que vamos fazer hoje?",
  rodape: {
    linha1: "Projeto TIC Inclusiva · 2026/2027",
    linha2: "Em colaboração com a Educação Especial",
    escola: "Agrupamento de Escolas de Nun'Álvares",
    escolaLink: "https://www.aenunalvares.edu.pt/",
    email: "f1535@aenunalvares.edu.pt"
  }
};

const PAGINAS = [
  {
    id: "desenhar",
    nome: "Desenhar",
    resumo: "Criar desenhos e pixel art no computador ou no tablet.",
    cor: "azul",
    icone: "lapis",
    plataformas: [
      { nome: "Sketch.io", descricao: "Desenho digital simples, diretamente no navegador.", link: "https://sketch.io/sketchpad/pt/" },
      { nome: "Pixel Me", descricao: "Transforma uma fotografia em pixel art, de forma rápida e divertida.", link: "https://pixel-me.tokyo/en/" },
      { nome: "Pixel art", descricao: "Gerador de grelhas para pintar quadrados e criar desenhos com coordenadas.", link: "https://domowenauczanie.pl/generator/" }
    ]
  },
  {
    id: "programar",
    nome: "Programar",
    resumo: "Dar ordens ao computador com blocos e resolver desafios.",
    cor: "verde",
    icone: "blocos",
    plataformas: [
      { nome: "MakeCode", descricao: "Programação por blocos para a micro:bit, com simulador no ecrã.", link: "https://makecode.microbit.org/" },
      { nome: "Blockly Games", descricao: "Jogos com blocos para aprender os primeiros passos da programação.", link: "https://blockly.games/?lang=pt" },
      { nome: "Scratch", descricao: "Criar histórias, jogos e animações com blocos de programação.", link: "https://scratch.mit.edu/projects/editor/" },
      { nome: "Rodocodo", descricao: "Puzzles simples de programação, ideais para começar.", link: "https://www.rodocodo.com/hour-of-code/rodocodo-code-hour/" }
    ]
  },
  {
    id: "jogar",
    nome: "Jogar",
    resumo: "Jogos e puzzles para pensar, observar e descobrir.",
    cor: "laranja",
    icone: "comando",
    plataformas: [
      { nome: "Quick, Draw!", descricao: "Desenha e vê se a inteligência artificial adivinha o desenho.", link: "https://quickdraw.withgoogle.com/" },
      { nome: "Digipuzzle", descricao: "Puzzles e jogos educativos para treinar a atenção e a lógica.", link: "https://www.digipuzzle.net/" },
      { nome: "Arts & Culture", descricao: "Jogos e puzzles com obras de arte de museus de todo o mundo.", link: "https://artsandculture.google.com/play?hl=pt-pt" }
    ]
  },
  {
    id: "rato-e-teclado",
    nome: "Rato e teclado",
    resumo: "Praticar o clique, o arrastar e a escrita no teclado.",
    cor: "roxo",
    icone: "rato",
    plataformas: [
      { nome: "Checkbox Toys", descricao: "Pequenos jogos para treinar o uso do rato.", link: "https://checkbox.toys/" },
      { nome: "TypeTastic", descricao: "Jogos para aprender a usar o teclado.", link: "https://typetastic.com/" }
    ]
  },
  {
    id: "portefolio",
    nome: "Portefólio",
    resumo: "Guardar e mostrar os trabalhos feitos na Unidade.",
    cor: "turquesa",
    icone: "livro",
    plataformas: [
      { nome: "Unidade X", descricao: "Portefólio digital dos alunos da Unidade opção bulbapp.", link: "https://www.bulbapp.com/" },
      { nome: "Unidade X", descricao: "Portefólio digital dos alunos da Unidade opção wakelet.", link: "https://wakelet.com/" },
      { nome: "Unidade X", descricao: "Portefólio digital dos alunos da Unidade opção padlet.", link: "https://padlet.com/" }
    ]
  }
];
