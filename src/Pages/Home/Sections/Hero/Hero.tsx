import coposAcai from "../../../../assets/images/acai-capa.png";
import { ChevronDown } from "lucide-react";



export function Hero() {
  return (
    
    <section id="Inicio" className="bg-radial from-[#8933A2] to-[#6A2286] min-h-[88vh] w-full flex flex-col items-center justify-center px-4 py-10">
      <div className="font-oswald text-[#f8f8f8] mb-4">
        <a href="#Inicio">
            Açaí do Beto.
        </a>
      </div>

      <div className="font-bebas font-bold text-[#FED31D] items-center">
        <h1 className="text-center text-7xl md:text-8xl leading-[0.9]">
          E aí, qual vai <br />ser hoje?
          </h1>
      </div>

      <div className="w-80 h-auto">
        <img src={coposAcai} alt="Copos de açaí" className="w-full h-auto" />
      </div>

      <div className="">
        <a href="#Produtos" className="font-inter font-bold inline-block bg-[#FED31D] rounded-full text-xs sm:text-sm px-7 py-2.5 text-center">
          Monte seu Açaí
        </a>
      </div>

      <div className="items-center flex flex-col">
        <span className="items-center flex flex-col text-[#f8f8f8]">
          Role para ver o cardápio <br /><ChevronDown color="#FED31D"/>
        </span>
      </div>

    </section>
  );
}