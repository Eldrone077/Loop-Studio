import React from 'react'
import Image from 'next/image'
const creation = () => {
  return (
    <>

    <div className='py-6'>
        <h1 
            className='
            text-black 
            flex 
            items-center 
            justify-center 
            text-center 
            text-3xl 
            tracking-wider 
            font-josefin_sans 
            font-thin'
            >OUR CREATION
        </h1>
    </div>

    <div className='w-auto h-auto flex flex-col gap-5 px-2.5'>
      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-deep-earth.jpg"} 
          alt='deep earth'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>DEEP <br /> EARTH</h2>
      </div>
      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-night-arcade.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>NIGHT <br /> ARCADE</h2>
      </div>
        
      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-soccer-team.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight flex text-center'>SOCCER <br /> TEAM VR</h2>
      </div>

      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-grid.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>THE <br /> GRID</h2>
      </div>

      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-from-above.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>FROM UP <br /> ABOVE VR</h2>
      </div>

      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-pocket-borealis.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>POCKET <br /> BOREALIS</h2>
      </div>

      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-curiosity.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>THE <br /> CURIOSITY</h2>
      </div>

      <div className='relative w-100 h-35'>
        <Image 
          src={"/images/image-fisheye.jpg"}
          alt='night arcade'
          width={200}
          height={100}
          className='w-100 h-35'
        />
        <h2 className='text-white absolute font-josefin_sans font-thin text-2xl bottom-4 left-4 leading-tight'>MAKE IT <br /> FISH EYES</h2>
      </div>

      <div className='flex items-center justify-center py-3'>
        <button 
          className='
          border-2 
          border-black 
          w-30
          h-auto
          text-black
          tracking-widest
          font-josefin_sans
          text-xl'
          >SEE ALL
        </button>
      </div>
      
    </div>



    </>
  )
}

export default creation