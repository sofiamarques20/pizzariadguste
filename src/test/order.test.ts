import { describe, expect, it } from "vitest";
import { buildMessage, missingFields, totals, type CartItem, type Checkout } from "@/lib/order";

const items: CartItem[] = [
  { key: "a", pizzaId: "calabresa", nome: "Calabresa", tamanho: "Grande", preco: 50, qtd: 2 },
  { key: "b", pizzaId: "banoffe", nome: "Banoffe", tamanho: "Média", preco: null, qtd: 1 },
];
const base: Checkout = { nome: "João", tipo: "entrega", rua: "Rua Exemplo", numero: "123", bairro: "Centro", complemento: "", referencia: "", observacoes: "Sem cebola" };

describe("pedido", () => {
  it("soma subtotal só dos itens com preço e conta pendentes", () => {
    expect(totals(items)).toEqual({ subtotal: 100, pendentes: 1, quantidade: 3 });
  });
  it("entrega exige endereço; retirada não", () => {
    expect(missingFields({ ...base, rua: "", numero: "", bairro: "" })).toEqual(["endereço", "número", "bairro"]);
    expect(missingFields({ ...base, tipo: "retirada", rua: "" })).toEqual([]);
  });
  it("mensagem traz itens, tipo, endereço e taxa a confirmar", () => {
    const m = buildMessage(items, base, null);
    expect(m).toContain("2x Pizza Calabresa – Grande");
    expect(m).toContain("Endereço: Rua Exemplo, 123 – Centro");
    expect(m).toContain("Taxa de entrega: a confirmar");
  });
  it("retirada não inclui endereço", () => {
    const m = buildMessage(items, { ...base, tipo: "retirada" }, null);
    expect(m).toContain("Tipo: Retirada no balcão");
    expect(m).not.toContain("Endereço:");
  });
});
