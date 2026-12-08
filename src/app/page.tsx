import Footer from "./Inicio/footer";
import Inicio from "./Inicio/page";
import { Intro } from "./custom/intro";
import { WaveDivider } from "./custom/wave-divider";

export default function Home() {
  return (
    <Intro>
      <div className="relative isolate flex flex-1 flex-col overflow-hidden">
        <Inicio/>
        <WaveDivider
          color="#7A1381"
          edge="bottom"
          className="transition-opacity duration-700 group-data-interfaz-oculta/intro:invisible group-data-interfaz-oculta/intro:opacity-0"
        />
      </div>
      <Footer/>
    </Intro>
  );
}
