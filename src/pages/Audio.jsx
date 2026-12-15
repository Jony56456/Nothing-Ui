import React, { useState } from 'react'
import Header from '../Components/Header'
import product from '../json/products.json'
import Card from '../Components/Card'
import { useNavigate } from 'react-router-dom'
import LayoutPages from '../Components/LayoutPages'
import { Link } from 'react-router-dom'
import Dots from '../Components/Dots'

const Audio = () => {
    var [selectProducts, setProducts] = useState("All")
    const navigate = useNavigate()
    const audioProducts = product.filter(item => 
      item.category === "Earbuds" || item.category === "Headphones"
    )
  return (
    
    <div className=' h-full w-full  flex flex-col items-center bg-[#F4F4F4]  '>
      
      <Header/>
      <div className=" h-full w-full flex flex-col  " >
      <Dots/>
      <div className=' w-[98vw] mt-[4vw] h-[30vh] flex flex-col items-center justify-between '>
          <h1 className=' mt-[5.5vw] font-["Nothing"] uppercase text-[2.5vw] '>Audio</h1>
        <div className='h-[5vh] px-[1vw] w-full flex '>
           <div className=' uppercase flex gap-4 h-full w-[75%] items-center '>
            <Link to="/collection/shop-all">All</Link>
            <Link className=' underline font-bold underline-offset-4 '>Audio</Link>
            <Link to="/collection/earbuds">Earbuds</Link>
            <Link to="/collection/phones">Phones</Link>
            <Link to="/collection/cmf">CMF</Link>
            <Link to="/collection/speakers">Speakers</Link>
           </div>
          <div></div>
        </div>
      </div>
      <div className=' min-h-[40vh] w-full grid grid-cols-3 gap-1  max-sm:grid-cols-2 ' >
        {audioProducts.map((product) => (
          <Card title={product.name} brand={product.brand} id={product.id} price={product.price} img={product.image} colors={product.colors} />
        ))}
      </div>
      </div>
    </div>
  )
}

export default Audio
