import React, { useState } from 'react'
import Header from '../Components/Header'
import product from '../json/products.json'
import Card from '../Components/Card'
import { useNavigate } from 'react-router-dom'

const Audio = () => {
    var [selectProducts, setProducts] = useState("All")
    const navigate = useNavigate()
  return (
    <div className=' flex flex-col items-center  '>
      {/* <Header/> */}
      <div>
        <div >{}</div>
        <div><p onClick={()=>{navigate(`/collection/phones`)}}>Phones</p></div>
      </div>
      <div className=' min-h-[40vh] w-full grid grid-cols-3 gap-1 mt-[20vh] max-sm:grid-cols-2 ' >
        {product.map((product) => (
          <Card title={product.name} brand={product.brand} id={product.id} price={product.price} img={product.image} colors={product.colors} />
        ))}
      </div>
    </div>
  )
}

export default Audio
