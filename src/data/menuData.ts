export interface DishVariant {
  nombre: string;
  precio: string;
}

export interface Dish {
  nombre: string;
  descripcion?: string;
  imagen?: string;
  precio: string;
  variantes?: DishVariant[];
}

export interface Category {
  id: string;
  nombre: string;
  items: Dish[];
}

export const DEFAULT_MENU_DATA: Category[] = [
  {
    id: "ceviches-y-leche-de-tigre",
    nombre: "Ceviches y Leche de Tigre",
    items: [
      {
        nombre: "Ceviche Económico",
        descripcion: "Presentación económica de ceviche de la casa elaborado con la pesca del día y sazón marina.",
        precio: "S/. 20.00",
        imagen: "/ceviche_economico.png"
      },
      {
        nombre: "Ceviche Especial",
        descripcion: "Presentación especial de ceviche de la casa bien servido con porción generosa e ingredientes seleccionados.",
        precio: "S/. 25.00",
        imagen: "/ceviche_especial.png"
      },
      {
        nombre: "Leche de Tigre Clásica",
        descripcion: "Preparación cítrica y concentrada elaborada con la base tradicional del ceviche.",
        precio: "S/. 10.00",
        imagen: "/leche_de_tigre_clasica.png"
      },
      {
        nombre: "Leche de Tigre Especial",
        descripcion: "Versión especial de leche de tigre concentrada, contundente y llena de sabor marina.",
        precio: "S/. 15.00",
        imagen: "/leche_de_tigre_especial.png"
      }
    ]
  },
  {
    id: "duos-marinos",
    nombre: "Dúos Marinos",
    items: [
      {
        nombre: "Ceviche con Arroz con Mariscos",
        descripcion: "Dúo irresistible de ceviche fresco acompañado de delicioso arroz con mariscos.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_arroz_con_mariscos.jpg"
      },
      {
        nombre: "Ceviche con Chaufa de Mariscos",
        descripcion: "Dúo marino perfecto de ceviche fresco y arroz chaufa salteado con mariscos al wok.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_chaufa_de_mariscos.png"
      },
      {
        nombre: "Ceviche con Chicharrón de Pescado",
        descripcion: "Dúo marino con ceviche fresco y crocantes trozos de chicharrón de pescado.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 27.00" }
        ],
        imagen: "/ceviche_con_chicharron_de_pescado.png"
      },
      {
        nombre: "Ceviche con Chicharrón de Pota",
        descripcion: "Dúo sabroso de ceviche de la casa y pota crocante recién frita.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_chicharron_de_pota.png"
      },
      {
        nombre: "Ceviche con Chicharrón Mixto",
        descripcion: "Dúo contundente de ceviche fresco con variada combinación de mariscos fritos.",
        precio: "S/. 22.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 22.00" },
          { nombre: "Especial", precio: "S/. 27.00" }
        ],
        imagen: "/ceviche_con_chicharron_mixto.jpg"
      }
    ]
  },
  {
    id: "extras-marinos",
    nombre: "Extras Marinos",
    items: [
      {
        nombre: "Arroz con Mariscos",
        descripcion: "Arroz sazonado y preparado con una sabrosa selección de mariscos frescos.",
        precio: "S/. 20.00",
        imagen: "/arroz_con_mariscos.jpg"
      },
      {
        nombre: "Chaufa de Mariscos",
        descripcion: "Arroz chaufa salteado en wok a fuego alto con mariscos y sazón oriental.",
        precio: "S/. 20.00",
        imagen: "/chaufa_de_mariscos.jpg"
      },
      {
        nombre: "Chicharrón de Pescado",
        descripcion: "Trozos de pescado sazonados y fritos hasta obtener una textura dorada y crocante.",
        precio: "S/. 22.00",
        imagen: "/chicharron_de_pescado.jpg"
      },
      {
        nombre: "Chicharrón de Pota",
        descripcion: "Trozos de pota sazonados y fritos al momento hasta quedar súper crocantes.",
        precio: "S/. 18.00",
        imagen: "/chicharron_de_pota.jpg"
      },
      {
        nombre: "Chicharrón Mixto",
        descripcion: "Combinación crocante de variedad de mariscos y pescado fritos.",
        precio: "S/. 22.00",
        imagen: "/chicharron_mixto.jpg"
      }
    ]
  },
  {
    id: "duos-con-leche-de-tigre",
    nombre: "Dúos con Leche de Tigre",
    items: [
      {
        nombre: "Leche de Tigre con Arroz con Mariscos",
        descripcion: "Dúo compuesto por una porción de leche de tigre y arroz preparado con mariscos.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_arroz_con_mariscos.jpg"
      },
      {
        nombre: "Leche de Tigre con Chaufa de Mariscos",
        descripcion: "Dúo compuesto por una porción de leche de tigre y arroz chaufa salteado con mariscos.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_chaufa_de_mariscos.jpg"
      },
      {
        nombre: "Leche de Tigre con Chicharrón de Pota",
        descripcion: "Dúo compuesto por una porción de leche de tigre y chicharrón crocante de pota.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_chicharron_de_pota.jpg"
      },
      {
        nombre: "Leche de Tigre con Chicharrón de Pescado",
        descripcion: "Dúo compuesto por una porción de leche de tigre y trozos crocantes de pescado.",
        precio: "S/. 22.00",
        imagen: "/leche_de_tigre_con_chicharron_de_pescado.png"
      },
      {
        nombre: "Leche de Tigre con Chicharrón Mixto",
        descripcion: "Dúo compuesto por una porción de leche de tigre y una combinación de productos marinos fritos.",
        precio: "S/. 22.00",
        imagen: "/leche_de_tigre_con_chicharron_mixto.jpg"
      }
    ]
  }
];
