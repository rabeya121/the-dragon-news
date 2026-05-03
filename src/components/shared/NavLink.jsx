'use client'
import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation';

const NavLink = ({ href, children }) => {
    const pathname = usePathname();
    console.log(pathname,'pathname');

    const isActive =  href === pathname;
  return (
    <Link href={href} className={`${isActive ? 'text-purple-500' : 'text-gray-700'} hover:text-purple-500 transition-colors duration-300`}>
      {children}
    </Link>
  )
}

export default NavLink
