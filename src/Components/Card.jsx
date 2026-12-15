import React, { useState } from 'react'
import product from '../json/products.json'
import { useNavigate } from 'react-router-dom'


const Card = (props) => {
    const [selectedColor, setSelectedColor] = useState(props.colors[0])
    const navigate = useNavigate()
  return (
    <div onClick={()=> {navigate(`/products/${props.id}?Color=${selectedColor.name}`)}}>
      <div className=' h-[60vh] w-full flex flex-col items-center bg-[#EDEDED] gap-3 max-sm:h-[40vh] max-sm:gap-2 '>
        <div className=' h-[60%] w-[60%] mt-[1vh]  flex justify-center items-center ' >
        <img className=' h-full w-full object-cover max-sm:h-[90%] ' src={selectedColor.image} alt="" />
        </div>
        <h1 className=' text-black text-[1.7vw] font-["Nothing-heading"] max-sm:text-[2vh] '>{props.title}</h1>
        <span className=' text-[1.2vw] font-["nothing-heading"] font-normal max-sm:text-[2vh] '>${props.price}</span>
        <div className=' w-full h-[5vh] flex items-center justify-center gap-4 '>
            {props.colors.map((color) => (
                <button key={props.id} onClick={(e)=>{e.stopPropagation(); setSelectedColor(color)}} style={{ backgroundColor: color.hex }} className={`w-6 h-6 rounded-full border max-sm:w-4 max-sm:h-4 ${ selectedColor.name === color.name? "ring-2 ring-black ring-offset-2": ""}`} />
            ))}
        </div>
      </div>
    </div>
  )
}

export default Card
