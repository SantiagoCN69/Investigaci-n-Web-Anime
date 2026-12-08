import { SectionHead, wrap } from "./Chrome";
import { CountUp, Reveal } from "../hooks";

const SOURCE =
  "Fuente: Cobos, T. L., Robledo, N. y Arias, F. (2023). «Anime en Colombia: una exploración desde usos y gratificaciones en la población universitaria de Cartagena de Indias».";

const BAR_TONES = {
  accent: "bg-accent",
  amber: "bg-amber",
  cyan: "bg-cyan",
  paper: "bg-paper/70",
} as const;

function Bar({
  v,
  max = 100,
  delay = 0,
  tone = "accent",
}: {
  v: number;
  max?: number;
  delay?: number;
  tone?: keyof typeof BAR_TONES;
}) {
  return (
    <div className="h-[6px] w-full bg-line">
      <div
        className={`draw-x h-full ${BAR_TONES[tone]}`}
        style={{ width: `${(v / max) * 100}%`, ["--d" as string]: `${delay}ms` }}
      />
    </div>
  );
}

const motivos: [string, number][] = [
  [
    "Por tramas complejas, diversas y diferentes a las caricaturas occidentales tradicionales",
    58.8,
  ],
  ["Atraído por el estilo y la estética del dibujo", 48.0],
  ["Por considerar el contenido más entretenido", 46.8],
  ["Por la calidad y técnica de animación", 46.2],
  ["Motivado por las escenas de acción y combate", 44.5],
];

export function Demografia() {
  return (
    <section id="usuarios" className="section-standard border-t border-line bg-ink-2">
      <div className={wrap}>
        <SectionHead
          title="Joven, digital y exigente."
          lead="Estudio realizado con población universitaria n=350"
        />
        <div className="grid gap-16 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Reveal>
              <div className="font-display text-[clamp(4.5rem,10vw,8.5rem)] font-semibold leading-[0.85] tracking-[-0.05em] text-accent-hi">
                <CountUp to={93.4} />
              </div>
              <div className="mt-3 flex items-baseline justify-between pb-6 text-mute">
                <span>Estudiantes</span>
                <span className="tabular-nums">
                  <b className="font-semibold text-paper">6,5%</b> docentes
                </span>
              </div>
            </Reveal>
            <Reveal className="mt-10" delay={100}>
              <div className="flex items-baseline gap-4">
                <span className="font-display text-6xl font-semibold tracking-[-0.04em] text-accent-hi">
                  <CountUp to={84.7} />
                </span>
                <span className="text-mute">jóvenes entre 17 y 25 años</span>
              </div>
              <div className="mt-6 space-y-5">
                {[
                  ["Entre 20 y 25 años", 50.5],
                  ["Entre 17 y 19 años", 34.2],
                ].map(([l, v], i) => (
                  <div key={l as string}>
                    <div className="mb-2 flex justify-between text-sm text-mute">
                      <span>{l}</span>
                      <span className="tabular-nums text-paper">
                        {String(v).replace(".", ",")}%
                      </span>
                    </div>
                    <Bar v={v as number} delay={i * 120} tone="cyan" />
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="mt-10" delay={160}>
              <div className="flex h-10 w-full overflow-hidden text-sm font-medium text-ink">
                <div
                  className="draw-x flex items-center bg-accent-hi px-3"
                  style={{ width: "59.4%" }}
                >
                  Hombres 59,4%
                </div>
                <div
                  className="draw-x flex items-center bg-amber px-3 text-ink"
                  style={{ width: "39.7%", ["--d" as string]: "200ms" }}
                >
                  Mujeres 39,7%
                </div>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="text-lg text-dim color-[#1a1a1a]">Motivos:</p>
            <div>
              {motivos.map(([l, v], i) => (
                <Reveal key={l} delay={i * 70} className="py-6">
                  <div className="mb-4 flex items-start justify-between gap-6">
                    <span className="max-w-[34ch] text-paper/90">{l}</span>
                    <span className="font-display text-3xl font-semibold tabular-nums">
                      {v.toFixed(1).replace(".", ",")}%
                    </span>
                  </div>
                  <Bar v={v} delay={i * 90} tone={i === 0 ? "amber" : "accent"} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-16 max-w-[90ch] text-xs leading-relaxed text-dim">
          {SOURCE}
        </p>
      </div>
    </section>
  );
}

const necesidadesClave = [
  ["57,1", "Introspección", "El anime ha motivado reflexión sobre la propia vida."],
  ["50,5", "Hábito", "Forma parte de la rutina cotidiana de esparcimiento."],
  ["43,1", "Aprendizaje", "También se consume para acercarse a otras culturas."],
];

export function Necesidades() {
  return (
    <section className={`${wrap} section-standard`}>
      <SectionHead
        title="Influencia del anime en hábitos y aprendizaje."
        lead="El entretenimiento domina, pero la influencia también alcanza la rutina, la reflexión y el aprendizaje."
      />
      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5 flex flex-col justify-center">
          <div className="font-display text-[clamp(4.5rem,9.5vw,8rem)] font-semibold leading-[0.82] tracking-[-0.06em] text-accent-hi">
            <CountUp to={96.2} />
          </div>
          <h3 className="mt-7 text-2xl font-semibold md:text-3xl">Diversión y entretenimiento</h3>
          <p className="mt-3 max-w-[38ch] text-mute">
            Es el motivo dominante. Además, el 75,1% declara una satisfacción muy alta.
          </p>
        </Reveal>

        <div className="md:col-span-6 md:col-start-7">
          <div className="border-t border-line">
            {necesidadesClave.map(([n, title, description], i) => (
              <Reveal
                key={title}
                delay={i * 70}
                className="grid gap-3 border-b border-line py-6 sm:grid-cols-[7rem_1fr] sm:items-baseline"
              >
                <div className="font-display text-4xl font-semibold tracking-[-0.04em] text-accent-hi">
                  <CountUp to={parseFloat(n.replace(",", "."))} />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-normal">{title}</h3>
                  <p className="mt-1 text-sm text-mute">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-16 max-w-[90ch] text-xs leading-relaxed text-dim">{SOURCE}</p>
    </section>
  );
}

const perfiles: [string, string, string, string, string][] = [
  [
    "El explorador",
    "Busca descubrir nuevos títulos.",
    "Filtros avanzados (género, demografía, estudio, año) y referencias detalladas antes de reproducir.",
    "usersearch",
    "text-cyan",
  ],
  [
    "El seguidor",
    "Consume simulcasts y series en emisión.",
    "Acceso directo e inmediato al último episodio de sus series, sin fricción en la navegación.",
    "play",
    "text-accent-hi",
  ],
  [
    "El organizador",
    "Gestiona su propio ecosistema de visualización.",
    "Herramientas de listas (pendientes, favoritos, completados) y facilidades para replicar su gestión en MyAnimeList.",
    "maleta",
    "text-amber",
  ],
  [
    "El casual",
    "Tolera poco esfuerzo cognitivo.",
    "Recomendaciones directas, decisiones asistidas y una interfaz limpia con opciones limitadas pero precisas.",
    "sofa",
    "text-rose",
  ],
];
const requisitos: [string, string][] = [
  [
    "Rendimiento y seguridad",
    "Acceso web rápido, interfaz limpia y ausencia total de publicidad intrusiva o maliciosa.",
  ],
  [
    "Toma de decisión ágil",
    "Sistemas de recomendación que reduzcan el tiempo de fricción al elegir contenido.",
  ],
];

export function Perfiles() {
  return (
    <section className="section-standard border-t border-line bg-ink-2">
      <div className={wrap}>
        <SectionHead
          title="Cuatro arquetipos de usuario."
          lead="Arquetipos de usuario y casos de uso. Son perfiles de trabajo construidos a partir de los hallazgos de la muestra y del análisis del ecosistema."
        />
        <div className="grid gap-5 md:grid-cols-12 md:gap-6 md:pb-10">
          {perfiles.map(([title, role, needs, icon, tone], i) => (
            <Reveal
              key={title}
              delay={i * 70}
              variant="pop"
              className={`profile-card ${i % 2 === 0 ? "profile-card--left" : "profile-card--right"} relative flex flex-col overflow-hidden border border-line bg-paper/[0.035] px-6 py-7 md:px-9 md:py-9 ${
                i === 0 ? "md:min-h-[15rem]" : "min-h-[15rem]"
              } ${["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"][i] ?? ""}`}
            >
              <img
                src={`/assets/usuarios/${icon}.svg`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-6 -right-2 size-40 select-none opacity-[0.08] md:-bottom-8 md:size-52 md:opacity-[0.1]"
              />
              <h3 className="relative mt-5 text-[clamp(1.6rem,3.2vw,2.6rem)] font-semibold leading-[1.05]">
                {title}
              </h3>
              <p className="relative mt-3 max-w-[38ch] text-mute">{role}</p>
              <div className="relative mt-6">
                <span className={`mono ${tone}`}>Necesita</span>
                <p className="mt-1 max-w-[42ch] text-sm text-paper/80">{needs}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5 flex items-center justify-center">
            <Reveal>
              <h3 className="text-3xl font-semibold md:text-4xl">
                Requisitos transversales del producto
              </h3>
              <p className="mt-5 max-w-[38ch] text-mute">
                Independientemente del perfil, el sistema debe garantizar:
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ul className="md:mt-2">
              {requisitos.map(([t, d], i) => (
                <Reveal
                  as="li"
                  key={t}
                  delay={i * 90}
                  className="flex items-baseline gap-5 border-t border-line py-5 last:border-b"
                >
                  <span className="text-3xl font-bold text-accent-hi">→</span>
                  <div>
                    <h4 className="font-semibold">{t}</h4>
                    <p className="mt-1 text-sm text-mute">{d}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const cols = ["Catálogo", "Búsqueda / organización", "Experiencia de uso"];
const OPP_BRAND = ["#ff9f2d", "#e50914", "#6958ff"];

const opp: [string, [string, string][]][] = [
  [
    "Crunchyroll",
    [
      [
        "Catálogo",
        "El referente absoluto del simulcast y la especialización, pero fuertemente condicionado por las restricciones de licenciamiento y el geobloqueo.",
      ],
      [
        "Búsqueda y organización",
        "El sistema de indexación ha mejorado al consolidar los doblajes, pero comprender el orden cronológico de visualización en franquicias longevas sigue siendo un proceso torpe.",
      ],
      [
        "Experiencia de uso",
        "Tras la eliminación total y reseñas por parte de la plataforma en 2024, el recorrido perdió su componente comunitario y es ahora de consumo estrictamente aislado, sin vínculos ni conversación en torno al catálogo.",
      ],
    ],
  ],
  [
    "Netflix",
    [
      [
        "Catálogo",
        "Oferta masiva y de alta visibilidad, pero sufre de una severa fragmentación de licencias (con frecuencia faltan temporadas intermedias, precuelas o películas canónicas de series largas).",
      ],
      [
        "Búsqueda y organización",
        "Esclavo del algoritmo. La plataforma prioriza la retención mediante recomendaciones agresivas, lo que entorpece la exploración mediante filtros específicos para el consumidor tradicional de anime.",
      ],
      [
        "Experiencia de uso",
        "La interfaz es impecable para retomar visualizaciones, pero resulta inconsistente en sus formatos de estreno, mezclando el simulcast semanal con el restrictivo lanzamiento de temporadas completas en bloque.",
      ],
    ],
  ],
  [
    "Web de anime online",
    [
      [
        "Catálogo",
        "Ofrecen completitud histórica sin restricciones geográficas ni registro. Centralizan líneas temporales completas (series, OVAs, películas, spin-offs) que el mercado legal mantiene fragmentadas en distintos servicios.",
      ],
      [
        "Búsqueda y organización",
        "Las búsquedas directas son eficaces al funcionar como directorios crudos, pero carecen de un motor de recomendación inteligente guiado por el historial del usuario.",
      ],
      [
        "Experiencia de uso",
        "El acceso inmediato sin suscripción. La navegación suele estar minada por la fricción de la publicidad invasiva, ventanas emergentes, riesgos de seguridad y servidores de reproducción inestables.",
      ],
    ],
  ],
];

export function Oportunidades() {
  return (
    <section className={`${wrap} section-compact`}>
      <SectionHead
        title="Tres modelos, tres carencias estructurales."
        lead="La comparación no busca declarar un ganador, sino exponer cómo el modelo de negocio de cada plataforma define sus limitaciones técnicas y de contenido."
      />
      <div className="hidden grid-cols-[1.1fr_1fr_1fr_1fr] gap-6 border-b border-line py-4 md:grid">
        <span />
        {cols.map((c) => (
          <span key={c} className="mono border-l border-line pl-6 text-accent-hi">
            {c}
          </span>
        ))}
      </div>
      {opp.map(([name, cells], i) => (
        <Reveal
          key={name}
          delay={i * 80}
          className="grid gap-4 border-b border-line py-8 md:grid-cols-[1.1fr_1fr_1fr_1fr] md:gap-6"
        >
          <h3 className="flex items-center gap-3 text-3xl font-semibold">
            <span
              className="size-3 shrink-0 rounded-full"
              style={{ background: OPP_BRAND[i] }}
              aria-hidden="true"
            />
            {name}
          </h3>
          {cells.map(([label, c], k) => (
            <div key={label} className="md:border-l md:border-line md:pl-6">
              <div className="mono mb-2 text-accent-hi md:hidden">{cols[k]}</div>
              <p className="text-sm leading-relaxed text-mute">{c}</p>
            </div>
          ))}
        </Reveal>
      ))}
    </section>
  );
}
