const productos = [
    {id: 1,
    img:"https://picsum.photos/200",
    category:"diseño web",
    stock:"10",
    title:"Landing Page",
    description:"Diseñamos tu sitio web de una página con secciones de inicio, servicios y contacto.",
    price: "Precio: $20.000"
},
    {id: 2, 
    img:"https://picsum.photos/200",
    category:"diseño web",
    stock:"10",
    title:"Sitios Web Básicos",
    description:"Diseñamos tu sitio web hasta 4 páginas internas (ej: inicio, quiénes somos, servicios y contacto).",
    price: "Precio: $25.000"
},
    {id: 3,
    img:"https://picsum.photos/200",
    category:"diseño web",
    stock:"10",
    title:"Sitios Corporativos", 
    description:"Diseñamos tu sitio web empresarial de hasta 6 páginas internas.",
    price: "Precio: $30.000"
    },

    {id: 4,
    img:"https://picsum.photos/200",
    category:"diseño web",
    stock:"10",
    title:"App/Prototipos", 
    description:"Nos enfocamos en el diseño de app/prototipos de uso laboral, estudio o investigación con el fin de generar una mejor calidad a las actividades diarias", item1:"Servicio en proceso de desarrollo.",
    price:"Precio: Según idea a desarrollar"
},
    {id: 5,
    img:"https://picsum.photos/200",
    category:"diseño grafico",
    stock:"10",
    title:"Diseño Gráfico", 
    description:"Nuestro paquete incluye diseño de logo, colores personalizado, flyers, tarjetas de presentación, brochure",
    price:"Precio: $15.000"
}
]

export const getService = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(productos);
    }, 500);
  });
};