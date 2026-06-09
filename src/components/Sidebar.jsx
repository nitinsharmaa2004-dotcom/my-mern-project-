import React from 'react'
import { NavLink } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className='min-h-[calc(100vh-70px)] bg-white border-r border-gray-100 w-64 py-6 flex flex-col gap-2 shadow-[5px_0_25px_rgba(0,0,0,0.01)]'>
      
      {/* 1. Dashboard Link */}
      <NavLink 
        to='/admin-dashboard' 
        className={({ isActive }) => `flex items-center gap-4 px-8 py-4 text-lg font-bold transition-all duration-300 border-r-4 ${isActive ? 'bg-indigo-50/70 text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'}`}
      >
        <span>📊</span> Dashboard
      </NavLink>

      {/* 2. New Update: Total Appointments Page Link */}
      <NavLink 
        to='/all-appointments' 
        className={({ isActive }) => `flex items-center gap-4 px-8 py-4 text-lg font-bold transition-all duration-300 border-r-4 ${isActive ? 'bg-indigo-50/70 text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'}`}
      >
        <span>📅</span> Appointments
      </NavLink>

      {/* 3. Add Doctor Link */}
      <NavLink 
        to='/add-doctor' 
        className={({ isActive }) => `flex items-center gap-4 px-8 py-4 text-lg font-bold transition-all duration-300 border-r-4 ${isActive ? 'bg-indigo-50/70 text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'}`}
      >
        <span>➕</span> Add Doctor
      </NavLink>

      {/* 4. Doctors List Link */}
      <NavLink 
        to='/doctors-list' 
        className={({ isActive }) => `flex items-center gap-4 px-8 py-4 text-lg font-bold transition-all duration-300 border-r-4 ${isActive ? 'bg-indigo-50/70 text-indigo-600 border-indigo-600' : 'text-gray-400 border-transparent hover:text-gray-600 hover:bg-gray-50'}`}
      >
        <span>👥</span> Doctors List
      </NavLink>

    </div>
  )
}

export default Sidebar