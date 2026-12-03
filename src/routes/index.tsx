import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

const IMG = "https://casaarvora.pt/images";
const LINKS = {
  site: "https://casaarvora.pt/",
  gallery: "https://casaarvora.pt/galeria",
  sobreiro: "https://casaarvora.pt/quarto-ferias-sobreiro",
  medronheiro: "https://casaarvora.pt/quarto-ferias-medronheiro",
  booking:
    "https://booking-directly.com/widgets/3Od8zm8O36QgrvqwctVYyARGJrqXxzkuXUjdRnHatDhwbYhhuGZuF8yvI4aNO/properties",
  phone: "tel:+351914839636",
  whatsapp: "https://wa.me/351914839636",
  instagram: "https://www.instagram.com/casaarvora/",
  facebook: "https://www.facebook.com/casaarvora/",
  map: "https://maps.google.com/?q=40.17295555093196,-8.180658254943864",
};

const TITLE = "Casa Arvora — Alojamento rural em Ribeira do Conde, Lousã";
const DESC =
  "Uma casa tranquila entre a Serra da Lousã e o Rio Ceira. Dois quartos, jardim e tempo para abrandar.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:image", content: `${IMG}/Carousel02.jpg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `${IMG}/Carousel02.jpg` },
    ],
  }),
  component: Index,
});

const NAV = [
  { href: "#casa", label: "A casa" },
  { href: "#alojamento", label: "Alojamento" },
  { href: "#descoberta", label: "À descoberta" },
  { href: "#contactos", label: "Contactos" },
];

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Pill({
  href,
  children,
  tone = "dark",
  external = true,
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
  external?: boolean;
}) {
  const t =
    tone === "light"
      ? "border-cream/70 text-cream hover:bg-cream hover:text-forest"
      : "border-forest/50 text-forest hover:bg-forest hover:text-cream";
  return (
    <a
      href={href}
      {...(external ? ext : {})}
      className={`group inline-flex items-center gap-4 rounded-full border px-6 py-3.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss ${t}`}
    >
      {children}
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </a>
  );
}

function Kicker({ children, light }: { children: ReactNode; light?: boolean }) {
  return (
    <p className={`mb-6 text-[11px] uppercase tracking-[0.24em] ${light ? "text-stone" : "text-moss"}`}>
      {children}
    </p>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 80);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <div className="bg-forest px-4 py-2.5 text-center text-[10px] uppercase tracking-[0.2em] text-cream/85">
        Ribeira do Conde · Lousã · Portugal
      </div>
      <header
        className={`fixed inset-x-0 z-40 transition-all duration-500 ${
          scrolled || open ? `${scrolled ? "top-0" : "top-[34px]"} bg-forest/95 backdrop-blur-md` : "top-[34px] bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between px-6 text-cream md:px-[6%] ${
            scrolled ? "py-4" : "border-b border-cream/20 py-6"
          }`}
        >
          <a href="#topo" className="leading-none">
            <span className="block font-serif text-[28px] tracking-wide">Casa Arvora</span>
            <span className="mt-1 block text-[9px] uppercase tracking-[0.3em] text-cream/75">
              Turismo rural · Lousã
            </span>
          </a>
          <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="text-[11px] uppercase tracking-[0.16em] text-cream/90 transition-opacity hover:opacity-60"
              >
                {n.label}
              </a>
            ))}
            <Pill href={LINKS.booking} tone="light">
              Reservar
            </Pill>
          </nav>
          <button
            type="button"
            className="p-2 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="block h-px w-7 bg-cream transition-transform" style={{ transform: open ? "translateY(4px) rotate(45deg)" : "none" }} />
            <span className="mt-2 block h-px w-7 bg-cream transition-transform" style={{ transform: open ? "translateY(-5px) rotate(-45deg)" : "none" }} />
          </button>
        </div>
        {open && (
          <nav
            id="menu-movel"
            aria-label="Menu móvel"
            className="flex flex-col gap-1 bg-forest px-6 pb-10 pt-4 lg:hidden"
          >
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-cream/15 py-4 font-serif text-3xl text-cream"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-8">
              <Pill href={LINKS.booking} tone="light">
                Reservar estadia
              </Pill>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}

function Room({
  name,
  tagline,
  img,
  alt,
  capacity,
  features,
  note,
  href,
  reverse,
}: {
  name: string;
  tagline: string;
  img: string;
  alt: string;
  capacity: string;
  features: string[];
  note?: string;
  href: string;
  reverse?: boolean;
}) {
  return (
    <article className="reveal grid items-center gap-10 md:grid-cols-12 md:gap-16">
      <div className={`md:col-span-7 ${reverse ? "md:order-2" : ""}`}>
        <div className="overflow-hidden rounded-sm">
          <img
            src={img}
            alt={alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-[1.6s] hover:scale-105"
          />
        </div>
      </div>
      <div className={`md:col-span-5 ${reverse ? "md:order-1" : ""}`}>
        <p className="text-[11px] uppercase tracking-[0.24em] text-moss">{capacity}</p>
        <h3 className="mt-4 font-serif text-5xl font-normal leading-none md:text-6xl">{name}</h3>
        <p className="mt-5 max-w-md font-serif text-xl italic text-muted-foreground">{tagline}</p>
        <ul className="mt-8 grid grid-cols-1 gap-x-6 border-t border-border sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="border-b border-border py-3 text-sm">
              {f}
            </li>
          ))}
        </ul>
        {note && <p className="mt-5 text-sm text-muted-foreground">{note}</p>}
        <div className="mt-9">
          <Pill href={href}>Ver o quarto</Pill>
        </div>
      </div>
    </article>
  );
}

const PLACES = [
  {
    img: `${IMG}/Carousel04.jpg`,
    alt: "Paisagem verde junto à Casa Arvora",
    name: "Rio Ceira",
    text: "Corre perto da casa, entre margens verdes e recantos para um mergulho no verão.",
    cls: "md:col-span-7 md:row-span-2",
    ratio: "aspect-[4/5] md:aspect-auto md:h-full",
  },
  {
    img: `${IMG}/gallery/cabril.jpg`,
    alt: "Cabril do Ceira, desfiladeiro rochoso com o rio ao fundo",
    name: "Cabril do Ceira",
    text: "Um desfiladeiro escavado pelo rio, a pouca distância de carro.",
    cls: "md:col-span-5",
    ratio: "aspect-[4/3]",
  },
  {
    img: `${IMG}/gallery/aldeias-xisto-aldeias-xisto-talasnal.jpg`,
    alt: "Casas de xisto da aldeia do Talasnal na Serra da Lousã",
    name: "Talasnal e Aldeias do Xisto",
    text: "Casas de pedra escura na encosta da Serra da Lousã, ligadas por trilhos.",
    cls: "md:col-span-5",
    ratio: "aspect-[4/3]",
  },
];

function Index() {
  useReveal();
  return (
    <div id="topo" className="bg-background text-foreground">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-cream focus:px-4 focus:py-2"
      >
        Saltar para o conteúdo
      </a>
      <Header />

      <main id="conteudo">
        {/* Hero */}
        <section className="relative flex min-h-[640px] items-end overflow-hidden bg-forest text-cream h-[calc(100svh-34px)] max-h-[920px]">
          <img
            src={`${IMG}/Carousel02.jpg`}
            alt="Casa Arvora rodeada de verde em Ribeira do Conde"
            fetchPriority="high"
            className="animate-hero absolute inset-0 h-full w-full object-cover object-[center_55%]"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-r from-forest/75 via-forest/25 to-transparent" />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-forest/70 via-transparent to-transparent" />
          <div className="relative z-10 w-full px-6 pb-16 md:px-[10%] md:pb-24">
            <Kicker light>Entre a Serra e o Rio Ceira</Kicker>
            <h1 className="animate-rise max-w-4xl font-serif text-[clamp(3rem,8vw,7.2rem)] font-normal leading-[0.95] tracking-[-0.02em]">
              Deixe o tempo seguir o seu ritmo.
            </h1>
            <p className="mt-7 max-w-md text-[15px] leading-relaxed text-cream/85">
              Um refúgio sossegado em Ribeira do Conde, na Lousã. Manhãs lentas no jardim, a serra
              no horizonte e o rio a poucos passos.
            </p>
            <div className="mt-9">
              <Pill href={LINKS.booking} tone="light">
                Reservar estadia
              </Pill>
            </div>
          </div>
          <p className="absolute bottom-24 right-[6%] hidden text-[10px] uppercase tracking-[0.25em] text-cream/70 [writing-mode:vertical-rl] md:block">
            40.17° N · 8.18° O
          </p>
        </section>

        {/* Intro */}
        <section id="casa" className="scroll-mt-24 px-6 py-28 md:grid md:grid-cols-12 md:gap-12 md:px-[10%] md:py-40">
          <div className="reveal md:col-span-5">
            <Kicker>A casa</Kicker>
            <h2 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.02]">
              Um lugar para abrandar.
            </h2>
          </div>
          <div className="reveal mt-10 space-y-6 text-[17px] leading-[1.85] text-muted-foreground md:col-span-6 md:col-start-7 md:mt-2">
            <p>
              A Casa Arvora fica numa pequena aldeia junto à Lousã, onde o dia se mede pela luz e
              não pelo relógio. Dois quartos independentes, cada um com saída para o jardim.
            </p>
            <p>
              Aqui não há pressa. Há o cheiro da terra depois da chuva, o som da água ao fundo do
              vale e a serra sempre presente, a mudar de cor ao longo do dia.
            </p>
            <a href={LINKS.site} {...ext} className="inline-block border-b border-forest/40 pb-1 text-sm text-forest transition-colors hover:border-forest">
              Site oficial da Casa Arvora
            </a>
          </div>
        </section>

        {/* Story */}
        <section aria-label="Momentos na Casa Arvora" className="px-6 pb-28 md:px-[6%] md:pb-40">
          <div className="grid gap-6 md:grid-cols-12 md:gap-8">
            <figure className="reveal md:col-span-7">
              <img src={`${IMG}/Carousel01.jpg`} alt="Cascata entre rochas e fetos, na região da Lousã" loading="lazy" className="aspect-[5/4] w-full rounded-sm object-cover" />
            </figure>
            <div className="flex flex-col justify-between gap-8 md:col-span-4 md:col-start-9">
              <figure className="reveal md:mt-24">
                <img src={`${IMG}/Carousel03.jpg`} alt="Aldeia de xisto com ribeiro e socalcos de pedra" loading="lazy" className="aspect-[3/4] w-full rounded-sm object-cover" />
              </figure>
              <blockquote className="reveal font-serif text-2xl italic leading-snug text-forest md:text-3xl">
                Pequenos rituais: um café lá fora, um livro à sombra, o fim de tarde sem planos.
              </blockquote>
            </div>
          </div>
          <div className="mt-10 text-center">
            <a href={LINKS.gallery} {...ext} className="text-[11px] uppercase tracking-[0.2em] text-moss underline-offset-8 hover:underline">
              Ver galeria completa →
            </a>
          </div>
        </section>

        {/* Rooms */}
        <section id="alojamento" className="scroll-mt-24 bg-cream px-6 py-28 md:px-[8%] md:py-40">
          <div className="reveal mb-20 max-w-2xl md:mb-28">
            <Kicker>Alojamento</Kicker>
            <h2 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.02]">
              Dois quartos, dois ritmos.
            </h2>
            <p className="mt-6 text-[17px] leading-relaxed text-muted-foreground">
              Ambos com casa de banho privativa, aquecimento pelo chão e mesa no jardim.
            </p>
          </div>
          <div className="space-y-28 md:space-y-40">
            <Room
              name="Sobreiro"
              tagline="Para dois, com kitchenette e tudo o que é preciso para ficar mais uns dias."
              img={`${IMG}/roomOak.jpg`}
              alt="Quarto Sobreiro com cama king size"
              capacity="Quarto · 2 pessoas"
              features={[
                "Cama king size",
                "Casa de banho com duche",
                "Kitchenette",
                "Utensílios básicos",
                "Wi-Fi e TV",
                "Aquecimento pelo chão",
                "Mesa no jardim",
              ]}
              note="Pode haver uma cama de solteiro extra, mediante suplemento."
              href={LINKS.sobreiro}
            />
            <Room
              name="Medronheiro"
              tagline="Espaçoso e flexível, pensado para famílias ou pequenos grupos."
              img={`${IMG}/roomArbutus.jpg`}
              alt="Quarto Medronheiro"
              capacity="Quarto · até 5 pessoas"
              features={[
                "Cama king size ou duas de solteiro",
                "Casa de banho com duche",
                "Chaleira e minibar",
                "Wi-Fi e TV",
                "Aquecimento pelo chão",
                "Mesa no jardim",
              ]}
              href={LINKS.medronheiro}
              reverse
            />
          </div>
        </section>

        {/* Statement */}
        <section className="bg-forest px-6 py-28 text-center text-cream md:py-36">
          <p aria-hidden className="font-serif text-6xl leading-none text-moss">“</p>
          <p className="reveal mx-auto mt-2 max-w-3xl font-serif text-[clamp(1.8rem,3.6vw,3rem)] font-normal italic leading-tight">
            Acreditamos que descansar é também lembrar-se do lugar onde se está.
          </p>
          <p className="mt-8 text-[11px] uppercase tracking-[0.24em] text-stone">Casa Arvora</p>
        </section>

        {/* Discovery */}
        <section id="descoberta" className="scroll-mt-24 px-6 py-28 md:px-[6%] md:py-40">
          <div className="reveal mb-16 grid gap-6 md:grid-cols-12">
            <div className="md:col-span-6">
              <Kicker>À descoberta</Kicker>
              <h2 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.02]">
                Rio, serra e aldeias de pedra.
              </h2>
            </div>
            <p className="self-end text-[17px] leading-relaxed text-muted-foreground md:col-span-5 md:col-start-8">
              A casa é um bom ponto de partida para conhecer a Serra da Lousã, as Aldeias do Xisto
              e os caminhos do Rio Ceira.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-12 md:grid-rows-2">
            {PLACES.map((p) => (
              <figure key={p.name} className={`reveal group ${p.cls} flex flex-col`}>
                <div className="relative flex-1 overflow-hidden rounded-sm">
                  <img src={p.img} alt={p.alt} loading="lazy" className={`${p.ratio} w-full object-cover transition-transform duration-[1.6s] group-hover:scale-105`} />
                </div>
                <figcaption className="mt-4 grid gap-1 sm:grid-cols-[minmax(0,12rem)_1fr] sm:gap-6">
                  <span className="font-serif text-2xl">{p.name}</span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{p.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contactos" className="scroll-mt-24 border-t border-border bg-cream px-6 py-28 md:px-[10%] md:py-36">
          <div className="grid gap-16 md:grid-cols-12">
            <div className="reveal md:col-span-6">
              <Kicker>Contactos</Kicker>
              <h2 className="font-serif text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.02]">
                Venha passar uns dias.
              </h2>
              <p className="mt-6 max-w-md text-[17px] leading-relaxed text-muted-foreground">
                Reserve diretamente ou fale connosco para tirar dúvidas sobre datas e quartos.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Pill href={LINKS.booking}>Reservar estadia</Pill>
                <Pill href={LINKS.whatsapp}>WhatsApp</Pill>
              </div>
            </div>
            <dl className="reveal divide-y divide-border border-y border-border md:col-span-5 md:col-start-8">
              {[
                { t: "Telefone", v: "+351 914 839 636", h: LINKS.phone, e: false },
                { t: "WhatsApp", v: "Enviar mensagem", h: LINKS.whatsapp, e: true },
                { t: "Morada", v: "Rua da Ribeira do Conde, 3200-341 Lousã", h: LINKS.map, e: true },
                { t: "Redes", v: "Instagram", h: LINKS.instagram, e: true },
                { t: "", v: "Facebook", h: LINKS.facebook, e: true },
              ].map((r) => (
                <div key={r.v} className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 py-5">
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-moss">{r.t}</dt>
                  <dd>
                    <a href={r.h} {...(r.e ? ext : {})} className="hover:text-moss">
                      {r.v}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-forest px-6 py-12 text-cream/75 md:px-[6%]">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-serif text-2xl text-cream">Casa Arvora</p>
          <p className="text-xs">Ribeira do Conde · Lousã · Portugal</p>
          <div className="flex gap-6 text-xs uppercase tracking-[0.18em]">
            <a href={LINKS.instagram} {...ext} className="hover:text-cream">Instagram</a>
            <a href={LINKS.facebook} {...ext} className="hover:text-cream">Facebook</a>
            <a href={LINKS.site} {...ext} className="hover:text-cream">casaarvora.pt</a>
          </div>
        </div>
      </footer>
    </div>
  );
}