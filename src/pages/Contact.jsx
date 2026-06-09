import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {

  return (
    <div className='pb-20'> {/* Added bottom padding for space before footer */}

      {/* ---------- Header Title ---------- */}
      <div className='text-center text-3xl pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-900 font-semibold'>US</span></p>
      </div>

      {/* ---------- Main Contact Content (Fixed Alignment) ---------- */}
      {/* Humne isse flex structure mein dala hai responsive setup ke sath */}
      <div className='my-10 flex flex-col justify-center items-center md:flex-row gap-12 text-sm'>
        
        {/* Left Side: Modern Office Image with Shadow and Border Radius */}
        <img 
          className='w-full md:max-w-[360px] rounded-[30px] shadow-[0_15px_40px_rgba(0,0,0,0.1)]' 
          src={assets.contact_image} 
          alt="Our Office" 
        />

        {/* Right Side: Clean Contact Details */}
        {/* 'items-start' isse left side align rakhega but image ke bilkul right mein */}
        <div className='flex flex-col justify-center items-start gap-6 px-4 md:px-0'>
          <p className='font-bold text-lg text-gray-600 uppercase tracking-widest'>Our OFFICE</p>
          
          <div className='space-y-1 text-gray-500'>
            <p>00000 Willms Station</p>
            <p>Suite 000, Washington, USA</p>
          </div>
          
          <div className='space-y-1 text-gray-500'>
            <p>Tel: (000) 000-0000</p>
            <p>Email: nitin.dev@gmail.com</p>
          </div>

          <p className='font-bold text-lg text-gray-600 uppercase tracking-widest mt-4'>CAREERS AT PRESCRIPTO</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          
          <button className='border border-gray-900 px-8 py-4 text-sm hover:bg-gray-900 hover:text-white transition-all duration-300 rounded-xl font-bold'>
            Explore Jobs
          </button>
        </div>

      </div>

      {/* This creates significant space before the footer section starts */}
      <div className='mt-32 md:mt-48'></div>

    </div>
  )
}

export default Contact