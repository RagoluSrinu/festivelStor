import React from 'react'
import { homedata } from './Homepagedata'
import { Link } from 'react-router-dom'
const Body = () => {
  return (
    <>
    <div id='background'>
   <div className="pagesestion">
    {
    homedata.map((item)=>{
        
        return(
           <div>
            <div className="pageimg">
                <Link to={`/product/${item.id}`}>
                 <img src={item.image} alt='img not found' height={150}></img>
                 </Link>
            </div>
            <div className="promodel">
                <h2>Product:{item.product}</h2>
                <h2>off:{item.of}</h2>
                <h2>Price:{item.price}</h2>
               
               
            </div>
            </div>
        )
    })
   }
   </div>
    </div>
    
    </>
  )
}

export default Body
