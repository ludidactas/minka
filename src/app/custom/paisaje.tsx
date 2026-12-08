import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import styles from "./paisaje.module.css";

/* ------------------------------------------------------------------
 * Paisaje de fondo que se dibuja solo: sol, rayos, nubes y montañas.
 *
 * Cada montaña se define por las alturas de su cresta en puntos
 * equidistantes; las líneas interiores se calculan a partir de ella.
 * ------------------------------------------------------------------ */

const PAPEL = "#F2E8D5";
/** 1 = colores plenos; más bajo se funde con el papel y el contenido resalta */
const INTENSIDAD = 0.6;
const ANCHO = 1600;
const ALTO = 900;
const SOL = { x: 750, y: 325, r: 120 } as const;

type Punto = readonly [x: number, y: number];

interface Montana {
  /** Alturas de la cresta, de izquierda a derecha */
  cresta: number[];
  relleno: string;
  linea: string;
  /** Cuánto ondulan las líneas interiores */
  onda: number;
}

/** De la más lejana a la más cercana: cada una tapa a las anteriores */
const MONTANAS: Montana[] = [
  { cresta: [500, 480, 465, 450, 435, 425, 450, 480, 490], relleno: "#F6CDB4", linea: "#E07A4B", onda: 8 },
  { cresta: [570, 560, 545, 525, 485, 440, 410, 415, 440], relleno: "#CBD3A0", linea: "#7C9440", onda: 18 },
  { cresta: [440, 400, 405, 440, 485, 525, 555, 580, 600], relleno: "#F5B183", linea: "#DB5A22", onda: 14 },
  { cresta: [525, 510, 520, 550, 595, 635, 670, 690, 700], relleno: "#F9DC84", linea: "#DE9A10", onda: 24 },
  { cresta: [720, 700, 675, 640, 600, 560, 525, 505, 500], relleno: "#E8A07F", linea: "#A93A1C", onda: 12 },
  { cresta: [605, 600, 615, 650, 690, 720, 740, 760, 770], relleno: "#BFCB93", linea: "#5F7D35", onda: 16 },
  { cresta: [800, 785, 765, 740, 705, 665, 630, 605, 595], relleno: "#FAD56C", linea: "#E0801A", onda: 28 },
  { cresta: [690, 685, 700, 725, 760, 790, 815, 830, 840], relleno: "#F29A76", linea: "#C93A1E", onda: 14 },
  { cresta: [890, 875, 850, 825, 800, 770, 740, 720, 710], relleno: "#AFC08A", linea: "#4C6E33", onda: 18 },
];

const LINEAS_POR_MONTANA = 9;
const SEPARACION = 17;

const n = (valor: number): number => Math.round(valor * 10) / 10;

/** Curva suave (Catmull-Rom) que pasa por todos los puntos */
function curva(puntos: Punto[]): string {
  let d = `M${n(puntos[0][0])},${n(puntos[0][1])}`;
  for (let i = 0; i < puntos.length - 1; i++) {
    const p0 = puntos[i - 1] ?? puntos[i];
    const p1 = puntos[i];
    const p2 = puntos[i + 1];
    const p3 = puntos[i + 2] ?? p2;
    d += `C${n(p1[0] + (p2[0] - p0[0]) / 6)},${n(p1[1] + (p2[1] - p0[1]) / 6)}`;
    d += ` ${n(p2[0] - (p3[0] - p1[0]) / 6)},${n(p2[1] - (p3[1] - p1[1]) / 6)}`;
    d += ` ${n(p2[0])},${n(p2[1])}`;
  }
  return d;
}

/** Línea paralela a la cresta; ondula más cuanto más abajo está */
function lineaDeMontana({ cresta, onda }: Montana, nivel: number): string {
  const paso = (ANCHO + 80) / (cresta.length - 1) / 2;
  const avance = nivel / LINEAS_POR_MONTANA;
  const puntos: Punto[] = [];
  for (let i = 0; i <= (cresta.length - 1) * 2; i++) {
    const a = cresta[Math.floor(i / 2)];
    const b = cresta[Math.ceil(i / 2)];
    const ondulacion = nivel === 0 ? 0 : (i % 2 ? 1 : -1) * onda * avance;
    puntos.push([-40 + i * paso, (a + b) / 2 + nivel * SEPARACION + ondulacion]);
  }
  return curva(puntos);
}

const MONTANAS_DIBUJADAS = MONTANAS.map((montana) => ({
  ...montana,
  lineas: Array.from({ length: LINEAS_POR_MONTANA }, (_, nivel) => lineaDeMontana(montana, nivel)),
}));

const COLORES_RAYO = ["#F0B429", "#E8834A", "#F6CF63", "#D9694A", "#E9B872"];
const CANTIDAD_RAYOS = 44;

/** Rayos ondulados que salen del sol hacia el cielo */
const RAYOS = Array.from({ length: CANTIDAD_RAYOS }, (_, i) => {
  const angulo = Math.PI * (0.94 + (1.12 * i) / (CANTIDAD_RAYOS - 1));
  const [cos, sen] = [Math.cos(angulo), Math.sin(angulo)];
  const puntos: Punto[] = [];
  for (let j = 0; j <= 12; j++) {
    const distancia = SOL.r + 16 + j * 80;
    const desvio = Math.sin(j * 1.5 + Math.floor(i / 4) * 0.5) * Math.min(j * 7, 26);
    puntos.push([
      SOL.x + cos * distancia - sen * desvio,
      SOL.y + sen * distancia + cos * desvio,
    ]);
  }
  return { d: curva(puntos), color: COLORES_RAYO[i % COLORES_RAYO.length] };
});

/** Nubes: [centro x, centro y, radio] */
const NUBES = [
  [60, 440, 95], [1540, 440, 100], [210, 415, 85], [1390, 425, 90],
  [350, 430, 80], [1250, 420, 80], [480, 425, 75], [1120, 430, 75],
  [600, 440, 65], [1000, 440, 70], [880, 450, 60], [700, 455, 55],
] as const;

const arco = (x: number, y: number, r: number): string => `M${x - r},${y}A${r},${r} 0 0 1 ${x + r},${y}`;

/* Orden del dibujo, en segundos: de abajo hacia arriba, montaña por
 * montaña, después las nubes y por último el sol con sus rayos. */
const ENTRE_MONTANAS = 0.5;
const INICIO_NUBES = MONTANAS.length * ENTRE_MONTANAS + 0.3;
const INICIO_SOL = INICIO_NUBES + 1.2;

const tiempo = (inicio: number, duracion?: number): CSSProperties => ({
  animationDelay: `${n(inicio)}s`,
  ...(duracion && { animationDuration: `${duracion}s` }),
});

export function Paisaje({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${ANCHO} ${ALTO}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      // Termina 2px antes (los tapa la onda): si no, con zoom fraccionado asoma
      // una línea clara en la unión con el footer.
      className={cn("pointer-events-none absolute inset-x-0 top-0 h-[calc(100%-2px)] w-full", className)}
      style={{ "--papel": PAPEL, backgroundColor: PAPEL } as CSSProperties}
    >
      {/* En columna (debajo de xl) el sol va centrado detrás del logo:
          50 = mitad del dibujo (800) menos la posición del sol (750) */}
      <g opacity={INTENSIDAD} className="max-xl:translate-x-[50px]">
        {RAYOS.map((rayo, i) => (
          <path
            key={i}
            d={rayo.d}
            pathLength={1}
            stroke={rayo.color}
            strokeWidth={i % 3 === 0 ? 5 : 2.5}
            className={styles.trazo}
            style={tiempo(INICIO_SOL + 0.8 + (i % 5) * 0.1, 2.5)}
          />
        ))}

        <circle
          cx={SOL.x}
          cy={SOL.y}
          r={SOL.r}
          fill="#F58A4B"
          className={styles.relleno}
          style={tiempo(INICIO_SOL + 0.8)}
        />
        <circle
          cx={SOL.x}
          cy={SOL.y}
          r={SOL.r}
          pathLength={1}
          stroke="#E4551F"
          strokeWidth={5}
          className={styles.trazo}
          style={tiempo(INICIO_SOL, 1.4)}
        />

        {NUBES.map(([x, y, r], i) => (
          <g key={i}>
            <path d={arco(x, y, r)} fill="#FBF4E6" className={styles.relleno} style={tiempo(INICIO_NUBES + 0.6)} />
            {[0, 12, 24].map((margen) => (
              <path
                key={margen}
                d={arco(x, y, r - margen)}
                pathLength={1}
                stroke="#E39A6B"
                strokeWidth={margen === 0 ? 3 : 2}
                className={styles.trazo}
                style={tiempo(INICIO_NUBES + i * 0.05, 1.2)}
              />
            ))}
          </g>
        ))}

        {MONTANAS_DIBUJADAS.map(({ lineas, relleno, linea }, i) => {
          const inicio = (MONTANAS.length - 1 - i) * ENTRE_MONTANAS;
          return (
            <g key={i}>
              <path
                d={`${lineas[0]}V${ALTO + 40}H-40Z`}
                fill={relleno}
                className={styles.relleno}
                style={tiempo(inicio + 0.7)}
              />
              {lineas.map((d, nivel) => (
                <path
                  key={nivel}
                  d={d}
                  pathLength={1}
                  stroke={linea}
                  strokeWidth={nivel === 0 ? 4.5 : 2}
                  className={styles.trazo}
                  style={tiempo(inicio + (LINEAS_POR_MONTANA - 1 - nivel) * 0.06, 1.4)}
                />
              ))}
            </g>
          );
        })}
      </g>
    </svg>
  );
}
