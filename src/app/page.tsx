import Footer from "./Inicio/footer";
import Inicio from "./Inicio/page";
import { WaveDivider } from "./custom/wave-divider";

export default function Home() {
  return (<>
   <div className="relative isolate flex flex-1 flex-col overflow-hidden">
     <Inicio/>
     {/* Después de Inicio, para que los paneles abiertos queden por detrás */}
     <WaveDivider color="#7A1381" edge="top" />
     <WaveDivider color="#7A1381" edge="bottom" />
   </div>
   <Footer/>
   </>
  );
}
