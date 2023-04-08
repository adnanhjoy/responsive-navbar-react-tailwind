import React, { useState } from 'react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid'

const NavBar = () => {
    const [open, setOpen] = useState(false)
    return (
        <nav className=' bg-blue-500'>
            <div onClick={() => setOpen(!open)} className='h-6 w-6 md:hidden text-white'>
            {
                open ? <XMarkIcon /> : <Bars3Icon />
            }
            </div>
            
            <ul className={`md:flex justify-center absolute bg-blue-500 w-full duration-200 ease-in md:static py-5 text-white ${open ? 'top-6' : 'top-[-200px]'}`}>
                <li className='mr-5'><a href="/home">Home</a></li>
                <li className='mr-5'><a href="/about">About</a></li>
                <li className='mr-5'><a href="/contact">Contact</a></li>
                <li className='mr-5'><a href="/blog">Blog</a></li>
            </ul>
        </nav>
    );
};

export default NavBar;