import React from 'react'
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <div className='container'>
        <h4>All Product</h4>
        <div className='row'>
            <div className='col-3'>
                <div className='card rounded-0'>
                    <div className='card-body p-0'>
                        <img className='w-100' src="https://i.pinimg.com/1200x/9e/a6/5d/9ea65d76c4ad94fe5aff1a743ff063da.jpg" alt="" />
                    </div>
                    <div className='card-footer'>
                        <h5 className='text-center'>T-Shirt</h5>
                        <p className='fw-bold text-center'>5.00$</p>
                        <Link className='btn btn-outline-success'>Buy now</Link>
                        <Link className='btn btn-outline-success ms-2'>View product</Link>
                    </div>
                </div>
            </div>
            <div className='col-3'>
                <div className='card rounded-0'>
                    <div className='card-body p-0'>
                        <img className='w-100' src="https://i.pinimg.com/1200x/9e/a6/5d/9ea65d76c4ad94fe5aff1a743ff063da.jpg" alt="" />
                    </div>
                    <div className='card-footer'>
                        <h5 className='text-center'>T-Shirt</h5>
                        <p className='fw-bold text-center'>5.00$</p>
                        <Link className='btn btn-outline-success'>Buy now</Link>
                        <Link className='btn btn-outline-success ms-2'>View product</Link>
                    </div>
                </div>
            </div>
            <div className='col-3'>
                <div className='card rounded-0'>
                    <div className='card-body p-0'>
                        <img className='w-100' src="https://i.pinimg.com/1200x/9e/a6/5d/9ea65d76c4ad94fe5aff1a743ff063da.jpg" alt="" />
                    </div>
                    <div className='card-footer'>
                        <h5 className='text-center'>T-Shirt</h5>
                        <p className='fw-bold text-center'>5.00$</p>
                        <Link className='btn btn-outline-success'>Buy now</Link>
                        <Link className='btn btn-outline-success ms-2'>View product</Link>
                    </div>
                </div>
            </div>
            <div className='col-3'>
                <div className='card rounded-0'>
                    <div className='card-body p-0'>
                        <img className='w-100' src="https://i.pinimg.com/1200x/9e/a6/5d/9ea65d76c4ad94fe5aff1a743ff063da.jpg" alt="" />
                    </div>
                    <div className='card-footer'>
                        <h5 className='text-center'>T-Shirt</h5>
                        <p className='fw-bold text-center'>5.00$</p>
                        <Link className='btn btn-outline-success'>Buy now</Link>
                        <Link className='btn btn-outline-success ms-2'>View product</Link>
                    </div>
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default HomePage;
