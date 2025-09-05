import { createContext, useContext, useState } from "react";

const Addtocard = createContext()
 export   const  Cardprovidr =({children})=>{
    const [cartItems,setCartItems]=useState([])
    const addtocart=(item)=>{
setCartItems([...cartItems,item])
    }
const removecart=(item)=>{
setCartItems(cartItems.filter((i)=>i!==item))
}

return(



    <Addtocard.Provider value={{cartItems,addtocart,removecart}}>
        {children}
    </Addtocard.Provider>
)
}
export const useCart=()=>{
    return useContext(Addtocard)
}