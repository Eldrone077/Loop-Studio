"use client"
import Link from 'next/link'
import { CiMenuBurger } from "react-icons/ci";
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Image from "next/image"
import styled from 'styled-components';
import { IoClose } from 'react-icons/io5';

const Navbar = () => {

   
    const[isOpen, setIsOpen] = useState(false)
    const pathname = usePathname()

    const toogleMenu = () =>{
        setIsOpen((prev) => !prev)

    }

    useEffect(() => {
        setIsOpen(false)
    }, [pathname])


  return (
    <>
    {/* desktop nav*/}
    <div className='hidden sm:block'>
        <nav className='flex justify-center items-center gap-3 text-white'>
            <Link href="/">About</Link>
            <Link href="/">Careers</Link>
            <Link href="/">Events</Link>
            <Link href="/">Products</Link>
            <Link href="/">Support</Link>
        </nav>
    </div>

    {/* mobile nav*/}

    <div className='sm:hidden absolute top-0 left-0 w-full z-10'>
        <div className='flex justify-between items-center px-7 py-9 relative z-20'>
            <Image src ={"/images/logo.svg"} alt = 'logo' width={200} height={50}/>
            <button onClick={toogleMenu}>
                {isOpen ? (
                    <IoClose className='text-4xl text-white' />
                ) : (
                    <CiMenuBurger className='text-4xl text-white' /> 
                )}
            </button>
        </div>

        {isOpen &&(
            <div className='bg-black absolute top-0 left-0 w-full h-screen z-10 pt-32 px-7'>
                <nav className='flex flex-col gap-6 font-josefin_sans text-3xl font-thin'>
                    <Link href="/">About</Link>
                    <Link href="/">Careers</Link>
                    <Link href="/">Events</Link>
                    <Link href="/">Products</Link>
                    <Link href="/">Support</Link>
                </nav>
            </div>
        )}


        <div className='pt-15'>
            <h1 className='flex items-center flex-col border-2 border-white font-thin text-[50px] p-6 leading-tight font-josefin_san text-left tracking-wide'>
                IMMERSIVE EXPERIENCE THAT DELIVERS
            </h1>
        </div>
        
        
    </div>

    </>
  )
}

export default Navbar