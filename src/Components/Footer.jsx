import React from 'react'

const Footer = () => {
  return (
    <div>
      <div className=' h-screen w-full bg-black flex flex-col justify-end items-center gap-[1vh] py-[1vh] max-sm:h-[80vh] max-sm:justify-between '>
            <div className=' h-[40%] w-[20%]  text-[2vw] flex- flex-col items-center text-white text-center font-["Nothing"] max-sm:w-[80%] max-sm:mt-[5vh] max-sm:he-[40vh] max-sm:text-[4vh] '>
                <h1><a href="#">About</a></h1>
                <h1><a href="#">Nothing OS 5.0</a></h1>
                <h1><a href="#">Community</a></h1>
                <h1><a href="#">Playground</a></h1>
                <h1><a href="#">Offers</a></h1>
            </div>
            <div className=' w-full h-[5%] flex font-["Nothing-heading"] text-[0.7vw] text-white/60 max-sm:h-[25vh] '>
                <div className=' h-full w-1/2 flex gap-[1vw] items-center px-[1vw] max-sm:flex-col  max-sm:items-start max-sm:px-[5vw]  max-sm:text-[2.3vh] '>
                <h1><a href="#">ACCOUNT</a></h1>
                <h1><a href="#">CONTACT</a></h1>
                <h1><a href="#">CAREERS</a></h1>
                <h1><a href="#">LEGAL</a></h1>
                </div>
                <div className=' h-full w-1/2 flex gap-[1vw] items-center justify-end px-[1vw] max-sm:flex-col max-sm:items-end  max-sm:justify-start max-sm:px-[5vw] max-sm:text-[2.3vh] '>
                <h1><a href="#">INSTAGRAM</a></h1>
                <h1><a href="#">YOUTUBE</a></h1>
                <h1><a href="#">X</a></h1>
                <h1><a href="#">TIKTOK</a></h1>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer
