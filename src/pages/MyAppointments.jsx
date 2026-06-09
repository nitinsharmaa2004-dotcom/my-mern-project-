import React, { useContext, useEffect } from 'react'
import { AppContext } from '../context/AppContext'

const MyAppointments = () => {
  const { appointments, getUserAppointments, token } = useContext(AppContext)

  useEffect(() => {
    if (token) {
      getUserAppointments()
    }
  }, [token])

  return (
    <div className='px-4 sm:px-10'>
      <p className='pb-3 mt-12 font-bold text-zinc-700 border-b text-xl'>My appointments</p>
      
      <div className='mt-5'>
        {appointments.map((item, index) => (
          <div className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-6 border-b hover:bg-gray-50/50 transition-all px-2 rounded-2xl' key={index}>
            
            {/* Doctor Image */}
            <div className='flex-shrink-0'>
              <img className='w-32 sm:w-40 bg-indigo-50 rounded-2xl shadow-sm object-cover' src={item.docData.image} alt="" />
            </div>

            {/* Doctor & Appointment Info */}
            <div className='flex-1 text-sm text-zinc-600'>
              <p className='text-neutral-800 font-black text-xl'>{item.docData.name}</p>
              <p className='text-indigo-500 font-bold tracking-wide uppercase text-xs mt-1'>{item.docData.speciality}</p>
              
              <div className='mt-4 bg-white/50 p-3 rounded-xl border border-gray-100 shadow-sm inline-block'>
                <p className='text-neutral-700 font-bold text-xs uppercase tracking-tighter'>Address:</p>
                <p className='text-zinc-500 text-xs mt-1'>{item.docData.address.line1}</p>
                <p className='text-zinc-500 text-xs'>{item.docData.address.line2}</p>
              </div>

              <p className='text-xs mt-4 flex items-center gap-2'>
                <span className='text-sm text-neutral-700 font-bold'>Booking:</span> 
                <span className='bg-zinc-100 px-3 py-1 rounded-full text-zinc-600'>{item.slotDate} | {item.slotTime}</span>
              </p>
            </div>

            {/* Action Buttons */}
            <div className='flex flex-col gap-3 justify-end'>
              <button className='text-sm text-stone-600 text-center sm:min-w-48 py-2.5 border-2 border-transparent bg-indigo-50 rounded-xl hover:bg-indigo-600 hover:text-white transition-all font-black'>
                Pay Online
              </button>
              <button className='text-sm text-stone-600 text-center sm:min-w-48 py-2.5 border-2 border-transparent bg-red-50 rounded-xl hover:bg-red-600 hover:text-white transition-all font-black'>
                Cancel appointment
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MyAppointments