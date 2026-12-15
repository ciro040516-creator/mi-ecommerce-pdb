import Item from "./Item"

const ItemList = ({data})=>{
    return(
    <div className="d-flex justify-content-around align-items-center flex-wrap gap-4 m-1">
    {data.map((prod)=> <Item key={prod.id} prod={prod}/>)}

    </div>
    )
}

export default ItemList
