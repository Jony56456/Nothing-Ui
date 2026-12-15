import React from 'react'
import Header from '../Components/Header'
import Card from '../Components/Card'
import product from '../json/products.json'

const Earbuds = () => {
    const filterproduct = product.filter(product => 
        product.category === 'Earbuds'
    )
  return (
    <div className=' flex flex-col items-center '>
      <Header/>
      <div className=' min-h-[40vh] w-full grid grid-cols-3 gap-1 mt-[20vh '>
        {filterproduct.map((product)=> (
          <Card  title={product.name} brand={product.brand} id={product.id} price={product.price} img={product.image} colors={product.colors} />
        ))}
      </div>
    </div>
  )
}

export default Earbuds
