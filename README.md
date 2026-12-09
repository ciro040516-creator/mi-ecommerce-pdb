## Nombre E-commerce : Proyectos Di&Bere 

Página enfocada en el desarrollo de sitios web e-commerce y creación de micro-aplicaciones que podrán ser usadas en tareas diarias. 

## 🛠️ Stack Tecnológico

* **Core:** React + Vite
* **Lenguaje:** JavaScript
* **Enrutamiento:** React Router DOM

## ⚙️ Instalación y Configuración

**Clona el repositorio:**
   ```bash
   git clone https://github.com/ciro040516-creator/mi-ecommerce-pdb.git
   ```

**Instala las dependencias:**
   ```bash
   npm install
   ```
**Inicia el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

## 📜 Scripts Disponibles

* `npm run dev`: Levanta el entorno de desarrollo con Hot Module Replacement (HMR).
* `npm run build`: Compila y empaqueta la aplicación para producción en la carpeta `dist/`.
* `npm run preview`: Sirve localmente la build de producción para hacer pruebas previas al despliegue.
* `npm run lint`: Ejecuta ESLint para revisar problemas de sintaxis o estilo.

## 📁 Estructura del Proyecto

```text
src/  
├── assets/         
├── components/
├── public/          
├── node_modules     
└── .gitignore      
├── eslint.config.js 
└── index.html
├── package-lock.json
└── package.json
├── README.md 
└── vite.config.js
```
## 📁 Components:

* **Navbar:** Barra de navegación superior que contiene el logo, los enlaces a las categorías principales y el acceso al carrito.
* **CartWidget:** Icono del carrito de compras ubicado en la barra de navegación, acompañado de un indicador numérico con la cantidad de productos agregados.
* **SeccionText:**Componente reutilizable destinado a mostrar títulos, subtítulos o mensajes informativos destacados en distintas secciones de la página que puede modificarse con el objetivo de generar una pagina con un mejor visual.
* **ProductCard:**Tarjeta individual que presenta la información resumida de un producto (imagen, nombre, precio). Falta agregar el botón para ver su detalle y/o agregarlo al carrito.
* **ItemListContainer:** Contenedor principal encargado de gestionar el estado, obtener el listado de productos/servicios disponibles y renderizar las tarjetas (ProductCard) en el catálogo.
* **Footer:** Pie de página con información adicional del comercio, enlaces secundarios, redes sociales y derechos de autor.  

## 📁 Helpers:

* **Api:** Seccion que contiene datos trabajados con el props.


