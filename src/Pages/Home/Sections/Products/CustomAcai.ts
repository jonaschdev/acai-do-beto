

export interface CustomAcai {
    id: string; //id do produto
    sizeml: string; //tamanho do copo em ml
    price: string; //preço do adicional
    maxtoppings: number; //quantidade máxima de adicionais que o usuário pode adicionar
}


export interface AcaiOption {
    id: string;
    name: string;
    extraPrice?: number; //opcional caso seja pago
}

export const customAcaiOptions: CustomAcai[] = [
    
        {id: "500ml", sizeml: "300ml", price: "R$ 18,90", maxtoppings: 3},
        {id: "700ml", sizeml: "500ml", price: "R$ 25,80", maxtoppings: 4},
        {id: "1000ml", sizeml: "700ml", price: "R$ 30,80", maxtoppings: 5},
    ]

export const acaiToppings: AcaiOption[] = [
  {id: "banana", name: "Banana", extraPrice: 2.99},  
  {id: "granola", name: "Granola", extraPrice: 1.99},  
  {id: "leite-condensado", name: "Leite Condensado", extraPrice: 3.99},  
  {id: "leite-em-pó", name: "Leite em Pó", extraPrice: 2.99},  
  {id: "manga", name: "Manga", extraPrice: 2.99},
  {id: "panetone", name: "Panetone", extraPrice: 5.99},    
  {id: "paçoca", name: "Paçoca", extraPrice: 1.99},
  {id: "pessego", name: "Pêssego", extraPrice: 4.99}, 
  {id: "sucrilhos", name: "Sucrilhos", extraPrice: 1.99},  
  {id: "uva", name: "Uva", extraPrice: 3.99},
  {id: "frutas-vermelhas", name: "Frutas Vermelhas", extraPrice: 5.99},
]