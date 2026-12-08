"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

/** Pasos de la presentación, en orden */
export const PASO = {
  aparecer: 0,
  letras: 1,
  logo: 2,
  ubicar: 3,
  interfaz: 4,
  fondo: 5,
} as const;

/** Segundo en que empieza cada paso, desde `letras` hasta `fondo` */
const INICIOS = [1, 2.4, 3.9, 4.8, 5.5];

// Sin <Intro> alrededor, todo se muestra directamente en su estado final.
const PasoContext = createContext<number>(PASO.fondo);

export const usePasoIntro = (): number => useContext(PasoContext);

/**
 * Presentación al abrir la página. Los componentes que animan con JS leen el
 * paso con `usePasoIntro`; el resto reacciona por CSS a los atributos `data-*`.
 */
export function Intro({ children }: { children: ReactNode }) {
  const [paso, setPaso] = useState<number>(PASO.aparecer);

  useEffect(() => {
    // Se saltea con "reducir movimiento" o si se recargó a mitad de la página
    const saltear =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 0;
    const timers = INICIOS.map((inicio, i) =>
      setTimeout(() => setPaso(i + 1), saltear ? 0 : inicio * 1000)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <PasoContext value={paso}>
      <div
        data-interfaz-oculta={paso < PASO.interfaz ? "" : undefined}
        data-fondo-en-espera={paso < PASO.fondo ? "" : undefined}
        className="group/intro flex flex-1 flex-col bg-[#F2E8D5]"
      >
        {children}
      </div>
    </PasoContext>
  );
}
