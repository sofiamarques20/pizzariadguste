import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, Menu, Phone, ShoppingBag, X } from "lucide-react";
import { CATEGORIAS, GALERIA, PIZZARIA, PIZZAS, mapsUrl, whatsappUrl, type CategoriaId, type Pizza } from "@/config/pizzaria";
import { brl } from "@/lib/order";
import { useCart } from "@/components/site/cart";
import { CartSheet } from "@/components/site/CartSheet";
import { WhatsAppIcon } from "@/components/site/icons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D'Guste Pizzaria Artesanal | Cardápio e pedidos" },
      { name: "description", content: "Conheça o cardápio da D'Guste Pizzaria Artesanal em São Joaquim da Barra – SP e faça seu pedido pelo WhatsApp." },
      { property: "og:title", content: "D'Guste Pizzaria Artesanal" },
      { property: "og:description", content: "Monte seu pedido no site e envie direto pelo WhatsApp. Entrega e retirada." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["#inicio", "Início"], ["#sobre", "Sobre"], ["#cardapio", "Cardápio"], ["#galeria", "Galeria"], ["#contato", "Contato"],
] as const;

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Cardapio />
        <Galeria />
        <Contato />
      </main>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {PIZZARIA.nome} · {PIZZARIA.endereco}
      </footer>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp"
        className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-whatsapp text-primary-foreground shadow-gold transition hover:scale-105">
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <CartSheet />
    </div>
  );
}

function Logo() {
  return (
    <a href="#inicio" className="leading-none">
      <span className="font-display text-3xl font-bold text-gold">D'Guste</span>
      <span className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Pizzaria Artesanal</span>
    </a>
  );
}

function CartButton() {
  const { items, setOpen } = useCart();
  const n = items.reduce((s, i) => s + i.qtd, 0);
  return (
    <button onClick={() => setOpen(true)} aria-label="Abrir carrinho" className="relative rounded-full border border-border p-2.5 hover:border-primary">
      <ShoppingBag className="h-5 w-5" />
      {n > 0 && <span data-testid="cart-count" className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-semibold text-primary-foreground">{n}</span>}
    </button>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden gap-8 text-sm md:flex">
          {NAV.map(([h, l]) => <a key={h} href={h} className="text-muted-foreground transition hover:text-accent">{l}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <CartButton />
          <button className="rounded-full border border-border p-2.5 md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border px-5 py-3 md:hidden">
          {NAV.map(([h, l]) => <a key={h} href={h} onClick={() => setOpen(false)} className="block py-2 text-muted-foreground">{l}</a>)}
        </nav>
      )}
    </header>
  );
}

function Hero() {
  const { setOpen } = useCart();
  return (
    <section id="inicio" className="relative overflow-hidden">
      <img src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80" alt="Pizza artesanal (imagem ilustrativa)"
        fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30" />
      <div className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-center px-5 py-24">
        <p className="animate-rise text-xs uppercase tracking-[0.35em] text-primary">D'Guste · Pizzaria Artesanal</p>
        <h1 className="animate-rise mt-5 max-w-2xl text-5xl font-semibold leading-[1.05] sm:text-7xl">
          Uma experiência deliciosa em <em className="text-gold">cada fatia.</em>
        </h1>
        <p className="animate-rise mt-6 max-w-lg text-lg text-muted-foreground">
          Pizzas preparadas de forma artesanal. Escolha seus sabores, monte seu pedido e envie direto pelo WhatsApp.
        </p>
        <div className="animate-rise mt-9 flex flex-wrap gap-3">
          <a href="#cardapio" className="rounded-full bg-gold px-7 py-3.5 font-semibold text-primary-foreground shadow-gold transition hover:brightness-110">Conheça nosso cardápio</a>
          <button onClick={() => setOpen(true)} className="rounded-full border border-primary px-7 py-3.5 font-semibold text-accent transition hover:bg-primary/10">Faça seu pedido</button>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">Entrega e retirada no balcão</p>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      <p className="text-xs uppercase tracking-[0.35em] text-primary">{kicker}</p>
      <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">{title}</h2>
      {children && <p className="mt-4 text-muted-foreground">{children}</p>}
    </div>
  );
}

function Sobre() {
  const pontos = [
    ["Produção artesanal", "Cada pizza é preparada com cuidado, do preparo ao forno."],
    ["Ingredientes de qualidade", "Seleção de ingredientes para garantir sabor em cada fatia."],
    ["Variedade de sabores", "Opções salgadas e doces para todos os gostos."],
    ["Uma boa experiência", "Feita para transformar momentos em boas lembranças."],
  ];
  return (
    <section id="sobre" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="Sobre a D'Guste" title="Feita para transformar momentos em boas lembranças.">
        A D'Guste é uma pizzaria artesanal em São Joaquim da Barra. Texto institucional provisório, a ser ajustado com as informações da pizzaria.
      </SectionTitle>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {pontos.map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary/50">
            <h3 className="text-2xl font-semibold text-accent">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Cardapio() {
  const [filtro, setFiltro] = useState<CategoriaId | "todas">("todas");
  const cats = filtro === "todas" ? CATEGORIAS : CATEGORIAS.filter((c) => c.id === filtro);
  return (
    <section id="cardapio" className="bg-card/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Escolha seu sabor" title="Nosso cardápio">
          Preços, tamanhos e ingredientes estão sendo atualizados e serão confirmados pela pizzaria no WhatsApp.
        </SectionTitle>
        <div role="group" aria-label="Filtrar categorias" className="mb-12 flex flex-wrap justify-center gap-2">
          {[{ id: "todas" as const, nome: "Todas" }, ...CATEGORIAS].map((c) => (
            <button key={c.id} aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}
              className={`rounded-full border px-5 py-2 text-sm transition ${filtro === c.id ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:border-primary hover:text-foreground"}`}>
              {c.nome}
            </button>
          ))}
        </div>
        {cats.map((cat) => {
          const lista = PIZZAS.filter((p) => p.categoria === cat.id);
          return (
            <div key={cat.id} className="mb-14">
              <h3 className="mb-6 text-3xl font-semibold text-accent">{cat.nome}</h3>
              {lista.length === 0 ? (
                <p className="rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                  Sabores desta categoria serão adicionados após a confirmação dos ingredientes.
                </p>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {lista.map((p) => <PizzaCard key={p.id} p={p} />)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PizzaCard({ p }: { p: Pizza }) {
  const { add } = useCart();
  const [idx, setIdx] = useState(0);
  const tam = p.tamanhos[idx] ?? p.tamanhos[0];
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/50 hover:shadow-gold">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img src={p.imagem} alt={`Pizza ${p.nome}`} loading="lazy" width={700} height={525} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        {p.imagemIlustrativa && <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[10px] uppercase tracking-wider text-muted-foreground">Imagem ilustrativa</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h4 className="font-display text-2xl font-semibold">{p.nome}</h4>
        <p className={`mt-1 text-sm ${p.descricaoPendente ? "italic text-muted-foreground" : "text-muted-foreground"}`}>{p.descricao}</p>
        {p.tamanhos.length > 1 ? (
          <label className="mt-4 text-xs text-muted-foreground">Tamanho
            <select value={idx} onChange={(e) => setIdx(Number(e.target.value))} className="mt-1 block w-full rounded-lg border border-input bg-secondary px-3 py-2 text-sm text-foreground">
              {p.tamanhos.map((t, i) => <option key={t.nome} value={i}>{t.nome}</option>)}
            </select>
          </label>
        ) : (
          <p className="mt-4 text-xs text-muted-foreground">{tam?.nome}{p.tamanhosPendentes && " · pendente de confirmação"}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-5">
          <span className="text-lg text-accent">{tam?.preco == null ? "Preço a confirmar" : brl(tam.preco)}</span>
          <button onClick={() => tam && add({ pizzaId: p.id, nome: p.nome, tamanho: tam.nome, preco: tam.preco })}
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            aria-label={`Adicionar ${p.nome} ao carrinho`}>
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}

function Galeria() {
  return (
    <section id="galeria" className="mx-auto max-w-6xl px-5 py-24">
      <SectionTitle kicker="De dar água na boca" title="Um pouco do nosso universo">
        Imagens ilustrativas. Serão substituídas pelas fotografias oficiais da D'Guste.
      </SectionTitle>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {GALERIA.map((src, i) => (
          <div key={src} className={`overflow-hidden rounded-2xl ${i === 0 ? "md:row-span-2" : ""}`}>
            <img src={src} alt="Pizza (imagem ilustrativa)" loading="lazy" className="h-full min-h-44 w-full object-cover transition duration-700 hover:scale-105" />
          </div>
        ))}
      </div>
    </section>
  );
}

function Contato() {
  const cards = [
    { icon: MapPin, t: "Localização", d: PIZZARIA.endereco, href: mapsUrl, cta: "Abrir no Google Maps" },
    { icon: WhatsAppIcon, t: "WhatsApp", d: PIZZARIA.whatsappExibicao, href: whatsappUrl(), cta: "Conversar no WhatsApp" },
    { icon: Phone, t: "Telefone", d: PIZZARIA.telefoneExibicao, href: `tel:+55${PIZZARIA.telefone}`, cta: "Ligar agora" },
    { icon: Instagram, t: "Instagram", d: "@dguste.pizzaria.artesanal", href: PIZZARIA.instagram, cta: "Acompanhar no Instagram" },
  ];
  return (
    <section id="contato" className="bg-card/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle kicker="Estamos à disposição" title="Fale com a D'Guste">Entrega e retirada no balcão.</SectionTitle>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, t, d, href, cta }) => (
            <a key={t} href={href} target={href.startsWith("tel:") ? undefined : "_blank"} rel="noopener noreferrer"
              className="flex flex-col rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
              <Icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-2xl font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
              <span className="mt-auto pt-4 text-sm text-accent">{cta} →</span>
            </a>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-6">
          <Clock className="h-6 w-6 shrink-0 text-primary" />
          {PIZZARIA.horarios.length ? (
            <ul className="text-sm">{PIZZARIA.horarios.map((h) => <li key={h.dias}>{h.dias}: {h.horas}</li>)}</ul>
          ) : (
            <p className="text-sm text-muted-foreground">Horários de funcionamento a confirmar. Consulte pelo WhatsApp.</p>
          )}
        </div>
      </div>
    </section>
  );
}
