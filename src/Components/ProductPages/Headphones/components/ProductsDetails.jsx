import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const ProductsDetails = ({ product, Color, specification }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  console.log(product)
  return (
    <div>
      <div className=' fixed w-[32vw] h-[28vh] bg-white/70 p-3 bottom-[1vh] backdrop-blur-[30px] text-white left-[35vw] '>
        <div className=' flex  h-[62%] w-full  '>
            <div className=' w-[65%] h-[70%]  text-[2.5vh] font-["Nothing-heading"] uppercase  flex flex-col justify-between'>
                <h1 className=' text-black '>{product.name}</h1>
                <div className=' h-[35%] w-full flex flex-col gap-1 '>
                  <p className=' text-black font-["Geist-mono"] font-bold text-[1.1vh] '>{specification[0].first}</p>
                  <p className=' text-black text-[1.1vh] font-["Geist-mono"] font-bold '>{specification[1].second}</p>
                  <p className=' text-black text-[1.1vh] font-["Geist-mono"] font-bold '>{specification[2].third}</p>
                </div>
            </div>
            <div className=' w-[35%] h-full  '>
                <img className=' h-full ' src={Color.image} alt="" />
            </div>
        </div>
        <div className=' h-[37%] text-white bg-white flex flex-col gap-1 '>
            <div className=' h-1/2 w-full flex items-center justify-center rounded-[0.5vh] '>
              <select value={Color.name} onChange={(e) => navigate(`/products/${id}?Color=${e.target.value}`, { replace: true })} className='w-full text-center text-black'>
  {product.colors.map(item => <option key={item.name} value={item.name}>{item.name}</option>)}
</select>
            </div>
            <div className=' h-1/2 w-full bg-black flex cursor-pointer items-center justify-center rounded-[0.5vh] uppercase font-["Nothing"] '>${product.price} . Add to bag</div>
        </div>
      </div>
    </div>
  )
}

export default ProductsDetails
