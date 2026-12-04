"use client";

import { useRef, type CSSProperties } from "react";
import { motion, useInView } from "framer-motion";
import { Outlined } from "@/app/custom/outline";

/** Cada pétalo apunta con su esquina menos redondeada al centro de la flor. */
const PETALOS = [
  { centro: "100% 100%", radios: ["50%", "28%", "6%", "28%"] },
  { centro: "0% 100%", radios: ["28%", "50%", "28%", "6%"] },
  { centro: "100% 0%", radios: ["28%", "6%", "28%", "50%"] },
  { centro: "0% 0%", radios: ["6%", "28%", "50%", "28%"] },
] as const;

interface CollapsedPetalProps {
  id: string;
  image: string;
  label: string;
  /** Invitación a hacer clic que aparece en el hover. */
  description: string;
  color: string;
  /** Lugar en la grilla de 2×2; define hacia dónde apunta el pétalo. */
  index: number;
  onClick: () => void;
}

export function CollapsedPetal({
  id,
  image,
  label,
  description,
  color,
  index,
  onClick,
}: CollapsedPetalProps) {
  const { centro, radios } = PETALOS[index % PETALOS.length];

  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex aspect-square w-full cursor-pointer flex-col items-center justify-center p-4 text-center font-fredoka text-white outline-none hover:z-10 focus-visible:z-10 sm:p-6"
    >
      <motion.div
        layoutId={`panel-${id}`}
        style={{
          borderTopLeftRadius: radios[0],
          borderTopRightRadius: radios[1],
          borderBottomRightRadius: radios[2],
          borderBottomLeftRadius: radios[3],
          borderColor: color,
        }}
        className="absolute inset-0 overflow-hidden border-4 bg-white transition-[scale] duration-500 group-hover:scale-105 group-focus-visible:scale-105"
      >
        <motion.img
          layoutId={`image-${id}`}
          src={image}
          alt=""
          style={{ borderRadius: 0 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* El color se abre desde el centro de la flor. Va oscurecido para
            que el texto blanco se lea sobre cualquiera de los colores. */}
        <div
          style={
            {
              "--centro": centro,
              backgroundColor: `color-mix(in srgb, ${color} 65%, black)`,
            } as CSSProperties
          }
          className="absolute inset-0 hidden transition-[clip-path] duration-500 ease-out [clip-path:circle(0%_at_var(--centro))] group-hover:[clip-path:circle(150%_at_var(--centro))] group-focus-visible:[clip-path:circle(150%_at_var(--centro))] motion-reduce:transition-none sm:block"
        />
      </motion.div>
      <Outlined outlineColor="black" className="relative text-xl sm:text-3xl">
        {label}
      </Outlined>
      {/* 0fr → 1fr: el texto se despliega y empuja el título hacia arriba */}
      <span className="relative hidden grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-500 group-hover:grid-rows-[1fr] group-hover:opacity-100 group-focus-visible:grid-rows-[1fr] group-focus-visible:opacity-100 motion-reduce:transition-none sm:grid">
        <span className="overflow-hidden">
          <span className="block pt-2 text-base leading-snug">{description}</span>
        </span>
      </span>
    </button>
  );
}

interface ExpandedPanelProps {
  id: string;
  image: string;
  /** Color de fondo que queda al revelarse cuando la imagen se desvanece. */
  color: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function ExpandedPanel({ id, image, color, onClose, children }: ExpandedPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const finRef = useRef<HTMLDivElement>(null);
  // Mientras el final del texto no se vea, el borde de abajo se desvanece
  // para indicar que se puede seguir scrolleando.
  const llegoAlFinal = useInView(finRef, { root: scrollRef });

  return (
    <motion.div
      data-panel-expandido
      layoutId={`panel-${id}`}
      style={{ borderRadius: 0, backgroundColor: color }}
      transition={{ type: "spring", stiffness: 180, damping: 24 }}
      className="fixed inset-0 z-20 overflow-hidden shadow-xl xl:absolute"
    >
      <motion.img
        layoutId={`image-${id}`}
        src={image}
        alt=""
        style={{ borderRadius: 9999 }}
        className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 object-cover md:top-[15%] md:-right-48 md:h-96 md:w-96 lg:-right-60 lg:h-[30rem] lg:w-[30rem] xl:-right-72 xl:h-[36rem] xl:w-[36rem]"
      />

      <motion.button
        type="button"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl text-black md:bg-black/30 md:text-white md:hover:bg-black/50"
        aria-label="Cerrar"
      >
        ×
      </motion.button>

      <motion.div
        ref={scrollRef}
        initial={{ opacity: 0, y: 16, "--desvanecido": "0rem" }}
        animate={{ opacity: 1, y: 0, "--desvanecido": llegoAlFinal ? "0rem" : "8rem" }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.7, delay: 0.35, "--desvanecido": { duration: 0.3 } }}
        style={{ maskImage: "linear-gradient(to bottom, black calc(100% - var(--desvanecido)), transparent)" }}
        className="absolute inset-x-0 top-44 bottom-0 z-10 flex flex-col overflow-y-auto overscroll-contain px-6 pb-10 text-white font-fredoka md:top-0 md:p-10 xl:bottom-16 min-[131.25rem]:bottom-[calc(2vw+90px)]"
      >
        <div className="flex max-w-2xl flex-col gap-4 md:mt-20">
          {children}
          <div ref={finRef} className="h-px" />
        </div>
      </motion.div>
    </motion.div>
  );
}
