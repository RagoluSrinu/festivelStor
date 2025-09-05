import React from 'react'
import { homedata } from './Homepagedata'
import { Link, useParams } from 'react-router-dom'
import Headder from './Headder'
import { useCart } from './Addtocard'
const Singlepage = () => {
    const {id}=useParams()
    const{cartItems,addtocart}=useCart()
    const producte=homedata.find((i)=>i.id===id)
  return (
    <>
    <Headder />
    <div className="ind-page">
        <div className="ind-image">
           <img src={producte.image}></img>
        </div>
        <div className="ind-model">
            <h2>Product:{producte.product}</h2>
            <h3>Off{producte.of}</h3>
            
            <h3>price:{producte.price}</h3>
            
            <h3>Size:{producte.size}</h3>
            <h3>Get:{producte.get}</h3>
            <h3>review:{producte.statement}</h3>
            <div className="but">
                <div className="butone">
                    <button  onClick={()=>addtocart(producte)} id='addtocard'>ADD-CART</button>
                </div>
                
            </div>
            
        </div>
    </div>
    </>
  )
}

export default Singlepage
