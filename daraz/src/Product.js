import React from 'react'

export default function Product() {
    let products =[{
        "name":"ACS Magnetic Water Stand",
        "price":"RS.800",
        "description":"⭐⭐ (2.0)",
        "image":"https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif"
    }, 
    {
        "name":"Premium Super Soft Carpet ",
        "price":"RS.1299",
        "description":"⭐⭐⭐½ (3.5)",
        "image":"https://img.drz.lazcdn.com/static/np/p/7d4e6d613b78f2d88335f44eb2175de7.jpg_400x400q80.jpg_.avif"
    },
    {
        "name":"100% Quality Wireless Headphones ",
        "price":"RS. 506",
        "description":"⭐⭐⭐⭐½ (4.5)",
        "image":"https://img.drz.lazcdn.com/g/kf/Sd451719fcd924e1ba68dbe57aa4406dd2.jpg_400x400q80.jpg_.avif"
    },
    {
        "name":"NEW Unisex Winter Fleece Tactical Cap ",
        "price":"RS.99",
        "description":"⭐⭐⭐⭐ (4.0)",
        "image":"https://img.drz.lazcdn.com/static/np/p/cd33dba366e8439bb689b0c7238fda2d.jpg_400x400q80.jpg_.avif"
    },
    {
        "name":"Universal Mobile Holder for Bikes ",
        "price":"RS.336",
        "description":"⭐⭐½ (2.5)",
        "image":"https://img.drz.lazcdn.com/static/np/p/ead560455a217deddfd39283d1b5c0c5.jpg_400x400q80.jpg_.avif"
    },
    {
        "name":"Computer Gaming Keyboard ",
        "price":"RS.1,245",
        "description":"⭐⭐⭐⭐⭐ (5.0)",
        "image":"https://img.drz.lazcdn.com/static/np/p/aadcc24ea7e5ca0132385e4dee08c36a.jpg_400x400q80.jpg_.avif"
    }]

  return (
    <div 
       style={{display:"flex",justifyContent:"space-evenly",margin:"10px" ,flexWrap:"wrap"}}>

       {products.map((product)=>(
            <div 
              style={{h1:{margin:"5px 0",textAlign:"center"},height:"500px", width:"400px",border:"2px solid black",margin:"10px",padding:"10px"}}>
                <img src={product.image}  style={{height:"60%",width:"100%",objectFit:"contain"}} />
                <h1>{product.name}</h1>
                <h3>{product.price}</h3>
                <p>{product.description}</p>
                
     </div>

        ))}      
    </div>
  )
}
