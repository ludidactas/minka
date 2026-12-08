"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { PASO, usePasoIntro } from "../custom/intro";
import LemaAnimado from "../custom/lema-animado";
import LogoAnimado from "../custom/logo-animado";

/** Lema y logo: se presentan en el centro y después pasan a su lugar */
export function Portada() {
  const paso = usePasoIntro();
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      layout="position"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        opacity: { duration: 0.8 },
        layout: { duration: reduceMotion ? 0 : 0.9, ease: [0.65, 0, 0.35, 1] },
      }}
      className={cn(
        "flex flex-col gap-4 px-6 pt-10 pb-6 sm:pt-16 xl:px-20 xl:py-0",
        paso < PASO.ubicar && "fixed inset-0 m-auto h-fit w-fit"
      )}
    >
      <LemaAnimado
        activo={paso === PASO.letras}
        className="self-center w-72 sm:w-96 xl:w-[min(30rem,52dvh)]"
      />
      <LogoAnimado
        activo={paso === PASO.logo}
        className="self-center w-40 sm:w-60 xl:w-[min(18.75rem,30dvh)]"
      />
    </motion.div>
  );
}
