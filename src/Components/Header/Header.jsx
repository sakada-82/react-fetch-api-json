import React from 'react'
import { Link } from 'react-router-dom';
import "bootstrap/dist/css/bootstrap.min.css";
import { FaShoppingCart } from "react-icons/fa";
import "./Header.css";
import Slide from '../Slide/Slide';



function Header({countcart}) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">Home</Link>

          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarScroll">
            <ul className="navbar-nav ms-auto my-2 my-lg-0 navbar-nav-scroll ">
              <li className="nav-item ">
                <Link className="nav-link active " aria-current="page" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/products">Product</Link>

              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>

              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact Us</Link>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
              <button className="btn btn-outline-success me-2" type="submit">Search</button>
            </form>
            <Link className='btn btn-outline-success position-relative' to="/cart">
              <FaShoppingCart />{countcart >0 && (
                <span className='position-absolute top-0 start-100 translate-middle badge bg-danger rounded-circle'>
                  {countcart}
                  <span className='visually-hidden'>unread message</span>
                </span>
                
              )}
            </Link>
          </div>
        </div>
      </nav>
      <Slide />
      
    </div>

  )
}

export default Header;
