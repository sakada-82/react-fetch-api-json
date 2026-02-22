import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';

function ProductDetailPage() {
    const {id}=useParams();
    const [Product,SetProduct]=useState([]);

    useEffect(()=>{
        fetch(`http://localhost:3000/products/${id}`)
            .then(res=>res.json())
            .then(datas=>{
                SetProduct(datas)
            })
    },[id])
  return (
    <div className='row'>
        <div className='col-6'>
            <img src={Product.image} alt="" style={{maxHeight:"400px",objectFit:"contain"}} />
        </div>
        <div className='col-6'>
            <h3>{Product.name}</h3>
            <h2>{Product.price}</h2>
            {/* <p>{Product.description}</p> */}
            <Link className="btn btn-success" to={"/products"}>Back</Link>
        </div>
    </div>
  )
}

export default ProductDetailPage;
