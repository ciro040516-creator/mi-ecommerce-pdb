# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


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

