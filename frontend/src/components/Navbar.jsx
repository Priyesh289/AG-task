import React from 'react'
import { useState } from 'react'
import { assets } from '../assets/assets'
const Navbar = () => {
    const [visible, setVisible] = useState(false)
    return (
        <div className='flex item-center justify-between py-5 font-medium'>
            <div className='flex gap-2'>
                <img src={assets.logo} className='w-8' alt="" />
                <p className='text-[#FFFFFF]'>Finding <span className='text-[#E58934]'> Balance</span> </p>
            </div>

            <ul className='hidden sm:flex gap-5 text-sm text-[#FFFFFF]'>
                <li className='flex flex-col items-center'>Home</li>
                <li className='flex flex-col items-center'>Blog</li>
                <li className='flex flex-col items-center'>About</li>
                <li className='flex flex-col items-center'>Contact</li>
            </ul>

            <div className='flex items-center gap-6'>
                <img src={assets.search} className='w-5 cursor-pointer' alt="" />
                <button className=" border-none gap-2  px-3 py-1 rounded-lg bg-[#E58934] text-[#FFFFFF] hover:bg-orange-600">
                    Login
                </button>
                <img onClick={() => setVisible(true)} src={assets.menu} className='w-5 cursor-pointer sm:hidden text-[#FFFFFF]' alt="" />
            </div>

            {/* Sidebar menu for small screen */}
            <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisible(false)} className='flex items-center gap-4 p-3'>
                        <img src={assets.dropdown_icon} className='h-4 rotate-180' alt="" />
                        <p>Back</p>
                    </div>
                    <p className='py-2 pl-6 border'>Home</p>
                    <p className='py-2 pl-6 border'>Blog</p>
                    <p className='py-2 pl-6 border'>About</p>
                    <p className='py-2 pl-6 border'>Contact</p>
                </div>
            </div>
        </div>
    )
}

export default Navbar