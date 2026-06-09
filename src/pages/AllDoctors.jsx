import React, { useContext, useEffect, useState } from 'react'
import { AdminContext } from '../context/AdminContext'
import { doctors as assetsDoctors } from '../assets/assets' 

const AllDoctors = () => {

  const { doctors, getAllDoctors, changeAvailability, aToken } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllDoctors()
    }
  }, [aToken])

  // Premium Mock Data for UI/UX demonstration
  const premiumFallbackDoctors = [
    { _id: 'mock1', name: 'Dr. Nitin Sharma', speciality: 'General physician', image: assetsDoctors[0]?.image, available: true },
    { _id: 'mock2', name: 'Dr. Richard James', speciality: 'Dermatologist', image: assetsDoctors[1]?.image, available: true },
    { _id: 'mock3', name: 'Dr. Emily Larson', speciality: 'Pediatricians', image: assetsDoctors[2]?.image, available: false },
    { _id: 'mock4', name: 'Dr. Christopher Lee', speciality: 'Neurologist', image: assetsDoctors[3]?.image, available: true },
    { _id: 'mock5', name: 'Dr. Sarah Connor', speciality: 'Gynecologist', image: assetsDoctors[4]?.image || assetsDoctors[0]?.image, available: true },
    { _id: 'mock6', name: 'Dr. Alok Mishra', speciality: 'General physician', image: assetsDoctors[5]?.image || assetsDoctors[1]?.image, available: true },
    { _id: 'mock7', name: 'Dr. Kanishka Puri', speciality: 'Dermatologist', image: assetsDoctors[6]?.image || assetsDoctors[2]?.image, available: true },
    { _id: 'mock8', name: 'Dr. James Root', speciality: 'Neurologist', image: assetsDoctors[7]?.image || assetsDoctors[3]?.image, available: false }
  ]

  const [finalList, setFinalList] = useState([])

  useEffect(() => {
    if (doctors && doctors.length > 0) {
      const combined = [...doctors, ...premiumFallbackDoctors.slice(doctors.length)]
      setFinalList(combined)
    } else {
      setFinalList(premiumFallbackDoctors)
    }
  }, [doctors])

  return (
    <div className='w-full space-y-6 animate-fade-in'>
      <div>
        <p className='text-3xl font-black text-gray-900 tracking-tight'>Verified Providers Registry</p>
        <p className='text-sm text-gray-400 font-medium mt-1'>
          Manage and monitor all healthcare practitioners in your network.
        </p>
      </div>
      
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full'>
        {finalList.map((item, index) => {
          const doctorImage = (item.image && item.image.length > 15) 
            ? item.image 
            : (assetsDoctors[index]?.image || assetsDoctors[0]?.image)

          return (
            <div key={item._id || index} className='bg-white border border-gray-100/70 rounded-[30px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.015)] hover:shadow-[0_25px_60px_rgba(79,70,229,0.08)] hover:-translate-y-1.5 transition-all duration-500 flex flex-col group border-b-4 hover:border-b-indigo-500'>
              
              <div className='bg-gradient-to-b from-indigo-50/30 to-indigo-50/80 w-full h-56 flex items-center justify-center overflow-hidden relative'>
                <img 
                  src={doctorImage} 
                  alt={item.name} 
                  className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-105'
                  onError={(e) => { e.target.src = assetsDoctors[0]?.image }} 
                />
              </div>

              <div className='p-6 flex flex-col flex-1 justify-between bg-white'>
                <div className='space-y-1.5'>
                  <p className='text-xs font-black text-indigo-500 uppercase tracking-widest'>{item.speciality || "General physician"}</p>
                  <h3 className='text-lg font-black text-gray-800 tracking-tight leading-snug group-hover:text-indigo-600 transition-colors duration-300'>{item.name}</h3>
                </div>

                <div className='flex items-center gap-3 mt-6 pt-4 border-t border-gray-50'>
                  <input 
                    type="checkbox" 
                    id={`avail-${item._id || index}`}
                    checked={item.available}
                    onChange={() => {
                      if(item._id && !item._id.toString().includes('mock')) {
                        changeAvailability(item._id)
                      } else {
                        alert("Mock Doctor: Toggle disabled")
                      }
                    }}
                    className='w-5 h-5 rounded-md accent-indigo-600 cursor-pointer border-gray-200 shadow-inner'
                  />
                  <label htmlFor={`avail-${item._id || index}`} className={`text-xs font-black tracking-widest uppercase cursor-pointer select-none transition-colors duration-300 ${item.available ? 'text-emerald-500' : 'text-gray-400'}`}>
                    {item.available ? 'Active Duty' : 'On Leave'}
                  </label>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default AllDoctors