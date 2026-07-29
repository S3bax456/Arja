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
    id: "ceviches-y-leche",
    nombre: "CEVICHES Y LECHE",
    items: [
      {
        nombre: "Ceviche Económico",
        descripcion: "Presentación económica de ceviche de la casa elaborado con la pesca del día y sazón marina.",
        precio: "S/. 20.00",
        imagen: "/ceviche_economico.png"
      },
      {
        nombre: "Ceviche Especial",
        descripcion: "Escoge entre Tilapia o Trucha servido con buena porcion de ingredientes selectos.",
        precio: "S/. 25.00",
        variantes: [
          { nombre: "Ceviche de Tilapia", precio: "S/. 25.00" },
          { nombre: "Ceviche de Trucha", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_especial.png"
      },
      {
        nombre: "Leche de Tigre",
        descripcion: "Preparación cítrica y concentrada con la base tradicional y picantita del ceviche.",
        precio: "S/. 10.00",
        variantes: [
          { nombre: "Clásico", precio: "S/. 10.00" },
          { nombre: "Especial", precio: "S/. 15.00" }
        ],
        imagen: "/leche_de_tigre_clasica.png"
      }
    ]
  },
  {
    id: "duos-marinos",
    nombre: "DUOS MARINOS",
    items: [
      {
        nombre: "Ceviche + Arroz con Mariscos",
        descripcion: "Dúo irresistible de ceviche fresco acompañado de delicioso arroz con mariscos.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_arroz_con_mariscos.jpg"
      },
      {
        nombre: "Ceviche + Chaufa de Mariscos",
        descripcion: "Dúo marino perfecto de ceviche fresco y arroz chaufa salteado con mariscos al wok.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_chaufa_de_mariscos.png"
      },
      {
        nombre: "Ceviche + Chicharrón de Pescado",
        descripcion: "Dúo marino con ceviche fresco y crocantes trozos de chicharrón de pescado.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 27.00" }
        ],
        imagen: "/ceviche_con_chicharron_de_pescado.png"
      },
      {
        nombre: "Ceviche + Chicharrón de Pota",
        descripcion: "Dúo sabroso de ceviche de la casa y pota crocante recién frita.",
        precio: "S/. 20.00",
        variantes: [
          { nombre: "Económico", precio: "S/. 20.00" },
          { nombre: "Especial", precio: "S/. 25.00" }
        ],
        imagen: "/ceviche_con_chicharron_de_pota.png"
      },
      {
        nombre: "Ceviche + Chicharrón de Mixto",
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
    nombre: "EXTRAS MARINOS",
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
    nombre: "DUOS CON LECHE DE TIGRE",
    items: [
      {
        nombre: "Leche de Tigre + Arroz con Mariscos",
        descripcion: "Dúo compuesto por una porción de leche de tigre y arroz preparado con mariscos.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_arroz_con_mariscos.jpg"
      },
      {
        nombre: "Leche de Tigre + Chaufa de Mariscos",
        descripcion: "Dúo compuesto por una porción de leche de tigre y arroz chaufa salteado con mariscos.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_chaufa_de_mariscos.jpg"
      },
      {
        nombre: "Leche de Tigre + Chicharrón de Pota",
        descripcion: "Dúo compuesto por una porción de leche de tigre y chicharrón crocante de pota.",
        precio: "S/. 20.00",
        imagen: "/leche_de_tigre_con_chicharron_de_pota.jpg"
      },
      {
        nombre: "Leche de Tigre + Chicharrón de Pescado",
        descripcion: "Dúo compuesto por una porción de leche de tigre y trozos crocantes de pescado.",
        precio: "S/. 22.00",
        imagen: "/leche_de_tigre_con_chicharron_de_pescado.png"
      },
      {
        nombre: "Leche de Tigre + Chicharrón Mixto",
        descripcion: "Dúo compuesto por una porción de leche de tigre y una combinación de productos marinos fritos.",
        precio: "S/. 22.00",
        imagen: "/leche_de_tigre_con_chicharron_mixto.jpg"
      }
    ]
  },
  {
    id: "triples-marinos",
    nombre: "TRIPLES MARINOS",
    items: [
      {
        nombre: "Ceviche + Arroz con Mariscos + Chicharrón de Pota",
        descripcion: "Combinación triple marina de ceviche fresco, arroz con mariscos y crocante chicharrón de pota.",
        precio: "S/. 30.00",
        imagen: "/ceviche_arroz_chicharron_pota.jpg",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 30.00" },
          { nombre: "Opción 2", precio: "S/. 35.00" }
        ]
      },
      {
        nombre: "Ceviche + Chaufa de Mariscos + Chicharrón de Pescado",
        descripcion: "Trilogía marina con ceviche fresco, chaufa de mariscos al wok y chicharrón de pescado.",
        precio: "S/. 30.00",
        imagen: "/ceviche_chaufa_chicharron_pescado.png",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 30.00" },
          { nombre: "Opción 2", precio: "S/. 37.00" }
        ]
      },
      {
        nombre: "Ceviche + Leche de Tigre + Arroz con Mariscos",
        descripcion: "Trilogía especial marina de ceviche, potente leche de tigre y arroz con mariscos.",
        precio: "S/. 30.00",
        imagen: "/ceviche_leche_arroz_mariscos.png",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 30.00" },
          { nombre: "Opción 2", precio: "S/. 35.00" }
        ]
      },
      {
        nombre: "Ceviche + Leche de Tigre + Chaufa de Mariscos",
        descripcion: "Combinación de tres delicias: ceviche de la casa, leche de tigre y arroz chaufa de mariscos.",
        precio: "S/. 32.00",
        imagen: "/ceviche_leche_chaufa_mariscos.jpg",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 32.00" },
          { nombre: "Opción 2", precio: "S/. 35.00" }
        ]
      },
      {
        nombre: "Ceviche + Leche de Tigre + Chicharrón Mixto",
        descripcion: "Combo contundente con ceviche, leche de tigre concentrada y chicharrón mixto súper crocante.",
        precio: "S/. 32.00",
        imagen: "/ceviche_leche_chicharron_mixto.jpg",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 32.00" },
          { nombre: "Opción 2", precio: "S/. 37.00" }
        ]
      }
    ]
  },
  {
    id: "sopas-marinos",
    nombre: "SOPAS MARINAS",
    items: [
      {
        nombre: "Chilcano Clásico",
        descripcion: "Caldo marino reconstituyente, caliente y concentrado con pura sustancia y sazón marina.",
        precio: "S/. 10.00",
        imagen: "/chilcano_clasico.png"
      },
      {
        nombre: "Sudado de Pescado",
        descripcion: "Pescado fresco sudado en su punto con tomate, cebolla y ají amarillo.",
        precio: "S/. 15.00",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 15.00" },
          { nombre: "Opción 2", precio: "S/. 20.00" }
        ],
        imagen: "/sudado_de_pescado.png"
      },
      {
        nombre: "Parihuela de Pescado",
        descripcion: "Sopa marina concentrada y reconfortante preparada con pesca del día e ingredientes selectos.",
        precio: "S/. 15.00",
        variantes: [
          { nombre: "Opción 1", precio: "S/. 15.00" },
          { nombre: "Opción 2", precio: "S/. 20.00" }
        ],
        imagen: "/parihuela_de_pescado.png"
      }
    ]
  },
  {
    id: "bebidas-frias",
    nombre: "BEBIDAS FRÍAS",
    items: [
      {
        nombre: "Gaseosa Personal",
        descripcion: "Gaseosa personal helada a elección.",
        precio: "S/. 2.50",
        imagen: "/gaseosa_personal.png"
      },
      {
        nombre: "Gaseosa Personal de 600ml",
        descripcion: "Gaseosa personal de 600ml bien fría.",
        precio: "S/. 4.00",
        imagen: "/gaseosa_600ml.png"
      },
      {
        nombre: "Gaseosa de 1 Litro",
        descripcion: "Gaseosa familiar de 1 litro.",
        precio: "S/. 7.00",
        imagen: "/gaseosa_1l.png"
      },
      {
        nombre: "Gaseosa de 2 1/2 Litros",
        descripcion: "Gaseosa tamaño familiar de 2.5 litros.",
        precio: "S/. 12.00",
        imagen: "/gaseosa_2_5l.png"
      },
      {
        nombre: "Agua San Luis",
        descripcion: "Agua de mesa purificada San Luis.",
        precio: "S/. 2.00",
        imagen: "/agua_san_luis.png"
      },
      {
        nombre: "Limonada Americana",
        descripcion: "Jarra de limonada refrescante hecha con limones frescos.",
        precio: "S/. 10.00",
        imagen: "/limonada_americana.png"
      },
      {
        nombre: "Limonada Frozen",
        descripcion: "Limonada frapeada ultra refrescante.",
        precio: "S/. 10.00",
        imagen: "/limonada_frozen.png"
      },
      {
        nombre: "Chicha Morada",
        descripcion: "Jarra de chicha morada tradicional preparada con maíz morado y frutas.",
        precio: "S/. 10.00",
        imagen: "/chicha_morada.png"
      }
    ]
  },
  {
    id: "bebidas-calientes",
    nombre: "BEBIDAS CALIENTES",
    items: [
      {
        nombre: "Té",
        precio: "S/. 2.00",
        imagen: "/te.png"
      },
      {
        nombre: "Anís",
        precio: "S/. 2.00",
        imagen: "/anis.png"
      },
      {
        nombre: "Manzanilla",
        precio: "S/. 2.00",
        imagen: "/manzanilla.png"
      },
      {
        nombre: "Café",
        precio: "S/. 2.00",
        imagen: "/cafe.png"
      }
    ]
  }
];
