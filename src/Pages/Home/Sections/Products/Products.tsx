


export function Products() {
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
            </div>
        </section>
    )
}