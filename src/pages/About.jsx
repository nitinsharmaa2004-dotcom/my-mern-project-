import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className='pb-20'>
      
      {/* ---------- Header Title ---------- */}
      <div className='text-center text-4xl pt-12 text-gray-500 tracking-tight'>
        <p>ABOUT <span className='text-indigo-600 font-black'>PRESCRIPTO</span></p>
        <div className='h-1.5 w-20 bg-indigo-600 mx-auto mt-4 rounded-full'></div>
      </div>

      {/* ---------- Main Content Section ---------- */}
      <div className='my-16 flex flex-col md:flex-row gap-16 items-center'>
        
        {/* Left Side: Modern Image with Soft Glow */}
        <div className='relative group'>
          <div className='absolute -inset-1 bg-indigo-100 rounded-[40px] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200'></div>
          <img 
            className='relative w-full md:max-w-[400px] rounded-[40px] shadow-2xl transition-transform duration-500 hover:scale-[1.02]' 
            src={assets.about_image} 
            alt="About Us" 
          />
        </div>

        {/* Right Side: Clean Typography */}
        <div className='flex flex-col justify-center gap-8 md:w-2/4 text-gray-600 px-4'>
          <p className='text-lg leading-relaxed first-letter:text-5xl first-letter:font-bold first-letter:text-indigo-600 first-letter:mr-3 first-letter:float-left'>
            Welcome to <span className='text-gray-900 font-bold'>Prescripto</span>, your trusted partner in managing your healthcare needs. We understand the challenges individuals face when it comes to scheduling doctor appointments and managing health records.
          </p>
          
          <div className='bg-indigo-50 border-l-4 border-indigo-600 p-6 rounded-r-2xl italic text-gray-700'>
            "Our mission is to bridge the gap between patients and healthcare providers through innovative technology."
          </div>

          <div className='space-y-4'>
            <b className='text-2xl text-gray-900 tracking-wide'>Our Vision</b>
            <p className='text-md leading-relaxed'>
              To create a seamless healthcare experience for every user globally. We aim to make quality medical assistance accessible at the click of a button, ensuring you get the care you need, when you need it.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- Feature Boxes Section ---------- */}
      <div className='text-3xl my-10 mt-28'>
        <p className='font-bold text-gray-800 uppercase tracking-widest text-center'>Why <span className='text-indigo-600'>Choose Us?</span></p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-12'>
        
        {/* Box 1 */}
        <div className='bg-white p-12 flex flex-col gap-6 rounded-[40px] border border-gray-50 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-indigo-100 hover:-translate-y-3 transition-all duration-500 cursor-default group'>
           <div className='w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300'>01</div>
           <b className='text-xl text-gray-900'>Efficiency</b>
           <p className='text-gray-500 leading-relaxed'>Streamlined appointment scheduling that seamlessly fits into your modern, busy lifestyle.</p>
        </div>

        {/* Box 2 */}
        <div className='bg-white p-12 flex flex-col gap-6 rounded-[40px] border border-gray-50 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-indigo-100 hover:-translate-y-3 transition-all duration-500 cursor-default group'>
           <div className='w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300'>02</div>
           <b className='text-xl text-gray-900'>Convenience</b>
           <p className='text-gray-500 leading-relaxed'>Instant access to a massive network of verified healthcare professionals in your local area.</p>
        </div>

        {/* Box 3 */}
        <div className='bg-white p-12 flex flex-col gap-6 rounded-[40px] border border-gray-50 shadow-[0_15px_50px_rgba(0,0,0,0.03)] hover:shadow-indigo-100 hover:-translate-y-3 transition-all duration-500 cursor-default group'>
           <div className='w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 font-black text-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300'>03</div>
           <b className='text-xl text-gray-900'>Personalization</b>
           <p className='text-gray-500 leading-relaxed'>Smart recommendations and health reminders tailored specifically to your unique medical history.</p>
        </div>

      </div>
    </div>
  )
}

export default About