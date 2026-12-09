import CartWidget from './CartWidget'
import logoDB from '../assets/logoDB.png'
import './Navbar.css'

function Navbar (){
    return (
        <header className='navbar'>
            <img src={logoDB} alt="logoDB.png" />
            <nav>
            <a href="#inicio">INICIO</a>
            <details>
            <summary>SERVICIOS</summary>
            <ul className="submenu">
          <li><a href="#landingpage">Landing Page</a></li>
          <li><a href="#sitioweb">Sitio Web Básico</a></li>
          <li><a href="#corporativo">Sitio Web Corporativo</a></li>
          <li><a href="#prototipos">Apps/Prototipos</a></li>
            </ul>
            </details>
            <a href="#contact">CONTACTO</a>
            </nav>

            <CartWidget />
        </header>
    )
}

export default Navbar