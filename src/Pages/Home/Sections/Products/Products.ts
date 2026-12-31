
import classicoImg from "@/assets/images/classico.png";
import classicocombananaImg from "@/assets/images/classicocombanana.png";
import especialfrutyImg from "@/assets/images/especialfruty.png";
import especialnatalinaImg from "@/assets/images/especialnatalina.png";
import crocanteImg from "@/assets/images/crocante.png";
import classicocomfrutasImg from "@/assets/images/classicocomfrutas.png";



export type ProductCategory = "classicos" | "especiais";

export interface Product {
    id: number;
    name: string;
    price: string;
    category: ProductCategory;
    tag?: string;
    description: string;
    image?: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "Açaí Clássico",
        description: "Aquela mistura que não tem erro: Açaí, leite condensado e leite em pó!",
        price: "R$ 18,90",
        category: "classicos",
        image: classicoImg,
    },
    {
        id: 2,
        name: "Açaí Clássico com Banana",
        description: "Como diz o nome do combo, é o açaí clássico junto de pedaços generosos de banana!",
        price: "R$ 18,90",
        category: "classicos",
        image: classicocombananaImg,
    },
    {
        id: 3,
        name: "Açaí Clássico com Frutas",
        description: "Toda a junção do açaí clássico, mas com 3 camadas de frutas, sendo elas: banana, uva e manga!",
        price: "R$ 19,90",
        category: "classicos",
        image: classicocomfrutasImg,
    },
    {
        id: 4,
        name: "Açaí Crocante",
        description: "Uma junção de açaí, paçoquita, granola, sucrilhos, leite em pó, leite condensado e banana! Bom demais e aprovado pelo mascote Beto!",
        price: "R$ 19,90",
        category: "classicos",
        image: crocanteImg,
    },
    {
        id: 5,
        name: "Especial Açaí Fruty",
        description: "Uma explosão de sabor em cada colherada! Nosso açaí de frutas vermelhas acompanhado de leite condensado, leite em pó e granola. Uma combinação cremosa, docinha e crocante, perfeita para quem ama um toque especial de frutas!",
        price: "R$ 22,99",
        category: "especiais",
        image: especialfrutyImg,
    },
    {
        id: 6,
        name: "Especial Valeu, Natalina Uno! (Açaí Especial de Panetone)",
        description: "Uma combinação irresistível para adoçar seu Natal! Açaí cremoso em camadas com pasta de panetone, pedaços de frutas cristalizadas e uma cobertura deliciosa de leite condensado, leite em pó, e por fim, aquela uva que não pode faltar, né?! Uma explosão de sabor a cada colherada!",
        price: "R$ 22,99",
        category: "especiais",
        image: especialnatalinaImg,
    }
]