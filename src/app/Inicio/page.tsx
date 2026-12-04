import Image from "next/image";
import LogoAnimado from "../custom/logo-animado";
import { Paisaje } from "../custom/paisaje";
import { ExpandingCircleMenu } from "@/components/expanding-circle-menu";
import { circleItems } from "./circle-items";

export default function Inicio() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen xl:flex-row">
            <Paisaje className="-z-10" />
            <div className="flex flex-col gap-4 px-6 pt-20 pb-6 sm:pt-28 xl:p-20">
                <Image className="self-center w-72 sm:w-96 xl:w-120" width={480} height={480} src={"/img/Lema2.png"} alt={""} />
                <LogoAnimado className="self-center w-40 sm:w-60 xl:w-75"/>
            </div>

            <ExpandingCircleMenu items={circleItems} />
        </div>
    )
}