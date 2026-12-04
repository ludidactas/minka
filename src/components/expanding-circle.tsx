"use client";

import { motion } from "framer-motion";
import { Outlined } from "@/app/custom/outline";
import { cn } from "@/lib/utils";

interface CollapsedCircleProps {
  id: string;
  image: string;
  label: string;
  /** Posición del círculo desde `sm`, ej. "sm:top-[15%] sm:left-1/2". */
  position: string;
  textSize?: string;
  circleClassName?: string;
  onClick: () => void;
}

export function CollapsedCircle({
  id,
  image,
  label,
  position,
  textSize = "text-2xl sm:text-3xl",
  circleClassName,
  onClick,
}: CollapsedCircleProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative aspect-square w-full group font-fredoka flex items-center justify-center text-center p-4 cursor-pointer sm:absolute sm:w-48 sm:-translate-x-1/2 sm:-translate-y-1/2",
        position
      )}
    >
      <motion.div
        layoutId={`panel-${id}`}
        style={{ borderRadius: 9999 }}
        className={cn(
          "absolute inset-0 overflow-hidden bg-white transition-all duration-500 group-hover:scale-120 group-hover:border-8 group-hover:border-yellow-200",
          circleClassName
        )}
      >
        <motion.img
          layoutId={`image-${id}`}
          src={image}
          alt=""
          style={{ borderRadius: 9999 }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </motion.div>
      <Outlined outlineColor="black" className={cn("relative text-white", textSize)}>
        {label}
      </Outlined>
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
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 8 }}
        transition={{ duration: 0.7, delay: 0.35 }}
        className="absolute inset-x-0 top-44 bottom-0 z-10 flex flex-col overflow-y-auto overscroll-contain px-6 pb-10 text-white font-fredoka md:top-0 md:p-10"
      >
        <div className="flex max-w-2xl flex-col gap-4 md:my-20">{children}</div>
      </motion.div>
    </motion.div>
  );
}
