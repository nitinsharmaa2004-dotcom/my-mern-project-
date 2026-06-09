import React, { useContext, useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const Doctors = () => {

  const { speciality } = useParams()
  const [filterDoc, setFilterDoc] = useState([])
  const { doctors } = useContext(AppContext)
  const navigate = useNavigate()

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality.toLowerCase() === speciality.toLowerCase()))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-5'>
        
        {/* ---- Left Side Filter Buttons ---- */}
        <div className='flex flex-col gap-4 text-sm text-gray-600 shrink-0'>
          {["General physician", "Gynecologist", "Dermatologist", "Pediatricians", "Neurologist", "Gastroenterologist"].map((item) => (
            <p 
              key={item}
              onClick={() => speciality === item ? navigate('/doctors') : navigate(`/doctors/${item}`)} 
              className={`w-[94vw] sm:w-48 pl-3 py-2 pr-10 border border-gray-300 rounded-md transition-all cursor-pointer hover:bg-indigo-50 ${speciality === item ? "bg-indigo-500 text-white border-none" : ""}`}
            >
              {item}
            </p>
          ))}
        </div>

        {/* ---- Right Side: Unique Doctors Cards ---- */}
        <div className='w-full grid gap-4 gap-y-6' style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))' }}>
          {
            filterDoc.map((item, index) => (
              <div 
                onClick={() => navigate(`/appointment/${item._id}`)} 
                className='border border-blue-100 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg hover:translate-y-[-8px] transition-all duration-300 bg-white group' 
                key={index}
              >
                {/* Image Size Chota karne ke liye 'h-48' ya 'h-40' use kiya hai */}
                <div className='overflow-hidden bg-blue-50'>
                   <img className='w-full h-40 object-cover object-top group-hover:scale-105 transition-all duration-500' src={item.image} alt="" />
                </div>
                
                <div className='p-4'>
                  <div className='flex items-center gap-2 text-sm text-center text-green-500 mb-2'>
                    <p className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></p>
                    <p>Available</p>
                  </div>
                  <p className='text-gray-900 text-base font-semibold'>{item.name}</p>
                  <p className='text-gray-500 text-xs font-light'>{item.speciality}</p>
                </div>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Doctors