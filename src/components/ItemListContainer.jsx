import ItemList from './ItemList'
import {getProduct} from '../mock/asyncMock'
import {useState, useEffect} from 'react'

function ItemListContainer (){
const [product, setProduct]= useState([]);


useEffect(()=>{
getProduct().then((prod)=> setProduct(prod))
}, []);

console.log('ItemListContainer', product);

    return(
        <>
        <h2 className='fs-2 text-white text-center titleGrand'>Servicios</h2>
        
    <ItemList data={product} />
    
    </>
    )
}

export default ItemListContainer
