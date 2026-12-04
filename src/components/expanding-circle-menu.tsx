"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { CollapsedCircle, ExpandedPanel } from "@/components/expanding-circle";
import { MarkdownContent } from "@/components/markdown-content";
import { cn } from "@/lib/utils";

export interface CircleMenuItem {
  id: string;
  image: string;
  label: string;
  /** Color de fondo que queda al revelarse cuando la imagen se desvanece. */
  color: string;
  /** Posición del círculo cerrado desde `sm` (en celular van en grilla), ej. "sm:top-[15%] sm:left-1/2". */
  position: string;
  textSize?: string;
  circleClassName?: string;
  /** Contenido en markdown que se muestra al expandir el círculo. */
  content: string;
}

interface ExpandingCircleMenuProps {
  items: CircleMenuItem[];
  className?: string;
}

export function ExpandingCircleMenu({ items, className }: ExpandingCircleMenuProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const expandedItem = items.find((item) => item.id === expandedId) ?? null;

  return (
    <div className={cn("relative isolate w-full max-xl:z-10 xl:flex-1 xl:min-h-screen", className)}>
      <div
        className={cn(
          "flex items-center justify-center px-6 pb-20 transition-opacity duration-300 sm:pb-28 xl:absolute xl:inset-0 xl:p-0",
          expandedId ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
      >
        <div className="grid w-full max-w-sm grid-cols-2 gap-4 text-black sm:relative sm:block sm:h-132 sm:w-132 sm:max-w-none">
          {items.map((item) =>
            item.id === expandedId ? (
              // Conserva el lugar en la grilla mientras el círculo está abierto
              <div key={item.id} className="aspect-square sm:hidden" />
            ) : (
              <CollapsedCircle
                key={item.id}
                id={item.id}
                image={item.image}
                label={item.label}
                position={item.position}
                textSize={item.textSize}
                circleClassName={item.circleClassName}
                onClick={() => setExpandedId(item.id)}
              />
            )
          )}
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
