import DarkTopNav from "@/components/dark-nav";
import DarkFooter from "@/components/dark-footer";

import type { Metadata } from "next";

// Página de vendas para donos de hospedagem (Airbnb, cabanas, casas de campo).
// Oculta de propósito: fora da navegação, do sitemap e dos buscadores. Só chega
// aqui quem recebe o link na prospecção. Não entra no robots.txt porque listar
// a rota lá seria anunciá-la.
export const metadata: Metadata = {
  title: "Fotografia para hospedagens — henriq.eu",
  description: "Fotos, drone e vídeo vertical para cabanas, casas de campo e anúncios no Airbnb.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Hóspede não reserva um lugar. Reserva esse momento.",
    description: "Fotos, drone e vídeo para cabanas e casas de campo no Airbnb. Trabalhos de Henrique Sesana.",
    images: [{ url: "/images/hospedagens/og.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
};

const WA_NUMBER = "5511988128064";
const WA_MESSAGE =
  "Olá Henrique! Vi seus trabalhos com hospedagens e quero saber como funciona para o meu imóvel.";
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MESSAGE)}`;

const IMG = "/images/hospedagens";

interface Foto {
  src: string;
  alt: string;
  w: number;
  h: number;
}

interface Caso {
  id: string;
  nome: string;
  tipo: string;
  frase: string;
  fotos: Foto[];
  video?: { src: string; poster: string };
}

const CASOS: Caso[] = [
  {
    id: "oka-hauss",
    nome: "Oka Hauss",
    tipo: "Cabana A-frame · serra",
    frase: "A cabana é o cenário. O que vende é a taça no fim da tarde.",
    fotos: [
      { src: `${IMG}/oka-drone.webp`, alt: "Cabana A-frame vista de drone, cercada de mata", w: 1800, h: 1348 },
      { src: `${IMG}/oka-mesa.webp`, alt: "Mesa com vinho e petiscos diante da janela", w: 1200, h: 1800 },
      { src: `${IMG}/oka-ofuro.webp`, alt: "Ofurô de madeira no deck, com araucárias ao fundo", w: 1286, h: 1800 },
      { src: `${IMG}/oka-interior.webp`, alt: "Sala da cabana com teto inclinado de madeira", w: 1200, h: 1800 },
    ],
  },
  {
    id: "araucaria",
    nome: "Casa Araucária",
    tipo: "Casa de campo · fotos, drone e vídeo",
    frase: "Luz de fim de tarde, lareira acesa, a vista entrando pela janela.",
    fotos: [
      { src: `${IMG}/araucaria-poltronas.webp`, alt: "Poltronas laranja e sofá de couro na sala integrada", w: 1800, h: 1200 },
      { src: `${IMG}/araucaria-drone.webp`, alt: "Casa de campo vista de cima, com a serra ao fundo", w: 1200, h: 1800 },
      { src: `${IMG}/araucaria-lareira.webp`, alt: "Sala com lareira acesa e luz quente", w: 1800, h: 1200 },
      { src: `${IMG}/araucaria-cozinha.webp`, alt: "Cozinha com janela grande para as montanhas", w: 1800, h: 1200 },
    ],
    video: { src: "/videos/hospedagens/araucaria.mp4", poster: `${IMG}/araucaria-poster.webp` },
  },
  {
    id: "malaya",
    nome: "Malaya",
    tipo: "Chalé contêiner · fotos e vídeo",
    frase: "A diferença não é o imóvel. É como ele aparece.",
    fotos: [
      { src: `${IMG}/malaya-fachada.webp`, alt: "Chalé contêiner no gramado, com sol baixo entre araucárias", w: 1800, h: 1348 },
      { src: `${IMG}/malaya-deck.webp`, alt: "Deck molhado do chalé contêiner com mata ao fundo", w: 1024, h: 767 },
    ],
    video: { src: "/videos/hospedagens/malaya.mp4", poster: `${IMG}/malaya-poster.webp` },
  },
];

const ENTREGAS = [
  { t: "Fotos para o anúncio", d: "Ensaio completo do imóvel, editado e entregue na ordem em que o hóspede deve ver: capa, áreas comuns, quartos, detalhes, entorno." },
  { t: "Drone", d: "O imóvel no lugar onde ele está. Para cabana e casa de campo, é muitas vezes a foto que decide o clique." },
  { t: "Vídeo vertical", d: "Reels de 20 a 60 segundos para o Instagram da hospedagem e para tráfego pago." },
  { t: "Peças prontas", d: "Capas e criativos com texto para divulgar, no formato de cada rede." },
];

const PASSOS = [
  { n: "01", t: "Conversa", d: "Você me manda o link do anúncio. Eu digo o que está segurando a reserva e o que dá para mudar." },
  { n: "02", t: "Diária de captação", d: "Vou até o imóvel e fotografo na luz certa, do fim da tarde ao começo da noite, com a casa montada como para um hóspede." },
  { n: "03", t: "Entrega", d: "Fotos editadas, vídeo e peças em até 10 dias, prontas para subir no Airbnb, no Booking e nas redes." },
];

function CasoBloco({ c, idx }: { c: Caso; idx: number }) {
  // A primeira foto do caso abre em largura total; o resto vai para o grid.
  const [lead, ...resto] = c.fotos;
  return (
    <section className="hp-caso" aria-labelledby={`caso-${c.id}`}>
      <header className="hp-caso-head">
        <div className="hp-k">Caso {String(idx + 1).padStart(2, "0")} · {c.tipo}</div>
        <h3 id={`caso-${c.id}`} className="hp-h3">{c.nome}</h3>
        <p className="hp-caso-frase">{c.frase}</p>
      </header>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="hp-lead" src={lead.src} alt={lead.alt} width={lead.w} height={lead.h} loading="lazy" decoding="async" />
      <div className={c.video ? "hp-caso-body hp-com-video" : "hp-caso-body"}>
        <div className="hp-fotos">
          {resto.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f.src} src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
          ))}
        </div>
        {c.video && (
          <video
            className="hp-video"
            src={c.video.src}
            poster={c.video.poster}
            controls
            muted
            loop
            playsInline
            preload="none"
            aria-label={`Vídeo vertical de ${c.nome}`}
          />
        )}
      </div>
    </section>
  );
}

export default function HospedagensPage() {
  return (
    <div className="theme-fdl">
      <style>{`
.hp-k{font-family:var(--font-mono);font-size:10px;letter-spacing:.24em;text-transform:uppercase;color:var(--text-3)}
.hp-hero{position:relative;min-height:min(92vh,960px);display:flex;align-items:flex-end;padding:var(--hero-clear) var(--pad-page) var(--sect-y);overflow:hidden}
.hp-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 40%}
.hp-hero img{object-position:70% 40%}
.hp-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.72) 0%,rgba(0,0,0,.35) 45%,rgba(0,0,0,0) 70%),linear-gradient(180deg,rgba(0,0,0,.25) 0%,rgba(0,0,0,0) 35%,rgba(0,0,0,.6) 100%)}
.hp-hero-txt{position:relative;z-index:1;max-width:820px}
.hp-h1{margin:18px 0 0;font-family:var(--font-serif);font-weight:500;font-size:clamp(40px,6.4vw,86px);line-height:1.04;letter-spacing:-.015em;color:#fff}
.hp-h1 em{font-style:italic;font-weight:400;color:var(--accent)}
.hp-lede{margin:22px 0 0;font-family:var(--font-serif);font-style:italic;font-size:19px;line-height:1.6;color:rgba(255,255,255,.82);max-width:44ch}
.hp-cta{display:inline-block;margin-top:30px;padding:16px 34px;background:var(--accent);color:#111;font-family:var(--font-mono);font-size:11px;letter-spacing:.2em;text-transform:uppercase;text-decoration:none;transition:background .2s}
.hp-cta:hover{background:var(--accent-hover)}
.hp-cta:focus-visible{outline:2px solid #fff;outline-offset:3px}

.hp-sec{padding:var(--sect-xl) var(--pad-page);border-top:1px solid var(--border)}
.hp-h2{margin:14px 0 0;font-family:var(--font-serif);font-weight:500;font-size:clamp(30px,4vw,52px);line-height:1.1;letter-spacing:-.01em;color:var(--text-1);max-width:22ch}
.hp-h2 em{font-style:italic;font-weight:400;color:var(--text-2)}
.hp-p{font-family:var(--font-serif);font-size:18px;line-height:1.75;color:var(--text-2);max-width:60ch;margin:22px 0 0}

.hp-caso{padding:var(--sect-xl) 0 0}
.hp-caso-head{max-width:720px;margin-bottom:var(--s-5)}
.hp-h3{margin:10px 0 0;font-family:var(--font-serif);font-weight:500;font-size:clamp(28px,3vw,40px);color:var(--text-1)}
.hp-caso-frase{margin:10px 0 0;font-family:var(--font-serif);font-style:italic;font-size:18px;color:var(--text-2)}
.theme-fdl .hp-caso .hp-lead{display:block;width:calc(100% + 2 * var(--pad-page));max-width:none;margin:0 calc(-1 * var(--pad-page)) var(--s-3);height:auto;max-height:88vh;object-fit:cover}
.hp-caso-body{display:grid;gap:var(--s-3)}
.hp-com-video{grid-template-columns:minmax(0,1fr) minmax(220px,320px);align-items:start}
.hp-fotos{columns:2;column-gap:var(--s-3)}
.hp-fotos img{display:block;width:100%;height:auto;margin:0 0 var(--s-3);break-inside:avoid}
.hp-video{width:100%;aspect-ratio:9/16;background:#000;position:sticky;top:96px}

.hp-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:var(--s-4);margin-top:var(--s-6)}
.hp-item{border-top:1px solid var(--border);padding-top:var(--s-3)}
.hp-item h3{margin:0;font-family:var(--font-serif);font-weight:500;font-size:22px;color:var(--text-1)}
.hp-item p{margin:10px 0 0;font-size:15px;line-height:1.65;color:var(--text-2)}
.hp-passos{grid-template-columns:repeat(3,1fr)}
.hp-n{font-family:var(--font-mono);font-size:12px;color:var(--accent);letter-spacing:.1em}

.hp-fim{text-align:center;display:flex;flex-direction:column;align-items:center}
.hp-fim .hp-h2{max-width:24ch}
.hp-alt{margin-top:18px;font-family:var(--font-mono);font-size:11px;letter-spacing:.12em;color:var(--text-3)}
.hp-alt a{color:var(--text-2)}

@media(max-width:1000px){.hp-grid{grid-template-columns:1fr 1fr}.hp-passos{grid-template-columns:1fr}}
@media(max-width:760px){
  .hp-com-video{grid-template-columns:1fr}
  .hp-video{position:static;max-width:360px;margin:0 auto}
  .hp-grid{grid-template-columns:1fr}
}
@media(max-width:480px){.hp-fotos{columns:1}}
      `}</style>

      <DarkTopNav />

      <main id="conteudo">
        <header className="hp-hero">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${IMG}/oka-fachada.webp`} alt="Cabana A-frame no gramado, com luz de fim de tarde" fetchPriority="high" />
          <div className="hp-hero-txt">
            <div className="hp-k" style={{ color: "rgba(255,255,255,.7)" }}>Fotografia e vídeo para hospedagens</div>
            <h1 className="hp-h1">
              Hóspede não reserva um lugar. <em>Reserva esse momento.</em>
            </h1>
            <p className="hp-lede">
              Fotos, drone e vídeo para cabanas, chalés e casas de campo que querem ser escolhidos na primeira rolagem.
            </p>
            <a className="hp-cta" href={WA_URL} target="_blank" rel="noreferrer">
              Conversar no WhatsApp
            </a>
          </div>
        </header>

        <section className="hp-sec">
          <div className="hp-k">Por que isso importa</div>
          <h2 className="hp-h2">
            No Airbnb, o hóspede decide <em>pela capa.</em>
          </h2>
          <p className="hp-p">
            Ele rola dezenas de anúncios parecidos e para em um. Quem segura o dedo é a primeira foto. Meu trabalho é
            mostrar o que ele vai sentir quando chegar aí.
          </p>
        </section>

        <section className="hp-sec" aria-label="Trabalhos">
          <div className="hp-k">Trabalhos</div>
          <h2 className="hp-h2">
            Três imóveis, <em>três momentos.</em>
          </h2>
          {CASOS.map((c, i) => (
            <CasoBloco key={c.id} c={c} idx={i} />
          ))}
        </section>

        <section className="hp-sec">
          <div className="hp-k">O que entra</div>
          <h2 className="hp-h2">Tudo que o anúncio e as redes precisam.</h2>
          <div className="hp-grid">
            {ENTREGAS.map((e) => (
              <div key={e.t} className="hp-item">
                <h3>{e.t}</h3>
                <p>{e.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="hp-sec">
          <div className="hp-k">Como funciona</div>
          <h2 className="hp-h2">Do link do anúncio às fotos novas no ar.</h2>
          <div className="hp-grid hp-passos">
            {PASSOS.map((p) => (
              <div key={p.n} className="hp-item">
                <div className="hp-n">{p.n}</div>
                <h3>{p.t}</h3>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="hp-sec hp-fim">
          <div className="hp-k">Orçamento sob consulta</div>
          <h2 className="hp-h2">
            Seu imóvel <em>passa isso?</em>
          </h2>
          <p className="hp-p">Me manda o link do anúncio. Eu respondo com o que mudaria e quanto custa.</p>
          <a className="hp-cta" href={WA_URL} target="_blank" rel="noreferrer">
            Conversar no WhatsApp
          </a>
          <p className="hp-alt">
            ou <a href="mailto:contato@euhenriq.com?subject=Fotos%20para%20hospedagem">contato@euhenriq.com</a>
          </p>
        </section>
      </main>

      <DarkFooter coords="25°25′S 49°16′W · Serra" />
    </div>
  );
}
