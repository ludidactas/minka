import LemaAnimado from "../custom/lema-animado";
import LogoAnimado from "../custom/logo-animado";
import { Paisaje } from "../custom/paisaje";
import { ExpandingCircleMenu } from "@/components/expanding-circle-menu";
import { circleItems } from "./circle-items";

export default function Inicio() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center xl:flex-row">
            <Paisaje className="-z-10" />
            <div className="flex flex-col gap-4 px-6 pt-10 pb-6 sm:pt-16 xl:px-20 xl:py-0">
                <LemaAnimado className="self-center w-72 sm:w-96 xl:w-[min(30rem,52dvh)]" />
                <LogoAnimado className="self-center w-40 sm:w-60 xl:w-[min(18.75rem,30dvh)]"/>
            </div>

            <ExpandingCircleMenu items={circleItems} />
        </div>
    )
}