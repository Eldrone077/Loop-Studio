import React from 'react'
import Image from 'next/image'


const Herosection = () => {
  return (
    <div className='relative w-full h-[100vh]'>
        <Image src={"/images/image-hero.jpg"} alt='hero image' fill priority className='object-cover object-center' />
    </div>
  )
}

export default Herosection