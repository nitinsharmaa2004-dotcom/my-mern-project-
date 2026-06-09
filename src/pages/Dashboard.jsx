import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../context/AdminContext'
import AppointmentChart from '../components/AppointmentChart';

const Dashboard = () => {
  const { dashData, getDashData, cancelAppointment, aToken } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getDashData()
    }
  }, [aToken])

  if (!dashData) {
    return (
      <div className='w-full py-20 flex justify-center items-center text-gray-400 font-bold tracking-widest uppercase text-sm animate-pulse'>
        Syncing with Central Data Registry... ⚡
      </div>
    )
  }

  return (
    <div className='w-full space-y-10 animate-fade-in'>
      <div>
        <p className='text-3xl font-black text-gray-900 tracking-tight'>System Overview</p>
        <p className='text-sm text-gray-400 font-medium mt-1'>Real-time administrative metrics and core database activities.</p>
      </div>

      {/* 📊 STATS CARDS */}
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-8 w-full'>
        <div className='bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.02)] flex items-center justify-between'>
          <div>
            <p className='text-sm text-gray-400 font-bold uppercase tracking-widest'>Active Providers</p>
            <p className='text-4xl font-black text-gray-800 mt-1'>{dashData.doctors}</p>
          </div>
          <div className='bg-indigo-50/60 text-indigo-600 text-2xl w-14 h-14 rounded-2xl flex items-center justify-center font-bold'>🩺</div>
        </div>

        <div className='bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.02)] flex items-center justify-between'>
          <div>
            <p className='text-sm text-gray-400 font-bold uppercase tracking-widest'>Total Bookings</p>
            <p className='text-4xl font-black text-gray-800 mt-1'>{dashData.appointments}</p>
          </div>
          <div className='bg-emerald-50/60 text-emerald-600 text-2xl w-14 h-14 rounded-2xl flex items-center justify-center font-bold'>📅</div>
        </div>

        <div className='bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_15px_50px_rgba(0,0,0,0.02)] flex items-center justify-between'>
          <div>
            <p className='text-sm text-gray-400 font-bold uppercase tracking-widest'>Registered Patients</p>
            <p className='text-4xl font-black text-gray-800 mt-1'>{dashData.patients}</p>
          </div>
          <div className='bg-purple-50/60 text-purple-600 text-2xl w-14 h-14 rounded-2xl flex items-center justify-center font-bold'>👤</div>
        </div>
      </div>

      {/* 📈 CHART SECTION */}
      <div className="bg-white p-8 rounded-[35px] border border-gray-100 shadow-[0_20px_70px_rgba(0,0,0,0.03)] w-full">
        <h2 className="font-bold text-lg mb-6 text-gray-800">Appointments Overview</h2>
        <div className='h-[300px]'> 
           <AppointmentChart chartData={dashData.chartData} /> 
        </div>
      </div>

      {/* 📜 RECENT ACTIVITY */}
      <div className='bg-white p-8 rounded-[35px] border border-gray-100 shadow-[0_20px_70px_rgba(0,0,0,0.03)] w-full'>
        <div className='flex justify-between items-center mb-6'>
          <p className='text-xl font-black text-gray-800 tracking-tight flex items-center gap-2'>📜 Recent Bookings Stream</p>
        </div>
        <div className='overflow-x-auto rounded-[24px] border border-gray-100'>
          {/* ... table content same as before ... */}
        </div>
      </div>
    </div>
  )
}
export default Dashboard