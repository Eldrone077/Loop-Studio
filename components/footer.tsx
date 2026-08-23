import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const footer = () => {
  return (
    <div className='flex flex-col gap-3 items-center justify-center py-12 '>
        <div>
            <Image src ={"/images/logo.svg"} alt = 'logo' width={200} height={50}/>
        </div>

        <div>
            <nav className='flex flex-col gap-3 py-3 font-alata text-xl text-center'>
                <Link href="/">About</Link>
                <Link href="/">Careers</Link>
                <Link href="/">Events</Link>
                <Link href="/">Products</Link>
                <Link href="/">Support</Link>
            </nav>
        </div>

        <div className='flex gap-5 py-5'>
            <Image src={"/images/icon-facebook.svg"} alt='facebook' width={35} height={35}/>
            <Image src={"/images/icon-twitter.svg"} alt='facebook' width={35} height={35}/>
            <Image src={"/images/icon-pinterest.svg"} alt='facebook' width={35} height={35}/>
            <Image src={"/images/icon-instagram.svg"} alt='facebook' width={35} height={35}/>
        </div>


    </div>
  )
}

export default footer