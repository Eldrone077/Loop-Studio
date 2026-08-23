import React from 'react'
import Image from 'next/image'


const interactivesection = () => {
  return (
    <>
    <div className='bg-white border-2 w-auto h-auto m-0 p-0'>
        <Image
            src={"/images/image-interactive.jpg"}
            alt = "VR"
            width={300}
            height={150}
            className='w-90 h-70'
        />
    </div>

    <div>
        <h1 className='
            text-gray-900
            flex 
            items-center 
            justify-center 
            font-josefin_sans 
            text-3xl 
            text-center
            tracking-wider
            font-thin'
            >THE LEADER IN INTERACTIVE VR 
        </h1>
    </div>

    <div className='flex items-center justify-center text-center'>
        <p className='font-alata text-[16px] text-gray-400 px-10 '>Founded in 2011, Loopstudios has been producing 
            world-class virtual reality projects for
            some of the best companies around the globe. 
            Our award-winning creations have transformed 
            businesses through digital experiences that 
            bind their brands
        </p>
    </div>

    </>
  )
}

export default interactivesection