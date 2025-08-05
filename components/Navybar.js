import Link from 'next/link'
import React from 'react'

export const Navybar = () => {
  return (
    <nav className='h-16 bg-purple-600  flex justify-between items-center px-16'>
        <div className='logo font-bold text-lg'>
            ShortyLInk
        </div>
        <ul className='flex justify-center gap-4 items-center'>
         <Link  href="/">   <li>Home</li></Link>
           <Link href="/about"> <li>About</li></Link>
           <Link href="/generate"> <li>Contact Us</li></Link>
           <Link href="/shorten"> <li>Shorten</li></Link>
             <li className='flex gap-3 text-neutral-100 px-4 py-1 bg-purple-500 rounded-lg '>
             <Link href="/generate"> <button>Try Now</button></Link></li>
             <li className='flex gap-3 text-neutral-100 px-4 py-1 bg-purple-500  rounded-lg'>
             <Link href="/github"> <button>GitHub</button></Link>
             </li>
        </ul>
    </nav>
  )
}
