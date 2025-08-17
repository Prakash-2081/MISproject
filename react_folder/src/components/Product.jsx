import React,{useContext} from 'react'
import DisplayProduct from './DisplayProduct';
import style from '../style/Product.module.css'
import { useContextApi } from '../store/AllContext'

const Product = () => {
    const {item}=useContext(useContextApi);
    const realitem=item;
    return (
        <>

<div className={style.gridStyle}>
        {realitem.map((mappedItem)=>(
            
            <DisplayProduct mappedItem={mappedItem} key={mappedItem._id}  />
        ))}
        </div>
    </>
  )
}

export default Product