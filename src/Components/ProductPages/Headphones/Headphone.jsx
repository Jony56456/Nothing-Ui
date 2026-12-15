import React from 'react'
import MainDiv from './components/MainDiv'


const Headphone = ({ product, color, specification }) => {
  return (
    <div>
      <h1></h1>
      <MainDiv productName={product} color={color} specification={specification}/>
    </div>
  )
}

export default Headphone
