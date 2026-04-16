import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Navbar from './components/Navbar'

function App() {
  const [cart, setCart] = useState([])

  return (
  <BrowserRouter>
    <Navbar cartCount = {cart.length}/>
    
    <Routes>
      <Route path='/' element={<Home cart={cart} setCart={setCart} />}></Route>
      <Route path='/cart' element={<Cart cart={cart} setCart={setCart} />}></Route>
    </Routes>
  </BrowserRouter>
  )
}

export default App
