import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Components/Header/Header'
import HomePage from './Page/HomePage/HomePage'
import Footer from './Components/Footer/Footer'
import ProductPage from './Page/ProductPage/ProductPage'
import ProductDetailPage from './Page/ProductDetailPage/ProductDetailPage'
import CartPage from './Page/Cart/CartPage'

function App() {
  const [cart,setCart]=useState([]);
  
const addtocart=(products)=>{
  setCart([...cart,products])
};
const removecart=(index)=>{
  const newcart=[...cart];
  newcart.splice(index,1);
  setCart(newcart);
}
  return (
    <BrowserRouter>
      <Header countcart={cart.length}/>

      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/products' element={<ProductPage addtocart={addtocart}/>}/>
        <Route path='/products/:id' element={<ProductDetailPage/>}/>
        <Route path='/cart' element={<CartPage cart={cart} removecart={removecart}/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App;
