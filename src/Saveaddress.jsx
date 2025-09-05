import React, { useEffect, useState } from 'react'



const Saveaddress = () => {
     const[username,setUsername]=useState("")
    const[usernum,setUsernum]=useState("")
    const[userpin,setUserpin]=useState("")
    const[userstate,setUserstate]=useState("")
    const[usercity,setUsercity]=useState("")
    const[userbuild,setUserbuild]=useState("")
    const[userroad,setUserroad]=useState("")
       
   
    useEffect(()=>{
        
    
   
        let namerequired=document.getElementById("namerequired");
    let numrequired=document.getElementById("numrequired"); 
    let pincodrequired=document.getElementById("pincodrequired");
    let staterequired=document.getElementById("staterequired");
    let cityrequired=document.getElementById("cityrequired");
    let buildingrequired=document.getElementById("buildingrequired");
    let roadnamerequired=document.getElementById("roadnamerequired");
    

        document.getElementById("homebut").addEventListener("click",function(e){
            e.preventDefault()
            document.getElementById("homebut").style.backgroundColor="orange"
             document.getElementById("workbut").style.backgroundColor="white"
        })
        document.getElementById("workbut").addEventListener("click",function(f){
            f.preventDefault()
            document.getElementById("workbut").style.backgroundColor="orange"
            document.getElementById("homebut").style.backgroundColor="white"
        })
       
document.getElementById("savedata").addEventListener('click',function(d){
     d.preventDefault();
    
        let name=document.getElementById("name")
        let num=document.getElementById("num")
let pincod=document.getElementById("pincod")
let state=document.getElementById("state")
let city=document.getElementById("city")
let building=document.getElementById("building")
let roadname=document.getElementById("roadname")
    
if(0<name.value.length){
    setUsername(name.value)
    if(10==num.value.length){
        setUsernum(num.value)
        if(5==pincod.value.length){
            setUserpin(pincod.value)
if(3<state.value.length){
    setUserstate(state.value)
if(2<city.value.length){
    setUsercity(city.value)
    if(0<building.value.length){
        setUserbuild(building.value)
        if(2<roadname.value.length){
            setUserroad(roadname.value)
            console.log(username)
document.getElementById("addaddress").style.display="none"
document.getElementById("addresspage").style.display="block"
        }else{
            roadnamerequired.style.display="block"
        }
    }else{
        buildingrequired.style.display="block"
    }

}else{
    cityrequired.style.display="block"
}
}else{
    staterequired.style.display="block"
}
        }else{
            pincodrequired.style.display="block"
        }

    }else{
        numrequired.style.display="block"
    }

}else{
    namerequired.style.display="block"
}
    
   
})
document.getElementById("addnew").addEventListener("click",function(g){
g.preventDefault();
document.getElementById("addresspage").style.display="none"
   
document.getElementById("addaddress").style.display="block"
})

    },[])
  return (
    <>
    <div className="addresspage" id='addresspage' style={{display:"none"}}>
    <div className="addnew" id='addnew'>
        <h2><i class="fa-solid fa-plus"></i>Add New</h2>
    </div>
    <div className="saved">
        <h3><i class="fa-solid fa-house"></i>{username}</h3>
        <p>{userstate},{usercity},{userpin},{userbuild}</p>
        <p>{userroad},</p>
        <p>{username},{usernum}</p>
    </div>
   
    
    </div>
    <div className="addaddress" id='addaddress'>
        <h1><i class="fa-solid fa-location-dot"></i>SAVE ADDRESS</h1>
        <input type='text' id='name' placeholder='Full Name(Required)*'></input><br></br><span style={{display:"none"}} id='namerequired'>Please Enter Full-Name *</span><br></br><br></br>
        <input type='number' id='num' placeholder='Phone number (required)*'></input><br></br><span style={{display:"none"}} id='numrequired'>Please Enter Num</span><br></br><br></br>
        <input  type='number' id='pincod' placeholder='Pin Code (required)*' ></input><br></br><span style={{display:"none"}} id='pincodrequired'>Please Enter Pin-Code</span><br></br><br></br>
        <input type='text' id='state' placeholder='State (required)*'></input><br></br><span style={{display:"none"}} id='staterequired'>Please Enter Our State</span><br></br><br></br>
        <input type='text' id='city' placeholder='City (required)*'></input><br></br><span style={{display:"none"}} id='cityrequired'>Plese Enter City</span><br></br><br></br>
        <input type='text' id='building' placeholder='Hous No , Building Name (required)*'></input><br></br><span style={{display:"none"}} id='buildingrequired'>Enter Details</span><br></br><br></br>
        <input type='text' id='roadname' placeholder='Road name , Area , colony (required)*'></input><br></br><span style={{display:"none"}} id='roadnamerequired'>Enter Road details</span><br></br><br></br>
        <div className="typeofaddress">
            <h3 id='homebut'><i class="fa-solid fa-house"></i>HOME</h3>
            <h3 id='workbut'><i class="fa-solid fa-building"></i>WORK</h3>
        </div>
        <h2 id='savedata'>SAVE ADDRESS</h2>
    </div>
    
    </>
  )
}

export default Saveaddress
