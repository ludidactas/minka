import fs from "fs";
import path from "path";
import type { CircleMenuItem } from "@/components/expanding-circle-menu";

const contentDir = path.join(process.cwd(), "src/app/Inicio/content");

function readContent(fileName: string): string {
  return fs.readFileSync(path.join(contentDir, fileName), "utf8").trim();
}

export const circleItems: CircleMenuItem[] = [
  {
    id: "que-es-minka",
    image: "/img/1.jpg",
    label: "¿Qué es Minka?",
    color: "#7A1381",
    description: "Descubrí qué significa Minka y por qué nos encontramos.",
    content: readContent("que-es-minka.mdx"),
  },
  {
    id: "marco-teorico",
    image: "/img/2.jpg",
    label: "Marco teórico",
    color: "#02588E",
    description: "Conocé las ideas que sostienen esta propuesta.",
    content: readContent("marco-teorico.mdx"),
  },
  {
    id: "inscribe-tu-propuesta",
    image: "/img/3.jpg",
    label: "Inscribe tu propuesta",
    color: "#EE7B2A",
    description: "Sumate a Minka 2027 y compartí tu actividad.",
    content: readContent("inscribe-tu-propuesta.mdx"),
  },
  {
    id: "registros",
    image: "/img/4.png",
    label: "Registros",
    color: "#57BCA8",
    description: "Reviví las ediciones anteriores en fotos y memorias.",
    content: readContent("registros.mdx"),
  },
];
