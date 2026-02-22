import React from 'react'

function Footer() {
  return (
    <div className='container-fluid bg-dark text-light mt-5 pt-4 pb-5'>
      <div className='row'>
        <div className='col-4'>
            <h3>Product Shop</h3>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem similique quis sequi cupiditate fugit necessitatibus impedit, debitis commodi eaque accusantium minima ipsa dolor quod ex eum asperiores temporibus veritatis corporis.</p>
        </div>
        <div className='col-4'>
            <h3>Link</h3>
            <ul>
                <li>Home</li>
                <li>Product</li>
                <li>About</li>
                <li>Contect</li>
            </ul>
        </div>
        <div className='col-4'>
            <h3>Contact Us</h3>
            <p>Email:......</p>
            <p>Phone:  </p>
        </div>
      </div>
    </div>
  )
}

export default Footer;
