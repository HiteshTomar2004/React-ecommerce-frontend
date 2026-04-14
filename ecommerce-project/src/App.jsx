import { Routes,Route } from 'react-router'
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/Checkout/CheckoutPage'
import { OrdersPage } from './pages/orders/OrdersPage'
import { TrackingPage } from './pages/tracking/TrackingPage'
import  axios from 'axios' 
import { useEffect, useState } from 'react'
import './App.css'



function App() {

  const[cart, setCart] = useState([]);
  
  const loadCartData = async ()=>{
      const response = await axios.get('/api/cart-items?expand=product');//  http://localhost:3000 can be configured in vite-config.js //Added expand=? url parameter to access product details which was configured in backend
        setCart(response.data);
    }

    useEffect(()=>{
    loadCartData();
  },[]);

  return (
    <>
      <Routes>
        <Route index element={
          <HomePage 
            cart = {cart}
            setCart = {setCart}
            loadCartData = {loadCartData}
          />} 
        />
        <Route path="checkout" element ={
          <CheckoutPage 
            cart = {cart}
            setCart = {setCart}
            loadCartData = {loadCartData}
          />} 
        />
        <Route path="orders" element ={
          <OrdersPage
            cart = {cart}  
            />} 
          />
        <Route path="tracking" element ={<TrackingPage />} />
      </Routes>
    </>
  )
}

export default App
