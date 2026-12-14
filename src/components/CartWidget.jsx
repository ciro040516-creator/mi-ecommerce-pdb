import '../App.css'
import { FiShoppingCart } from "react-icons/fi";

function CartWidget ({className}){
    return (
        <div className={className}>
            <FiShoppingCart />
            <span>0</span>
        </div>
    )
}

export default CartWidget