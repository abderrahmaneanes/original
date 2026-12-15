import React, { useState } from 'react'
import logo from '../assets/el-bistro-logo.png'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className='fixed left-0 right-0 top-0 z-50 flex flex-wrap items-center justify-between bg-black/60 p-4 text-white backdrop-blur-sm sm:px-6 md:p-8'>
      <div className='flex w-full items-center justify-between md:w-auto'>
        <img src={logo} alt='EL BISTRO 24' className='h-14 w-auto object-contain md:h-16' />
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className='flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded border border-white/40 md:hidden'
        >
          <span className='h-0.5 w-5 bg-white' />
          <span className='h-0.5 w-5 bg-white' />
          <span className='h-0.5 w-5 bg-white' />
        </button>
      </div>
      <div className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 top-full w-full border-t border-white/20 bg-black/90 px-4 py-3 md:static md:flex md:w-auto md:border-0 md:bg-transparent md:p-0`}>
        <ul className='flex w-full flex-col gap-1 md:w-auto md:flex-row md:items-center md:gap-8'>
          <li><a href="#home" onClick={() => setMenuOpen(false)} className='block cursor-pointer py-2 text-sm font-bold md:text-lg'>HOME</a></li>
          <li><a href="#reservation" onClick={() => setMenuOpen(false)} className='block cursor-pointer py-2 text-sm font-bold md:text-lg'>RESERVATION</a></li>
          <li><a href="#menu" onClick={() => setMenuOpen(false)} className='block cursor-pointer py-2 text-sm font-bold md:text-lg'>MENU</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)} className='block cursor-pointer py-2 text-sm font-bold md:text-lg'>CONTACT</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar