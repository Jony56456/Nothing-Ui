import React from 'react'
import product from '../json/products.json'
import Card from '../Components/Card'

const Headphones = () => {
    const productFilter = product.filter(items =>
        items.category === "Headphones"
    )
  return (
    <div className='  '>
      <div className=' min-h-[40vh] w-full grid grid-cols-3 gap-1 mt-[20vh] '>
        {productFilter.map((item)=>(
            <Card title={item.name} brand={item.brand} id={item.id} price={item.price} img={item.image} colors={item.colors} />
        ))}
      </div>
    </div>
  )
}

export default Headphones
