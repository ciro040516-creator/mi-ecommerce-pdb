import CartWidget from './CartWidget'
import logoDB from '../assets/logoDB.png'
import './Navbar.css'

function Navbar (){
    return (
        <header className='navbar'>
            <img src={logoDB} alt="logoDB.png" />
            <nav>
                <a href="#">INICIO</a>
                <a href="#">PRESUPUESTOS</a>
                <a href="#">CONTACTO</a>
            </nav>

            <CartWidget />
        </header>
    )
}

export default Navbar