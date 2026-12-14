import Item from "./Item"

const ItemList = ({service})=>{
    return(
    <div className="d-flex justify-content-around align-items-center flex-wrap gap-4 m-1">
    {service.map((serv)=> <Item key={serv.id} serv={serv}/>)}

    </div>
    )
}

export default ItemList
