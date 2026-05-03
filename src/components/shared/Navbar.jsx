import Image from 'next/image'
import React from 'react'
import NavLink from './NavLink'
import Avatar from '@/assets/user.png'


const Navbar = () => {
  return (
    <div className='  container mx-auto flex justify-between  gap-4 mt-6'>
     <div></div>
     <ul className='flex justify-between items-center text-gray-700 gap-4'>
     
      <li>
        <NavLink href="/">Home</NavLink>
      </li>
      <li>
        <NavLink href="/about">About</NavLink>
      </li>
      <li>
        <NavLink href="/career">Career</NavLink>
      </li>
     </ul>
     <div className='flex justify-between items-center gap-2'>
      <Image src={Avatar} alt="User Avatar" width={40} height={40}   />
      <button className='btn bg-purple-500 text-white'>
        <NavLink href="/login">Login</NavLink>
      </button>
     </div>


    </div>
  )
}

export default Navbar
