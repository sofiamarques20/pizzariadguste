// Arquivo central de edição: contatos, endereço, horários, sabores, preços, tamanhos e imagens.
// price: null = "Preço a confirmar". Campos com `pendente: true` aparecem identificados no site.

export const PIZZARIA = {
  nome: "D'Guste Pizzaria Artesanal",
  whatsapp: "5516993398550",
  whatsappExibicao: "(16) 99339-8550",
  telefone: "1621907233",
  telefoneExibicao: "(16) 2190-7233",
  instagram: "https://www.instagram.com/dguste.pizzaria.artesanal/",
  endereco: "Rua Pará, 1949 – Centro, São Joaquim da Barra – SP",
  // Horários: deixe vazio até confirmar. Ex.: [{ dias: "Terça a domingo", horas: "18h às 23h" }]
  horarios: [] as { dias: string; horas: string }[],
  // Taxa de entrega em reais; null = confirmada pela pizzaria no WhatsApp.
  taxaEntrega: null as number | null,
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PIZZARIA.endereco)}`;
export const whatsappUrl = (texto?: string) =>
  `https://wa.me/${PIZZARIA.whatsapp}${texto ? `?text=${encodeURIComponent(texto)}` : ""}`;

export type CategoriaId = "tradicionais" | "especiais" | "vegetarianas" | "doces";

export const CATEGORIAS: { id: CategoriaId; nome: string }[] = [
  { id: "tradicionais", nome: "Pizzas tradicionais" },
  { id: "especiais", nome: "Pizzas especiais" },
  { id: "vegetarianas", nome: "Pizzas vegetarianas" },
  { id: "doces", nome: "Pizzas doces" },
];

export type Tamanho = { nome: string; preco: number | null };

export type Pizza = {
  id: string;
  nome: string;
  categoria: CategoriaId;
  descricao: string;
  descricaoPendente: boolean;
  imagem: string;
  imagemIlustrativa: boolean;
  tamanhos: Tamanho[];
  tamanhosPendentes: boolean;
};

const img = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=75`;
const IMG = {
  a: img("photo-1513104890138-7c749659a591"),
  b: img("photo-1579751626657-72bc17010498"),
  c: img("photo-1571407970349-bc81e7e96d47"),
  d: img("photo-1565299624946-b28f40a0ae38"),
  e: img("photo-1574071318508-1cdbab80d002"),
  f: img("photo-1593560708920-61dd98c46a4e"),
  g: img("photo-1604382354936-07c5d9983bd3"),
  h: img("photo-1528137871618-79d2761e3fd5"),
};

// Tamanho provisório até a pizzaria informar os tamanhos e preços reais.
const TAMANHO_A_CONFIRMAR: Tamanho[] = [{ nome: "Tamanho a confirmar", preco: null }];
const DESCRICAO_A_CONFIRMAR = "Ingredientes a confirmar com a pizzaria.";

const pizza = (id: string, nome: string, categoria: CategoriaId, imagem: string): Pizza => ({
  id,
  nome,
  categoria,
  descricao: DESCRICAO_A_CONFIRMAR,
  descricaoPendente: true,
  imagem,
  imagemIlustrativa: true,
  tamanhos: TAMANHO_A_CONFIRMAR,
  tamanhosPendentes: true,
});

// A categoria de cada sabor é provisória; ajuste conforme o cardápio oficial.
// Nenhum sabor está em "vegetarianas" até os ingredientes serem confirmados.
export const PIZZAS: Pizza[] = [
  pizza("calabresa", "Calabresa", "tradicionais", IMG.a),
  pizza("frango-catupiry", "Frango com Catupiry", "tradicionais", IMG.d),
  pizza("lombinho", "Lombinho", "tradicionais", IMG.b),
  pizza("americana", "Americana", "tradicionais", IMG.g),
  pizza("brasileira", "Brasileira", "tradicionais", IMG.e),
  pizza("lombo-tropical", "Lombo Tropical", "especiais", IMG.f),
  pizza("6-queijos", "6 Queijos", "especiais", IMG.c),
  pizza("dinamite", "Dinamite", "especiais", IMG.h),
  pizza("alameda", "Alameda", "especiais", IMG.a),
  pizza("banoffe", "Banoffe", "doces", IMG.c),
  pizza("banana-gratinada", "Banana Gratinada", "doces", IMG.e),
  pizza("choconana", "Choconana", "doces", IMG.d),
];

export const GALERIA = [IMG.b, IMG.a, IMG.c, IMG.g, IMG.f, IMG.e];
