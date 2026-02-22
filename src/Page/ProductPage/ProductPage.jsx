import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function ProductPage({addtocart}) {
    const [product,SetProduct]=useState([]);
    const [islaoding,SetIslaoding]=useState(true);

    useEffect (()=>{
        fetch("http://localhost:3000/products")
            .then(res=>res.json())
            .then(datas=>{
                SetProduct(datas)
                SetIslaoding(false)
            })
    },[])
    if(islaoding){
        return <h4 className='text'>Laoding...</h4>
    }
  return (
    <div className='container'>
        <h3>
            All Products
        </h3>
        <div className='row g-3'>
            {product.map(pro=>(
                <div className='col-3' key={pro.id}>
                    <div className='card'>
                        <div className='card-body'>
                            <img src={pro.image} alt="" style={{height:"280px",width:"250px"}} />
                        </div>
                        <div className=' card-footer'>
                            <p>{pro.name.substring(0,30)}...</p>
                            <p>{pro.price}</p>
                            <Link className='btn btn-outline-success ms-2' to={`/products/${pro.id}`}>View product</Link>
                            <button className='btn btn-outline-primary ms-3' onClick={()=>addtocart(pro)}>Buy</button>
                        </div>
                    </div>
                </div>
            ))}
            
        </div>
      
    </div>
  )
}

export default ProductPage;
