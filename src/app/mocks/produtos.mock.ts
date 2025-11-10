// src/app/mock/produtos.mock.ts
export const MOCK_PRODUTOS = [
  {
    id: 1,
    nome: "Café Expresso Clássico",
    imagem: "assets/CafeExpressoClassico.png",
    preco: 7.5,
    categoria: "Bebida quente",
    descricao: "Nosso expresso clássico, feito com grãos 100% arábica, aroma intenso e sabor marcante.",
    variantes: [
      { nome: "Pequeno (100ml)", preco: 7.5 },
      { nome: "Médio (200ml)", preco: 9.0 },
      { nome: "Grande (300ml)", preco: 10.5 }
    ]
  },
  {
    id: 2,
    nome: "Cappuccino Cremoso",
    imagem: "assets/CappuccinoCremoso.png",
    preco: 11.0,
    categoria: "Bebida quente",
    descricao: "Cappuccino artesanal com leite vaporizado e toque de chocolate em pó.",
    variantes: [
      { nome: "Tradicional", preco: 11.0 },
      { nome: "Com canela", preco: 11.5 }
    ]
  },
  {
    id: 3,
    nome: "Iced Coffee Vanilla",
    imagem: "assets/IcedCoffeeVanilla.png",
    preco: 12.0,
    categoria: "Bebida fria",
    descricao: "Café gelado com essência natural de baunilha, refrescante e suave.",
    variantes: [
      { nome: "Com leite integral", preco: 12.0 },
      { nome: "Com leite vegetal", preco: 13.0 }
    ]
  },
  {
    id: 4,
    nome: "Brownie de Chocolate Belga",
    imagem: "assets/BrownieChocolateBelga.png",
    preco: 8.5,
    categoria: "Doce",
    descricao: "Brownie artesanal com chocolate belga 70%, crocante por fora e macio por dentro.",
    variantes: [
      { nome: "Tradicional", preco: 8.5 },
      { nome: "Com nozes", preco: 9.0 }
    ]
  },
  {
    id: 5,
    nome: "Torta de Limão Siciliano",
    imagem: "assets/TortaLimaoSiciliano.png",
    preco: 9.5,
    categoria: "Doce",
    descricao: "Torta leve e refrescante com creme de limão siciliano e base crocante amanteigada.",
    variantes: [
      { nome: "Fatia", preco: 9.5 },
      { nome: "Mini torta individual", preco: 11.0 }
    ]
  },
  {
    id: 6,
    nome: "Coxinha de Frango Artesanal",
    imagem: "assets/CoxinhaFrangoArtesanal.png",
    preco: 6.0,
    categoria: "Salgado",
    descricao: "Coxinha dourada, recheada com frango desfiado e temperos caseiros.",
    variantes: [
      { nome: "Unidade", preco: 6.0 },
      { nome: "Combo 3 unidades", preco: 16.0 }
    ]
  },
  {
    id: 7,
    nome: "Croissant de Queijo",
    imagem: "assets/CroissantQueijo.png",
    preco: 7.0,
    categoria: "Salgado",
    descricao: "Croissant francês folhado e recheado com queijo derretido na medida certa.",
    variantes: [
      { nome: "Queijo minas", preco: 7.0 },
      { nome: "Queijo e presunto", preco: 7.5 }
    ]
  },
  {
    id: 8,
    nome: "Milkshake de Chocolate",
    imagem: "assets/MilkshakeChocolate.png",
    preco: 14.0,
    categoria: "Bebida fria",
    descricao: "Milkshake cremoso de chocolate com cobertura artesanal e textura aveludada.",
    variantes: [
      { nome: "Tradicional", preco: 14.0 },
      { nome: "Com chantilly", preco: 15.0 }
    ]
  },
  {
    id: 9,
    nome: "Cheesecake de Frutas Vermelhas",
    imagem: "assets/CheesecakeFrutasVermelhas.png",
    preco: 10.0,
    categoria: "Doce",
    descricao: "Cheesecake leve e suave com calda artesanal de frutas vermelhas frescas.",
    variantes: [
      { nome: "Fatia", preco: 10.0 },
      { nome: "Mini cheesecake", preco: 12.0 }
    ]
  },
  {
    id: 10,
    nome: "Bolo de Chocolate",
    imagem: "assets/BoloDeChocolate.jpg",
    preco: 10.0,
    categoria: "Doce",
    descricao: "Delicie-se com o irresistível Bolo de Chocolate Premium — uma combinação equilibrada de massa fofa, sabor intenso de cacau e cobertura aveludada. Preparado artesanalmente, é uma sobremesa que traduz o verdadeiro prazer do chocolate em sua melhor forma.",
    variantes: [
      { nome: "Fatia", preco: 10.0 },
      { nome: "Inteiro", preco: 90.0 }
    ]
  },
  {
    id: 11,
    nome: "Mocha Gelado Premium",
    imagem: "assets/mocha-gelado.png", // Nome de arquivo mais adequado para a bebida
    preco: 16.90, // Preço inicial ajustado para refletir o posicionamento 'Premium' (Pequeno)
    categoria: "Bebida fria",
    descricao: "Descubra o nosso Mocha Gelado Exclusivo: uma fusão refrescante de espresso encorpado, calda de chocolate gourmet e leite cremoso, servido com gelo e finalizado com chantilly aveludado e cacau em pó. Uma indulgência irresistível!",
    variantes: [
        // 1. Variações de Tamanho (Para o Mocha Clássico)
        { nome: "Pequeno (300ml)", preco: 16.90 },
        { nome: "Médio (400ml)", preco: 19.90 },
        { nome: "Grande (500ml)", preco: 22.90 },

        // 2. Variações de Sabor (Gourmet) - Mantendo o preço do Médio (400ml) como base
        { nome: "Mocha Caramelo Salgado (400ml)", preco: 21.90 },
        { nome: "Mocha Duplo Amargo (400ml)", preco: 23.90 },
        { nome: "Mocha Avelã Crocante (400ml)", preco: 21.90 },
        { nome: "Mocha Vegano (400ml)", preco: 22.90 } // Feito com leite vegetal premium
    ]
  },
  {
    id: 12,
    nome: "Cuscuz",
    imagem: "assets/cuscuz.jpeg",
    preco: 9.90, // Preço do Cuscuz Simples (Base)
    categoria: "Salgado",
    descricao: "Nosso Cuscuz da Casa da Biza é preparado com carinho, seguindo a receita tradicional que atravessa gerações.Leve, saboroso e com aquele toque caseiro irresistível, ele combina perfeitamente com um café fresquinho da Premium Café.",
    variantes: [
        // Variação Base
        { nome: "Simples (com Manteiga)", preco: 9.90 },

        // Variações Gourmet de Recheio/Acompanhamento
        { nome: "Com Queijo Coalho Grelhado", preco: 15.90 },
        { nome: "Com Carne de Sol Desfiada", preco: 19.90 },
        { nome: "Sertanejo (Carne de Sol + Coalho)", preco: 22.90 },
        { nome: "Vegano (Legumes e Ervas)", preco: 16.90 }
    ]
}
];
