import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <footer className='bg-[#121312]'>

      <div className='flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-0 py-5 px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>

        {/* logo */}
        <div className='flex gap-2 items-center'>
          <img src={assets.logo} className='w-8 h-8' alt="" />
          <p className='text-[#FFFFFF]'>
            Finding <span className='text-[#E58934]'> Balance</span>
          </p>
        </div>

        {/* links */}
        <ul className='text-[#EEEEEE] flex flex-col lg:flex-row gap-2 lg:gap-4 font-normal text-center'>
          <li>Terms of Service</li>
          <li>Privacy Policy</li>
          <li>Community Guidelines</li>
          <li>Refund Policy</li>
        </ul>

        {/* social icons */}
        <div className='flex gap-4'>
          <img className='w-10' src={assets.instagram} alt="" />
          <img className='w-10' src={assets.twitter} alt="" />
          <img className='w-10' src={assets.discord} alt="" />
        </div>
      </div>

      <hr className='border-[#3E3E3E]' />

      <div className='flex justify-center py-4'>
        <p className='text-[#CCCCCC]'>
          All right reserved. <span className='font-bold'>Finding Balance</span>
        </p>
      </div>

    </footer>
  )
}

export default Footer
