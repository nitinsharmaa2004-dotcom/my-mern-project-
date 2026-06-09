import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    // 'mt-40' lagaya hai taaki main content se ye kaafi neeche rahe
    <div className='md:mx-10 mt-40'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 text-sm'>

        {/* ----- Left Section ----- */}
        <div>
          <img className='mb-5 w-40' src={assets.logo} alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>
        
            Simply browse through our extensive list of trusted doctors, schedule your appointment hassle-free. Your health is our priority, and we are here to help you every step of the way.
          </p>
        </div>

        {/* ----- Center Section ----- */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800 uppercase tracking-wider'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li className='hover:text-primary cursor-pointer transition-all'>Home</li>
            <li className='hover:text-primary cursor-pointer transition-all'>About us</li>
            <li className='hover:text-primary cursor-pointer transition-all'>Contact us</li>
            <li className='hover:text-primary cursor-pointer transition-all'>Privacy policy</li>
          </ul>
        </div>

        {/* ----- Right Section ----- */}
        <div>
          <p className='text-xl font-medium mb-5 text-gray-800 uppercase tracking-wider'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+1-212-456-7890</li>
            <li className='hover:text-primary cursor-pointer transition-all'>nitin.dev@gmail.com</li>
          </ul>
        </div>

      </div>

      {/* ----- Copyright Text ----- */}
      <div>
        <hr className='border-gray-200' />
        <p className='py-5 text-sm text-center text-gray-500'>
            Copyright 2026 @ Prescripto - All Right Reserved.
        </p>
      </div>
    </div>
  )
}

export default Footer