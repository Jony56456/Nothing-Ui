import React from 'react'

const Earbuds = ({product, color}) => {
  return (
    <div>
      <h1>{product.name}</h1>
      <p>{color.name}</p>
    </div>
  )
}

export default Earbuds
