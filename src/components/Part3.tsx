import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { ScrollTitle, SectionHead, wrap } from "./Chrome";
import { Reveal, useInView } from "../hooks";

const funcs = [
  [
    "Centralizar",
    "Catálogo, reproducción y seguimiento dentro del mismo recorrido. El historial evita depender de notas, hojas de cálculo o servicios separados.",
  ],
  [
    "Recordar",
    "Series, capítulos y favoritos conservan su estado entre sesiones. Cada título puede marcarse como viendo, completado, pendiente o favorito, y la biblioteca conserva la serie, el episodio y el estado de visualización.",
  ],
  [
    "Encontrar",
    "Filtros específicos reducen el tiempo entre buscar y reproducir: género, año, estudio y estado de ánimo pueden cruzarse en una misma consulta sobre taxonomías de anime, no categorías genéricas.",
  ],
  [
    "Personalizar",
    "Tema, densidad y navegación se ajustan sin alterar la estructura del catálogo.",
  ],
  [
    "Conectar",
    "Una red de amigos con presencia, chat y enlaces de invitación convierte el consumo aislado en compañía compartida alrededor del mismo catálogo.",
  ],
];

type ShotZoomInfo = {
  src: string;
  alt: string;
  natW: number;
  natH: number;
  phase: "in" | "out";
};

const SHOT_ZOOM_MARGIN = 120;

function ShotZoomOverlay({
  zoom,
  onClose,
}: {
  zoom: ShotZoomInfo;
  onClose: () => void;
}) {
  const maxW = window.innerWidth - 72;
  const maxH = window.innerHeight - 170;
  const scale = Math.min(maxW / zoom.natW, maxH / zoom.natH);
  const dispW = zoom.natW * scale;
  const dispH = zoom.natH * scale;
  const imgLeft = (window.innerWidth - dispW) / 2;
  const imgTop = (window.innerHeight - dispH) / 2 - 12;

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest(".shot-zoom__close")) return;
    if (
      e.clientX < imgLeft - SHOT_ZOOM_MARGIN ||
      e.clientX > imgLeft + dispW + SHOT_ZOOM_MARGIN ||
      e.clientY < imgTop - SHOT_ZOOM_MARGIN ||
      e.clientY > imgTop + dispH + SHOT_ZOOM_MARGIN
    ) {
      onClose();
    }
  };

  return createPortal(
    <div
      className={`shot-zoom${zoom.phase === "out" ? " shot-zoom--out" : ""}`}
      onClick={onClose}
      onMouseMove={handleMove}
    >
      <div className="shot-zoom__bg" style={{ backgroundImage: `url(${zoom.src})` }} />

      <div
        className="shot-zoom__frame"
        style={{ left: imgLeft, top: imgTop, width: dispW, height: dispH }}
      >
        <img src={zoom.src} alt={zoom.alt} draggable={false} />
      </div>
      <button
        type="button"
        className="shot-zoom__close"
        onClick={onClose}
        aria-label="Cerrar vista ampliada"
      >
        ×
      </button>
    </div>,
    document.body,
  );
}

function ProductJourneyVisual() {
  const [ref, seen] = useInView<HTMLDivElement>(0.25);
  const [zoom, setZoom] = useState<ShotZoomInfo | null>(null);
  const zoomTimer = useRef<number | null>(null);

  const clearZoomTimer = () => {
    if (zoomTimer.current != null) {
      window.clearTimeout(zoomTimer.current);
      zoomTimer.current = null;
    }
  };

  const openZoom = (src: string, alt: string, natW: number, natH: number) => {
    clearZoomTimer();
    setZoom({ src, alt, natW, natH, phase: "in" });
  };

  const closeZoom = () => {
    clearZoomTimer();
    setZoom((z) => (z && z.phase === "in" ? { ...z, phase: "out" } : z));
    zoomTimer.current = window.setTimeout(() => {
      zoomTimer.current = null;
      setZoom(null);
    }, 260);
  };

  const zoomOpen = zoom !== null;
  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [zoomOpen]);

  return (
    <div ref={ref} data-product-in={seen} className="product-journey">
      <figure
        className="product-shot product-shot--detail cursor-pointer"
        onClick={() =>
          openZoom(
            "/assets/anizen-series-detail.webp",
            "Ficha de una serie en AniZen con géneros, estado y progreso de episodios",
            1802,
            836,
          )
        }
      >
        <figcaption>
          <span></span>
          <span>Ficha de ejemplo SNK</span>
        </figcaption>
        <div className="product-shot__viewport">
          <img
            src="/assets/anizen-series-detail.png"
            alt="Ficha de una serie en AniZen con géneros, estado y progreso de episodios"
            width="1802"
            height="836"
            loading="lazy"
            decoding="async"
          />
          <span className="product-shot__scan" aria-hidden="true" />
        </div>
      </figure>

      {zoom && <ShotZoomOverlay key={zoom.src} zoom={zoom} onClose={closeZoom} />}
    </div>
  );
}

export function Solucion() {
  return (
    <section
      id="solucion"
      className="section-immersive relative overflow-hidden border-t border-line bg-ink-2"
    >
      <div className={wrap}>
        <div className="grid items-center gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <ScrollTitle className="text-[clamp(2.4rem,6vw,5.4rem)] font-semibold">
              Descubrir, organizar y continuar{" "}
              <span className="text-accent-hi">sin cambiar de contexto.</span>
            </ScrollTitle>
            <p className="mt-8 max-w-[52ch] text-lg text-mute">
              AniZen reúne reproducción, biblioteca, seguimiento de capítulos y filtros
              especializados.
            </p>
          </div>
          <div className="md:col-span-5">
            <ProductJourneyVisual />
          </div>
        </div>
      </div>
    </section>
  );
}

const FUNC_TONES = ["#9e41d3", "#f2a93b", "#3ec6d8", "#e86a92", "#d5a9f0"];

const MAP_ENDS = [110, 350, 590, 830, 1070];
const MAP_SWAY = [0.55, 0.95, 0.8, 1.15, 0.7];
const MAP_START_SPREAD = 0.1;

const MAP_VIEW_TOP = -100;
const MAP_ORIGIN_Y = -150;
const MAP_END_Y = 180;

function mapPath(x: number, k: number) {
  const dx = x - 600;
  const sway = MAP_SWAY[k] ?? 1;
  const sx = 600 + dx * MAP_START_SPREAD;
  return `M ${sx} ${MAP_ORIGIN_Y} C ${sx + dx * 0.18 * sway} ${MAP_ORIGIN_Y + 14} ${x - dx * 0.3 * sway} ${MAP_END_Y - 24} ${x} ${MAP_END_Y}`;
}

export function Funcionalidades() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <section className={`${wrap} section-compact`}>
      <SectionHead
        title="Menos fricción. Más control."
        lead="Cinco decisiones convierten los hallazgos de la investigación en comportamiento de producto."
        centered
        titleClassName="scroll-title--full"
      />
      <div ref={ref} data-func-map={seen} className="func-map">
        <div className="relative mx-auto -mt-10 hidden h-30 md:-mt-18 md:block" aria-hidden="true">
          <svg
            viewBox={`0 ${MAP_VIEW_TOP} 1200 ${MAP_END_Y - MAP_VIEW_TOP}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              {FUNC_TONES.map((color, i) => (
                <linearGradient
                  key={color}
                  id={`func-grad-${i}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop offset="0" stopColor={color} stopOpacity="0" />
                  <stop offset=".45" stopColor={color} stopOpacity=".28" />
                  <stop offset="1" stopColor={color} stopOpacity=".5" />
                </linearGradient>
              ))}
            </defs>
            <g fill="none" strokeWidth="2.6" strokeLinecap="round">
              {MAP_ENDS.map((x, i) => (
                <path
                  key={x}
                  pathLength={1}
                  className={`func-line func-line--${i}`}
                  stroke={`url(#func-grad-${i})`}
                  style={{ ["--line-delay" as string]: `${150 + i * 140}ms` }}
                  d={mapPath(x, i)}
                />
              ))}
            </g>
          </svg>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 md:gap-5">
          {funcs.map(([t, d], i) => (
            <Reveal key={t} delay={i * 90} className="h-full">
              <div
                data-card={i}
                className="func-card relative flex h-full flex-col border border-line bg-paper/[0.035] p-6 md:p-7"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-semibold md:text-2xl">{t}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const social: [string, string][] = [
  [
    "Vínculos",
    "Cada usuario tiene un código de amigo. La búsqueda funciona por nombre o por código, y las solicitudes recibidas y enviadas se pueden aceptar, rechazar o eliminar sin salir del recorrido.",
  ],
  [
    "Presencia",
    "La lista muestra quién está en línea, qué anime está viendo cada amigo, el último mensaje, los mensajes no leídos y la confirmación de lectura.",
  ],
  [
    "Chat con contexto",
    "La conversación admite texto, recomendaciones de anime y capítulos concretos: proponer un título o un episodio no exige copiar enlaces ni salir del chat.",
  ],
  [
    "Historial inteligente",
    "Los últimos mensajes se conservan en el dispositivo. Al volver a un chat reciente, AniZen usa el último mensaje guardado como referencia y solo recibe los nuevos; si el caché caducó o alguien vació la conversación, una sincronización completa restaura el historial.",
  ],
  [
    "Notificaciones",
    "Contador de solicitudes y mensajes no leídos en el icono de Amigos, alerta dentro de la página cuando llega un mensaje y push del navegador cuando están autorizadas. Los tokens se actualizan de forma controlada para evitar escrituras innecesarias.",
  ],
  [
    "Acceso sin fricción",
    "Inicio de sesión con Google One Tap: si Google reconoce una sesión elegible, el acceso es automático; en otros casos se muestra el flujo habitual sin obligar a abrir el popup.",
  ],
  [
    "Enlaces que invitan",
    "Compartir desde Amigos genera un enlace específico que conserva el contexto: el anime o el capítulo viaja junto a una invitación personal, y quien lo abre puede agregar a quien invitó directamente.",
  ],
];

export function Comunidad() {
  return (
    <section id="comunidad" className="section-standard border-t border-line bg-ink-2">
      <div className={wrap}>
        <SectionHead
          title={
            <>
              Ver anime es mejor{" "}
              <span className="text-accent-hi">en compañía.</span>
            </>
          }
          lead="AniZen recupera la capa social que el consumo aislado fue eliminando: vínculos, presencia y conversación alrededor del mismo catálogo."
        />
        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <p className="font-display max-w-[32ch] text-[clamp(1.6rem,3.2vw,2.8rem)] font-medium leading-[1.18] tracking-[-0.02em]">
                Ninguna plataforma combina el catálogo completo con una red de amigos
                que sabe qué estás viendo.
              </p>
              <div className="mt-8 border border-line bg-paper/[0.03] p-5">
                <span className="mono text-accent-hi">enlace con contexto</span>
                <code className="mt-3 block break-all text-sm leading-relaxed text-paper/85">
                  ani.zenlite.workers.dev/?ver=vinland-saga&amp;episode=12&amp;invita=8f3k2
                </code>
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <ul>
              {social.map(([t, d], i) => (
                <Reveal
                  as="li"
                  key={t}
                  delay={i * 60}
                  className="grid gap-2 border-t border-line py-6 last:border-b sm:grid-cols-[10rem_1fr] sm:items-baseline"
                >
                  <span className="mono text-accent-hi">{t}</span>
                  <p className="text-sm leading-relaxed text-mute md:text-base">{d}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function UX() {
  return (
    <section className="section-standard border-t border-line bg-ink-2">
      <div className={wrap}>
        <SectionHead
          title="Recordar dónde ibas, no debería ser trabajo."
        />
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-display max-w-[32ch] text-[clamp(1.6rem,3.2vw,2.8rem)] font-medium leading-[1.18] tracking-[-0.02em]">
                La portada prioriza episodios a continuar viendo, recientes y próximos. El
                objetivo no es mostrar más contenido, sino hacer visible el siguiente paso.
              </p>
            </Reveal>
          </div>
          <Reveal
            as="figure"
            variant="mask"
            delay={120}
            className="continuity-shot md:col-span-5 md:self-center"
          >
            <div>
              <img
                src="/assets/anizen-episode-selector.webp"
                alt="Selector de episodios de AniZen con capítulos vistos, episodio seleccionado y capítulos pendientes"
                width="790"
                height="316"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
          <Reveal
            as="figure"
            variant="mask"
            delay={200}
            className="continuity-shot md:col-span-12"
          >
            <div>
              <img
                src="/assets/anizen-continue-watching.webp"
                alt="Sección Continuar viendo de AniZen con cuatro series, episodios activos y barras de progreso"
                width="1004"
                height="648"
                loading="lazy"
                decoding="async"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const IA_TONES = ["#d5a9f0", "#f2a93b", "#3ec6d8", "#e86a92"];

const ia = [
  [
    "Búsqueda contextual",
    "Interpreta descripciones incompletas o ambiguas y las traduce automáticamente en resultados precisos del catálogo, sugiriendo alternativas corregidas."
  ],
  [
    "Historial conectado",
    "Analiza tu lista de favoritos y actividad guardada para construir sugerencias altamente personalizadas basadas en tus gustos reales."
  ],
  [
    "Lenguaje natural",
    "Permite explorar el catálogo describiendo el tono, ritmo o concepto de una serie sin depender de etiquetas o taxonomías exactas."
  ],
  [
    "Afinidad narrativa",
    "Conecta diferentes animes evaluando similitudes en su estructura argumental, géneros y desarrollo de personajes para descubrir nuevas opciones."
  ]
];

export function IA() {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <section className={`${wrap} section-compact`}>
      <div className="mb-16 max-w-4xl">
        <ScrollTitle className="text-[clamp(2.4rem,6vw,5.2rem)] font-semibold">
          IA que orienta. <span className="text-accent-text">No que estorba.</span>
        </ScrollTitle>
        <p className="mt-6 text-mute">
          Funciones para disminuir el esfuerzo de búsqueda y facilitar la toma de decisiones. Su uso es limitado a fines de demostración.
        </p>
      </div>
      <div
        ref={ref}
        data-ia-in={seen}
        className="ia-blocks mx-auto grid max-w-2xl gap-4 md:gap-5"
      >
        {ia.map(([t, d], i) => (
          <div
            key={t}
            className="ia-block h-full"
            style={
              {
                "--ia-x": `${i % 2 === 0 ? "-" : ""}${(i + 1) * 90}px`,
                "--ia-delay": `${i * 110}ms`,
                "--ia-glow": IA_TONES[i],
              } as CSSProperties
            }
          >
            <div
              className="ia-card relative flex h-full flex-col border border-line bg-paper/[0.035] p-6 md:p-7"
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
              }}
            >
              <h3 className="text-xl font-semibold md:text-2xl">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const techLinkClass = "text-accent-hi transition-colors hover:underline";

const tech: [string, ReactNode, string][] = [
  [
    "Lenguajes web",
    "Estructura semántica, estilos adaptativos y lógica en el navegador. Renderizado optimizado y carga diferida (Lazy Loading) para maximizar el rendimiento.",
    "/assets/9da02.svg",
  ],
  [
    "API",
    <>
      Conecta el catálogo, búsqueda y perfiles con servicios externos e internos como{" "}
      <a
        href="https://myanimelist.net/apiconfig/references/api/v2"
        target="_blank"
        rel="noopener noreferrer"
        className={techLinkClass}
      >
        MyAnimeList API v2
      </a>
      ,{" "}
      <a
        href="https://kudasai.app/"
        target="_blank"
        rel="noopener noreferrer"
        className={techLinkClass}
      >
        Kudasai
      </a>
      ,{" "}
      <a
        href="https://www.themoviedb.org/"
        target="_blank"
        rel="noopener noreferrer"
        className={techLinkClass}
      >
        TMDB
      </a>{" "}
      y modelos de IA.
    </>,
    "/assets/88ea7.svg",
  ],
  [
    "Servidores",
    "Gestionan autenticación, permisos y reglas de negocio mediante instancias distribuidas en Node.js y entornos serverless.",
    "/assets/158a1.svg",
  ],
  [
    "Base de datos",
    "Almacena en Firebase Firestore la información de usuarios, progreso de reproducción por episodio, listas, amistades, mensajes y metadatos del catálogo.",
    "/assets/3444c.svg",
  ],
  [
    "Nube & PWA",
    "Despliegue distribuido y almacenamiento en caché. Experiencia instalable como PWA, con notificaciones push del navegador y accesible desde cualquier dispositivo.",
    "/assets/65ffa.svg",
  ],
];

const TECH_TONES = ["#9e41d3", "#f2a93b", "#3ec6d8", "#e86a92", "#d5a9f0"];

const placements = [
  "md:col-span-6 md:row-start-1 -rotate-2 md:rotate-[-2deg] md:-translate-y-3",
  "md:col-span-5 md:col-start-8 md:row-start-1 md:translate-y-24 rotate-1 md:rotate-[2deg]",
  "md:col-span-5 md:col-start-1 md:row-start-2 md:-translate-y-8 -rotate-1 md:rotate-[2deg]",
  "md:col-span-4 md:col-start-7 md:row-start-2 md:translate-y-12 rotate-2 md:rotate-[-2deg] md:scale-[1.03]",
  "md:col-span-6 md:col-start-4 md:row-start-3 md:-translate-y-14 -rotate-2 md:rotate-[1.5deg] md:scale-[0.97]",
];

function TechIcon({ src, index }: { src: string; index: number }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.3);
  return (
    <div
      ref={ref}
      data-tech-in={seen}
      className="tech-icon"
      style={{ ["--icon-delay" as string]: `${index * 70}ms` }}
      aria-hidden="true"
    >
      <img src={src} alt="" loading="lazy" decoding="async" />
      <span className="tech-icon__echo">
        <img src={src} alt="" loading="lazy" decoding="async" />
      </span>
      <span className="tech-icon__tick" />
    </div>
  );
}

export function Bases() {
  return (
    <section className="section-standard border-y border-line bg-ink-2">
      <div className={wrap}>
        <SectionHead
          title="Cinco capas, una sola experiencia."
          lead="La interfaz es solo la superficie. AniZen también necesita contratos de datos, lógica de servidor, persistencia y una infraestructura operable."
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:gap-x-6 md:gap-y-28">
          {tech.map(([title, description, icon], i) => (
            <Reveal
              key={title}
              delay={i * 70}
              className={`tech-row group relative p-6 md:p-7 ${placements[i] ?? ""}`}
              style={{ ["--tech-glow" as string]: TECH_TONES[i] }}
            >
              <TechIcon src={icon} index={i} />
              <h3
                className="mt-6 text-2xl font-semibold md:text-3xl"
                style={{ fontFamily: "'Golos:Semi Bold', 'Golos Text', sans-serif" }}
              >
                {title}
              </h3>
              <p
                className="mt-2 max-w-[34ch] text-sm text-mute md:text-base"
                style={{ fontFamily: "'Golos:Regular', 'Golos Text', sans-serif" }}
              >
                {description}
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-20 border-t border-line pt-8">
          <p className="max-w-[58ch] text-mute">
            Los cursos de <span className="font-semibold text-paper">SoyDalton</span> y{" "}
            <span className="font-semibold text-paper">Midudev</span> sirven como punto de partida
            para profundizar estas cinco capas y aplicarlas al desarrollo de AniZen.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const concl = [
  ["Dispersión", "centralización", "Catálogo y reproducción dentro de AniZen, en un mismo lugar.", "text-accent-hi"],
  [
    "Seguimiento",
    "biblioteca",
    "Series, favoritos y control de capítulos en una biblioteca personal.",
    "text-amber",
  ],
  [
    "Búsqueda",
    "descubrimiento",
    "Filtros específicos y recomendaciones como alcance del proyecto.",
    "text-cyan",
  ],
  [
    "Aislamiento",
    "vínculos",
    "Amigos con presencia, chat y enlaces de invitación: la capa social que el consumo legal abandonó.",
    "text-rose",
  ],
];

export function Conclusiones() {
  return (
    <section className={`${wrap} section-compact`}>
      <SectionHead
        title="Conclusiones del estudio."
        lead="Los referentes definieron el estándar, la muestra reveló las necesidades y AniZen convierte ambos aprendizajes en decisiones verificables."
      />
      <div className="border-t border-line">
        {concl.map(([a, b, d, tone], i) => (
          <Reveal key={a} delay={i * 80}>
            <div className="grid items-center gap-4 border-b border-line py-10 md:grid-cols-12">
              <h3 className="text-[clamp(2rem,4.6vw,4.2rem)] font-semibold md:col-span-8">
                <span className="text-dim">{a}</span>
                <span className="mx-4 inline-block text-accent-text">→</span>
                <span className={tone}>{b}</span>
              </h3>
              <p className="max-w-[34ch] text-mute md:col-span-4">{d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const recursos = [
  {
    title: "Tailwind CSS",
    category: "Recursos de desarrollo",
    description:
      "Curso completo para estudiar composición, utilidades y sistemas visuales adaptables.",
    crop: { x: 71, y: 254, w: 252, h: 190, frame: 91 },
  },
  {
    title: "Fundamentos web",
    category: "Recursos de desarrollo",
    description:
      "Bases del desarrollo web full stack y del recorrido completo entre interfaz y servidor.",
    crop: { x: 400, y: 258, w: 246, h: 202, frame: 84 },
  },
  {
    title: "JavaScript / React",
    category: "Recursos de desarrollo",
    description:
      "JavaScript moderno, componentes y fundamentos de React aplicados a interfaces reales.",
    crop: { x: 74, y: 485, w: 249, h: 197, frame: 87 },
  },
  {
    title: "HTML y CSS",
    category: "Recursos de desarrollo",
    description:
      "Estructura semántica, estilos y principios esenciales para construir la capa visual.",
    crop: { x: 1239, y: 415, w: 263, h: 210, frame: 86 },
  },
  {
    title: "JavaScript",
    category: "Recursos de desarrollo",
    description:
      "Fundamentos del lenguaje para interacción, estado y comportamiento en el navegador.",
    crop: { x: 1239, y: 682, w: 242, h: 201, frame: 83 },
  },
  {
    title: "Firebase",
    category: "Recursos de desarrollo",
    description:
      "Servicios administrados para autenticación, datos y despliegues de primeras versiones.",
    crop: { x: 670, y: 700, w: 284, h: 165, frame: 100 },
  },
  {
    title: "Node.js (midudev)",
    category: "Backend y análisis de interfaces",
    description:
      "Introducción práctica al entorno de servidor y a la construcción de servicios con JavaScript.",
    crop: { x: 71, y: 701, w: 598, h: 169, frame: 100 },
  },
  {
    title: "Portfolios / comunidad",
    category: "Backend y análisis de interfaces",
    description: "Análisis crítico de portfolios y productos creados por perfiles de programación.",
    crop: { x: 413, y: 485, w: 735, h: 190, frame: 100 },
  },
  {
    title: "Páginas web de seguidores",
    category: "Backend y análisis de interfaces",
    description:
      "Lectura comparativa de jerarquía, navegación y decisiones visuales en sitios de comunidad.",
    crop: { x: 963, y: 705, w: 205, h: 165, frame: 85 },
  },
];

function ResourceVisual({
  resource,
  priority = false,
  decorative = false,
}: {
  resource: (typeof recursos)[number];
  priority?: boolean;
  decorative?: boolean;
}) {
  const { crop } = resource;
  const positionX = (crop.x / (1589 - crop.w)) * 100;
  const positionY = (crop.y / (905 - crop.h)) * 100;

  return (
    <div
      className={`relative aspect-[16/11] overflow-hidden`}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : `Miniatura de ${resource.title}`}
      aria-hidden={decorative || undefined}
    >
      <div
        className="absolute left-1/2 top-1/2 bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        style={{
          width: `${crop.frame}%`,
          aspectRatio: crop.w / crop.h,
          transform: "translate(-50%, -50%)",
          backgroundImage: "url('/assets/study-resources.webp')",
          backgroundSize: `${(1589 / crop.w) * 100}% auto`,
          backgroundPosition: `${positionX}% ${positionY}%`,
        }}
      />
    </div>
  );
}

export function Fuentes() {
  const [active, setActive] = useState(0);
  const selected = recursos[active];
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    const firstSet = el.querySelector<HTMLElement>(".resource-marquee__set");
    if (!firstSet) return;
    const buttons = Array.from(firstSet.querySelectorAll("button"));
    const step =
      buttons.length > 1
        ? buttons[1].offsetLeft - buttons[0].offsetLeft
        : firstSet.offsetWidth;
    let setWidth = firstSet.offsetWidth;
    let acc = 0;

    const goTo = (target: number) => {
      const wrapped = ((target % setWidth) + setWidth) % setWidth;
      el.scrollTo({ left: wrapped, behavior: "smooth" });
    };

    const onScroll = () => {
      if (setWidth > 0 && el.scrollLeft >= setWidth) el.scrollLeft -= setWidth;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      acc += delta;
      const threshold = step * 0.6;
      if (Math.abs(acc) >= threshold && step > 0) {
        const dir = acc > 0 ? 1 : -1;
        const nearest = Math.round(el.scrollLeft / step) * step;
        goTo(nearest + dir * step);
        acc = 0;
      }
    };
    const onResize = () => {
      setWidth = firstSet.offsetWidth;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="fuentes" className="section-standard-top border-t border-line bg-ink-2 pb-14">
      <div className={wrap}>
        <div className="mb-16 grid gap-6 md:grid-cols-12">
          <div className="md:col-span-12">
            <div className="flex items-start justify-between gap-6">
              <ScrollTitle className="text-[clamp(2.2rem,5.4vw,4.6rem)] font-semibold">
                Fuentes y recursos de estudio
              </ScrollTitle>
              <span className="font-display text-3xl font-semibold text-amber md:text-5xl">
                2025
              </span>
            </div>
            <p className="mt-6 max-w-[56ch] text-lg text-mute">
              Recursos para estudiar desarrollo web y analizar interfaces. Selección de estudio —
              2025.
            </p>
          </div>
        </div>
        <Reveal>
          <div className="grid overflow-hidden border border-line bg-ink md:grid-cols-12">
            <a
              href={`https://www.google.com/search?q=${encodeURIComponent(selected.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-3 md:col-span-8 md:p-5"
              aria-label={`Buscar ${selected.title} en Google`}
            >
              <ResourceVisual resource={selected} priority />
            </a>
            <div className="flex min-h-[18rem] flex-col justify-between border-t border-line p-7 md:col-span-4 md:border-l md:border-t-0 md:p-9">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="mono text-accent-hi"
                    style={{ fontFamily: "'Golos:Medium', 'Golos Text', sans-serif" }}
                  >
                    {selected.category}
                  </span>
                </div>
                <h3
                  className="mt-8 text-3xl font-semibold md:text-4xl"
                  style={{ fontFamily: "'Golos:Semi Bold', 'Golos Text', sans-serif" }}
                >
                  {selected.title}
                </h3>
                <p
                  className="mt-4 max-w-[34ch] text-mute"
                  style={{ fontFamily: "'Golos:Regular', 'Golos Text', sans-serif" }}
                >
                  {selected.description}
                </p>
              </div>
            </div>
          </div>

          <div
            ref={marqueeRef}
            className="resource-marquee mt-6 py-6"
            aria-label="Carrusel de recursos de estudio"
            role="group"
          >
            <div className="resource-marquee__track">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="resource-marquee__set"
                  aria-hidden={copy === 1 || undefined}
                >
                  {recursos.map((resource, i) => (
                    <button
                      key={`${resource.title}-${copy}`}
                      type="button"
                      tabIndex={copy === 1 ? -1 : undefined}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      aria-pressed={active === i}
                      aria-label={`Mostrar ${resource.title}`}
                      title={resource.title}
                      className={`group min-w-0 border text-left transition-colors duration-300 ${
                        active === i
                          ? "border-accent bg-accent/5"
                          : "border-line bg-ink hover:border-paper/30"
                      }`}
                    >
                      <ResourceVisual resource={resource} decorative />
                      <span
                        className={`block truncate border-t border-line px-3 py-3 text-sm transition-colors ${
                          active === i
                            ? "text-paper"
                            : "text-mute group-hover:text-paper"
                        }`}
                        style={{ fontFamily: "'Golos:Medium', 'Golos Text', sans-serif" }}
                      >
                        {resource.title}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
