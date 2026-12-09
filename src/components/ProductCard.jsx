import './ProductCard.css'

function ProductCard(props){
    return(
    <div id={props.anchorID} className="card-product">
    <h3>{props.title}</h3>
    <p>{props.text}</p>
    <p>✔{props.item1}</p>
    <p>✔{props.item2}</p>
    <p>✔{props.item3}</p>
    <p>✔{props.item4}</p>
    <p>✔{props.item5}</p>
    <p>✔{props.item6}</p>
    <p>✔{props.item7}</p>
    </div>
    )
}

export default ProductCard