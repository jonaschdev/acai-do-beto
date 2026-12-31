import { Key } from "lucide-react";
import { products } from "./Products";



export function Products() {

    const classicos = products.filter((item) => item.category === "classicos");
    const especiais = products.filter((item) => item.category === "especiais");


    return (

        <section id="Produtos" className="bg-[#F6EEF9] font-oswald">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">


                <div className="padding-[py-12 md:py-16 lg:py-20] gap-2">
                    <h2 className="text-[#541F6D] font-bold text-4xl">
                        Como Pedir
                    </h2>
                </div>

                <ol className="text-start font-inter font-bold text-[#8933A2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 flex-col items-stretch justify-items-center">
                    <li className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-row items-start gap-4">
                        <span className="font-oswald text-5xl font-bold text-[#541F6D] leading-none">
                            1.
                        </span>
                        <div>
                            <h3 className="text-2xl text-[#2E0840] font-oswald">
                                Escolha
                            </h3>
                            <p className="font-inter">
                                Escolha um Açaí pronto, ou monte do seu jeito.
                            </p>
                        </div>
                    </li>

                    <li className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-row items-start gap-4">
                        <span className="font-oswald text-5xl font-bold text-[#541F6D] leading-none">
                            2.
                        </span>
                        <div>
                            <h3 className="text-2xl text-[#2E0840] font-oswald">
                                Envie
                            </h3>
                            <p className="font-inter">
                                O pedido vai pronto para o WhatsApp.
                            </p>
                        </div>
                    </li>

                    <li className="bg-white rounded-2xl p-6 shadow-sm h-full flex flex-row items-start gap-4">
                        <span className="font-oswald text-5xl font-bold text-[#541F6D] leading-none">
                            3.
                        </span>
                        <div>
                            <h3 className="text-2xl text-[#2E0840] font-oswald">
                                Combine
                            </h3>
                            <p className="font-inter">
                                Escolha a forma de pagamento e o tipo de entrega pelo chat!
                            </p>
                        </div>
                    </li>
                </ol>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch pt-12 md:pt-16 pb-6 md:pb-8">
                    {classicos.map((item) => (
                        <article
                            key={item.id}
                            className="bg-white rounded-2xl shadow-sm border-b-4 border-[#FED31D] flex overflow-hidden min-h-[160px] justify-stretch p-0 h-full"
                        >
                            {/* conteúdo da esquerda */}
                            <div
                                className="bg-white p-6 flex flex-col justify-between h-full items-baseline"
                            >
                                <h3 className="font-oswald font-bold text-[#2E0840] text-2xl">
                                    {item.name}
                                </h3>
                                <p>
                                    {item.description}
                                </p>
                                <button className="mt-4 self-start bg-[#FED31D] hover:bg-[#eab308] text-[#2E0840] font-bold text-sm py-2 px-4 rounded-full transition-colors cursor-pointer whitespace-nowrap">
                                    Adicionar por {item.price}
                                </button>
                            </div>

                            {/* Conteúdo da Direita (imagem) */}
                            <div className="w-36 sm:w-44 md:w-48 shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover"/>
                            </div>
                        </article>
                        ))}
                </div>
            </div>
        </section>
    )
}