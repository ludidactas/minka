import Image from "next/image"
import { Icon } from '@iconify/react';

export default function Footer(){

    return(
        <div className="-mt-px flex flex-col justify-between items-center gap-4 text-white bg-[#7A1381] px-6 pt-2 pb-6 xl:flex-row xl:px-10 xl:py-3 transition-opacity duration-700 group-data-interfaz-oculta/intro:invisible group-data-interfaz-oculta/intro:opacity-0">
            <Image className="w-48 xl:w-60" width={400} height={400} alt="" src="/img/LogoLema.png"/>
            <div className="">
                <div className="flex gap-2 items-center">
                <Icon icon={"material-symbols:mail-outline"}/>
                <p>minka.recreacion.cordoba@gmail.com</p>
                </div>
                <div className="flex gap-2 items-center">
                <Icon icon={"mdi:instagram"}/>
                <div className="flex flex-wrap gap-x-2">
                    <p>@minka.recreacion</p>
                    <p>@fororecreacioncordoba</p>
                </div>
                </div>
            </div>
            <div className="flex flex-col items-center gap-2 xl:flex-row xl:gap-4">
                <div className="flex gap-2 items-center">
                    <Icon icon={"boxicons:location"}/>
                    <p>Facultad de Educación y Salud “Dr. Domingo Cabred”</p>
                </div>
                <iframe
                    title="Ubicación en el mapa"
                    src="https://maps.google.com/maps?q=Facultad%20de%20Educaci%C3%B3n%20y%20Salud%20Dr.%20Domingo%20Cabred%2C%20C%C3%B3rdoba&output=embed"
                    width="300"
                    height="150"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-28 max-w-full rounded-lg xl:h-24 xl:w-56"
                />
            </div>
        </div>
    )
}