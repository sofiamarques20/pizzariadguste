import { PIZZARIA } from "@/config/pizzaria";

export type CartItem = { key: string; pizzaId: string; nome: string; tamanho: string; preco: number | null; qtd: number };

export type Checkout = {
  nome: string;
  tipo: "entrega" | "retirada";
  rua: string;
  numero: string;
  bairro: string;
  complemento: string;
  referencia: string;
  observacoes: string;
};

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function totals(items: CartItem[]) {
  let subtotal = 0;
  let pendentes = 0;
  let quantidade = 0;
  for (const i of items) {
    quantidade += i.qtd;
    if (i.preco === null) pendentes += i.qtd;
    else subtotal += i.preco * i.qtd;
  }
  return { subtotal, pendentes, quantidade };
}

export function missingFields(c: Checkout): string[] {
  const m: string[] = [];
  if (!c.nome.trim()) m.push("nome");
  if (c.tipo === "entrega") {
    if (!c.rua.trim()) m.push("endereço");
    if (!c.numero.trim()) m.push("número");
    if (!c.bairro.trim()) m.push("bairro");
  }
  return m;
}

export function buildMessage(items: CartItem[], c: Checkout, taxa: number | null = PIZZARIA.taxaEntrega): string {
  const { subtotal, pendentes } = totals(items);
  const lines = ["Olá! Gostaria de fazer um pedido na D'Guste.", "", `Nome: ${c.nome.trim()}`, "", "Pedido:"];
  for (const i of items) {
    const preco = i.preco === null ? "preço a confirmar" : brl(i.preco * i.qtd);
    lines.push(`${i.qtd}x Pizza ${i.nome} – ${i.tamanho} (${preco})`);
  }
  lines.push("", `Tipo: ${c.tipo === "entrega" ? "Entrega" : "Retirada no balcão"}`);
  if (c.tipo === "entrega") {
    let end = `${c.rua.trim()}, ${c.numero.trim()} – ${c.bairro.trim()}`;
    if (c.complemento.trim()) end += ` (${c.complemento.trim()})`;
    lines.push(`Endereço: ${end}`);
    if (c.referencia.trim()) lines.push(`Referência: ${c.referencia.trim()}`);
  }
  if (c.observacoes.trim()) lines.push("", `Observações: ${c.observacoes.trim()}`);
  lines.push("", `Subtotal dos produtos: ${brl(subtotal)}`);
  if (pendentes > 0) lines.push(`(${pendentes} item(ns) com preço a confirmar)`);
  if (c.tipo === "entrega") {
    if (taxa === null) {
      lines.push("Taxa de entrega: a confirmar", `Total dos produtos: ${brl(subtotal)}`);
    } else {
      lines.push(`Taxa de entrega: ${brl(taxa)}`, `Total: ${brl(subtotal + taxa)}`);
    }
  } else {
    lines.push(`Total: ${brl(subtotal)}`);
  }
  return lines.join("\n");
}
