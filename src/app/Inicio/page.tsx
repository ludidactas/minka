import Image from "next/image";
import LogoAnimado from "../custom/logo-animado";
import { Paisaje } from "../custom/paisaje";
import { ExpandingCircleMenu } from "@/components/expanding-circle-menu";
import { circleItems } from "./circle-items";

export default function Inicio() {
    return (
        <div className="flex flex-1 flex-col items-center justify-center xl:flex-row">
            <Paisaje className="-z-10" />
            <div className="flex flex-col gap-4 px-6 pt-20 pb-6 sm:pt-28 xl:px-20 xl:py-0">
                <Image className="self-center w-72 sm:w-96 xl:w-[min(30rem,52dvh)]" width={480} height={480} src={"/img/Lema2.png"} alt={""} />
                <LogoAnimado className="self-center w-40 sm:w-60 xl:w-[min(18.75rem,30dvh)]"/>
            </div>

            <ExpandingCircleMenu items={circleItems} />
        </div>
    )
}