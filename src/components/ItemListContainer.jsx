import ItemList from './ItemList'
import {getService} from '../mock/asyncMock'
import {useState, useEffect} from 'react'

function ItemListContainer (){
const [service, setService]= useState([]);


useEffect(()=>{
getService().then((serv)=> setService(serv))
}, []);

console.log('ItemListContainer', service);

    return(
        <>
        <h2>Servicios</h2>
        
    <ItemList service={service} />
    
    </>
    )
}

export default ItemListContainer
