import './ProductCard.css'

function ProductCard(props){
    return(
    <div className="card-product">
    <h3>{props.title}</h3>
    <p>{props.text}</p>
    <li>{props.item1}</li>
    <li>{props.item2}</li>
    <li>{props.item3}</li>
    <li>{props.item4}</li>
    <li>{props.item5}</li>
    <li>{props.item6}</li>
    <li>{props.item7}</li>
    </div>
    )
}

export default ProductCard