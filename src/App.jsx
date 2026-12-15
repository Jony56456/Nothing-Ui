import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Audio from './pages/Audio'
import Earbuds from './pages/Earbuds'
import SingleProduct from './pages/SingleProduct'
import Headphones from './pages/Headphones'
import AISalesman from './Components/AISalesman/AISalesman'
import Phones from './pages/Phones'
import AllProducts from './pages/AllProducts'




const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/collection/shop-all' element={<AllProducts/>} />
        <Route path='/collection/audio' element={<Audio/>} />
        <Route path='/collection/earbuds' element={<Earbuds/>} />
        <Route path='/collection/phones' element={<Phones/>} />
        <Route path='/products/:id' element={<SingleProduct/>} />
        <Route path='/collection/headphones' element={<Headphones/>} />
        <Route path='/salesman' element={<AISalesman />} />
        
      </Routes>
    </div>
  )
}

export default App
