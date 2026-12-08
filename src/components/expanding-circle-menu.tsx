"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CollapsedPetal, ExpandedPanel } from "@/components/expanding-circle";
import { MarkdownContent } from "@/components/markdown-content";
import { cn } from "@/lib/utils";

export interface CircleMenuItem {
  id: string;
  image: string;
  label: string;
  /** Color de fondo que queda al revelarse cuando la imagen se desvanece. */
  color: string;
  /** Invitación a hacer clic que aparece en el hover. */
  description: string;
  /** Contenido en markdown que se muestra al expandir el pétalo. */
  content: string;
}

const CHAKANA =
  "polygon(0 72%, 0 28%, 15% 28%, 15% 15%, 28% 15%, 28% 0, 72% 0, 72% 15%, 85% 15%, 85% 28%, 100% 28%, 100% 72%, 85% 72%, 85% 85%, 72% 85%, 72% 100%, 28% 100%, 28% 85%, 15% 85%, 15% 72%)";

interface ExpandingCircleMenuProps {
  items: CircleMenuItem[];
  className?: string;
}

export function ExpandingCircleMenu({ items, className }: ExpandingCircleMenuProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expandedItem = items.find((item) => item.id === expandedId) ?? null;

  return (
    <div className={cn("relative isolate w-full max-xl:z-10 xl:min-h-128 xl:flex-1 xl:self-stretch transition-opacity duration-700 group-data-interfaz-oculta/intro:invisible group-data-interfaz-oculta/intro:opacity-0", className)}>
      <div
        className={cn(
          "flex items-center justify-center px-6 pb-20 transition-opacity duration-300 sm:pb-28 xl:absolute xl:inset-0 xl:p-0",
          expandedId ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="relative isolate grid w-full max-w-sm grid-cols-2 gap-3 sm:w-132 sm:max-w-none xl:w-[clamp(26rem,100dvh-17rem,33rem)]">
          {items.map((item, index) =>
            item.id === expandedId ? (
              // Conserva el lugar en la grilla mientras el pétalo está abierto
              <div key={item.id} className="aspect-square" />
            ) : (
              <CollapsedPetal
                key={item.id}
                id={item.id}
                image={item.image}
                label={item.label}
                description={item.description}
                color={item.color}
                index={index}
                onClick={() => setExpandedId(item.id)}
              />
            )
          )}
          {/* Chakana del logo, en el centro de los cuatro pétalos */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 size-16 -translate-1/2 bg-[#F2E8D5] sm:size-24"
            style={{ clipPath: CHAKANA }}
          />
        </div>
      </div>

      <AnimatePresence>
        {expandedItem && (
          <ExpandedPanel
            key={expandedItem.id}
            id={expandedItem.id}
            image={expandedItem.image}
            color={expandedItem.color}
            onClose={() => setExpandedId(null)}
          >
            <MarkdownContent>{expandedItem.content}</MarkdownContent>
          </ExpandedPanel>
        )}
      </AnimatePresence>
    </div>
  );
}
