import ProductCard from "./ProductCard";
import {productos} from '../helpers/api'
import './ProductCard.css'

function ItemListContainer (){
    return(
        <>
        <h2 className="services">Servicios</h2>
        <div className="product">
        {productos.map((opcion)=>(
        <ProductCard
        key= {opcion.id}
        anchorID={opcion.anchorID}
        title= {opcion.title}
        text= {opcion.text}
        item1= {opcion.item1}
        item2= {opcion.item2}
        item3= {opcion.item3}
        item4= {opcion.item4}
        item5= {opcion.item5}
        item6= {opcion.item6}
        item7= {opcion.item7}
        />
    ))}
    </div>
    </>
    )
}

export default ItemListContainer