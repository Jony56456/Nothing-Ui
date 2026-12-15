
import React, { useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import products from '../json/products.json'

import HeadphonesPro from '../Components/ProductPages/HeadphonesPro/HeadphonesPro'
import Headphone from '../Components/ProductPages/Headphones/Headphone'
import Earbuds from '../Components/ProductPages/Earbuds'

const SingleProduct = () => {
  const { id } = useParams()
  console.log(id)
  const [searchParams, setSearchParams] = useSearchParams()

  const product = products.find(item => item.id === id)

  if (!product) return <h1>Product Not Found</h1>

  const colorName = searchParams.get('Color')
  const color = product.colors?.find(item => item.name === colorName) || product.colors?.[0]

  useEffect(() => {
    if (color && !colorName) {
      setSearchParams({ Color: color.name }, { replace: true })
    }
  }, [id, colorName])

  if (id === 'Headphones-(1)-Pro') {
    return <HeadphonesPro product={product} color={color} specification={product} />
  }

  if (id === 'Headphones-(1)') {
    return <Headphone product={product} color={color} specification={product} />
  }

  if (id === 'Ear-(3A)') {
    return <Earbuds product={product} color={color} />
  }

  return (
    <div>
      <img src={color?.image?.split(',')[0].trim().split(' ')[0]} alt={product.name} />
      <h1>{product.name}</h1>
      <h2>${product.price}</h2>
      <p>Color: {color?.name}</p>

      <select
        value={color?.name || ''}
        onChange={e => setSearchParams({ Color: e.target.value })}
      >
        {product.colors?.map(item => (
          <option key={item.name} value={item.name}>
            {item.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SingleProduct
