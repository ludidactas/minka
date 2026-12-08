import { Paisaje } from "../custom/paisaje";
import { ExpandingCircleMenu } from "@/components/expanding-circle-menu";
import { circleItems } from "./circle-items";
import { Portada } from "./portada";

export default function Inicio() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center xl:flex-row">
            <Paisaje className="-z-10" />
            <Portada />
            <ExpandingCircleMenu items={circleItems} />
        </div>
    )
}