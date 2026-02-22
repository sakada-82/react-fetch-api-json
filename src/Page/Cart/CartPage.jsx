import React from 'react'

function CartPage({cart,removecart}) {
    if(cart.length===0){
        return <h2 className='text-center'>Cart is Empty</h2>
    }
    const total=cart.reduce((sum,item)=>sum+item.price,0)
  return (
    <div>
      <h3>Your Cart</h3>
      <table className='table table-bordered'>
        <thead className='text-danger'>
            <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Price</th>
                <th>Actoin</th>
            </tr>
        </thead>
        <tbody>
            {cart.map((item,index)=>(
                <tr key={index}>
                    <td>
                       <img src={item.image} alt="" width={"60px"}/>
                    </td>
                    <td className=''>{item.name}</td>
                    <td>{item.price}</td>
                    <td>
                        <button className='btn btn-outline-danger' onClick={()=>removecart(index)}>Remove</button>
                    </td>
                </tr>
            ))}
            <tr>

            </tr>
        </tbody>
      </table>
      <h4 className='text-primary text-end '>Total:{total.toFixed(2)}</h4>
    </div>
  )
}

export default CartPage;
