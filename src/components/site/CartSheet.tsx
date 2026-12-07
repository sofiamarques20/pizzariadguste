import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { PIZZARIA, whatsappUrl } from "@/config/pizzaria";
import { brl, buildMessage, missingFields, totals, type Checkout } from "@/lib/order";
import { useCart } from "./cart";
import { WhatsAppIcon } from "./icons";

const field =
  "w-full rounded-lg border border-input bg-secondary px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-ring";

export function CartSheet() {
  const { items, open, setOpen, setQtd, remove } = useCart();
  const [step, setStep] = useState<"carrinho" | "dados">("carrinho");
  const [erro, setErro] = useState("");
  const [c, setC] = useState<Checkout>({ nome: "", tipo: "entrega", rua: "", numero: "", bairro: "", complemento: "", referencia: "", observacoes: "" });
  const { subtotal, pendentes } = totals(items);
  const up = (k: keyof Checkout) => (e: { target: { value: string } }) => setC({ ...c, [k]: e.target.value });

  const finalizar = () => {
    const falta = missingFields(c);
    if (falta.length) {
      setErro(`Preencha: ${falta.join(", ")}.`);
      return;
    }
    setErro("");
    window.open(whatsappUrl(buildMessage(items, c)), "_blank", "noopener");
  };

  return (
    <Sheet open={open} onOpenChange={(v) => { setOpen(v); if (!v) setStep("carrinho"); }}>
      <SheetContent className="flex w-full flex-col gap-0 border-border bg-card p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border p-5 text-left">
          <SheetTitle className="font-display text-2xl text-foreground">
            {step === "carrinho" ? "Seu pedido" : "Finalizar pedido"}
          </SheetTitle>
          <SheetDescription>
            {step === "carrinho" ? "Revise os itens antes de continuar." : "O pedido é confirmado pela pizzaria no WhatsApp."}
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="py-16 text-center text-muted-foreground">Seu carrinho está vazio.</p>
          ) : step === "carrinho" ? (
            <ul className="space-y-3">
              {items.map((i) => (
                <li key={i.key} className="rounded-xl border border-border bg-secondary p-4">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{i.nome}</p>
                      <p className="text-xs text-muted-foreground">{i.tamanho}</p>
                    </div>
                    <p className="text-sm text-accent">{i.preco === null ? "Preço a confirmar" : brl(i.preco * i.qtd)}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-full border border-border">
                      <button aria-label={`Diminuir ${i.nome}`} onClick={() => setQtd(i.key, i.qtd - 1)} className="p-2 hover:text-primary"><Minus className="h-4 w-4" /></button>
                      <span className="w-6 text-center text-sm" data-testid="qtd">{i.qtd}</span>
                      <button aria-label={`Aumentar ${i.nome}`} onClick={() => setQtd(i.key, i.qtd + 1)} className="p-2 hover:text-primary"><Plus className="h-4 w-4" /></button>
                    </div>
                    <button aria-label={`Remover ${i.nome}`} onClick={() => remove(i.key)} className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive">
                      <Trash2 className="h-4 w-4" /> Remover
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-4">
              <label className="block text-sm">Seu nome<input className={`${field} mt-1`} value={c.nome} onChange={up("nome")} /></label>
              <fieldset>
                <legend className="mb-2 text-sm">Atendimento</legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["entrega", "retirada"] as const).map((t) => (
                    <button key={t} type="button" aria-pressed={c.tipo === t} onClick={() => setC({ ...c, tipo: t })}
                      className={`rounded-lg border px-3 py-2.5 text-sm transition ${c.tipo === t ? "border-primary bg-primary text-primary-foreground" : "border-input hover:border-primary"}`}>
                      {t === "entrega" ? "Receber em casa" : "Retirar no balcão"}
                    </button>
                  ))}
                </div>
              </fieldset>
              {c.tipo === "entrega" ? (
                <div className="grid grid-cols-3 gap-3">
                  <label className="col-span-2 block text-sm">Endereço (rua)<input className={`${field} mt-1`} value={c.rua} onChange={up("rua")} /></label>
                  <label className="block text-sm">Número<input className={`${field} mt-1`} value={c.numero} onChange={up("numero")} /></label>
                  <label className="col-span-3 block text-sm">Bairro<input className={`${field} mt-1`} value={c.bairro} onChange={up("bairro")} /></label>
                  <label className="col-span-3 block text-sm">Complemento (opcional)<input className={`${field} mt-1`} value={c.complemento} onChange={up("complemento")} /></label>
                  <label className="col-span-3 block text-sm">Referência (opcional)<input className={`${field} mt-1`} value={c.referencia} onChange={up("referencia")} /></label>
                </div>
              ) : (
                <p className="rounded-lg bg-secondary p-3 text-sm text-muted-foreground">Retirada em: {PIZZARIA.endereco}</p>
              )}
              <label className="block text-sm">Observações<textarea rows={3} className={`${field} mt-1`} placeholder="Ex.: sem cebola" value={c.observacoes} onChange={up("observacoes")} /></label>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-border p-5">
            <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span data-testid="subtotal">{brl(subtotal)}</span></div>
            {pendentes > 0 && <p className="text-xs text-muted-foreground">{pendentes} item(ns) com preço a confirmar pela pizzaria.</p>}
            {step === "dados" && c.tipo === "entrega" && (
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Taxa de entrega</span><span>{PIZZARIA.taxaEntrega === null ? "Confirmada pela pizzaria" : brl(PIZZARIA.taxaEntrega)}</span></div>
            )}
            <div className="flex justify-between font-display text-xl"><span>Total</span><span className="text-accent">{brl(subtotal + (step === "dados" && c.tipo === "entrega" ? PIZZARIA.taxaEntrega ?? 0 : 0))}</span></div>
            {erro && <p role="alert" className="text-sm text-destructive">{erro}</p>}
            {step === "carrinho" ? (
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => setOpen(false)} className="rounded-full border border-input py-3 text-sm hover:border-primary">Continuar comprando</button>
                <button onClick={() => setStep("dados")} className="rounded-full bg-gold py-3 text-sm font-semibold text-primary-foreground">Continuar</button>
              </div>
            ) : (
              <div className="grid grid-cols-[auto_1fr] gap-2">
                <button onClick={() => setStep("carrinho")} className="rounded-full border border-input px-5 py-3 text-sm hover:border-primary">Voltar</button>
                <button onClick={finalizar} className="flex items-center justify-center gap-2 rounded-full bg-whatsapp py-3 text-sm font-semibold text-primary-foreground">
                  <WhatsAppIcon /> Finalizar pedido
                </button>
              </div>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
