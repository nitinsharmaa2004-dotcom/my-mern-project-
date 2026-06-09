import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({ speciality, docId }) => {
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            // Same speciality wale filter karein
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])

    return (
        <div className='flex flex-col items-center gap-10 my-24 md:mx-10'>
            <div className='text-center'>
                <h1 className='text-3xl font-black text-gray-800'>Related Specialists</h1>
                <p className='text-gray-500 mt-2'>People also booked these highly rated doctors</p>
            </div>
            
            {/* Unique Column Layout: Ek ke niche ek cards */}
            <div className='w-full max-w-4xl flex flex-col gap-6 px-4'>
                {relDoc.slice(0, 4).map((item, index) => (
                    <div 
                        key={index}
                        onClick={() => { navigate(`/appointment/${item._id}`); window.scrollTo(0, 0) }} 
                        className='group flex flex-col sm:flex-row items-center gap-6 bg-white border border-gray-100 p-5 rounded-[30px] shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-500 cursor-pointer'
                    >
                        {/* Left Side: Photo with Indigo Background Circle */}
                        <div className='w-32 h-32 sm:w-40 sm:h-40 bg-indigo-50 rounded-[25px] overflow-hidden flex-shrink-0'>
                            <img className='w-full h-full object-cover group-hover:scale-110 transition-all duration-500' src={item.image} alt={item.name} />
                        </div>

                        {/* Right Side: Info Details */}
                        <div className='flex-1 text-center sm:text-left'>
                            <div className='flex items-center justify-center sm:justify-start gap-2 text-sm text-green-500 font-bold mb-2'>
                                <p className='w-2 h-2 bg-green-500 rounded-full animate-pulse'></p>
                                <p>Available Now</p>
                            </div>
                            <h2 className='text-2xl font-black text-gray-800 group-hover:text-indigo-600 transition-colors'>{item.name}</h2>
                            <p className='text-indigo-500 font-semibold text-sm tracking-widest uppercase mt-1'>{item.speciality}</p>
                            <p className='text-gray-400 text-sm mt-3 line-clamp-1'>Top rated expert in {item.speciality} with years of experience.</p>
                        </div>

                        {/* Action Arrow (Unique touch) */}
                        <div className='hidden sm:flex items-center justify-center w-12 h-12 bg-gray-50 rounded-full group-hover:bg-indigo-600 group-hover:text-white transition-all'>
                            <span className='text-xl'>→</span>
                        </div>
                    </div>
                ))}
            </div>

            <button 
                onClick={() => { navigate('/doctors'); window.scrollTo(0, 0) }} 
                className='bg-indigo-50 text-indigo-600 font-bold px-12 py-4 rounded-2xl hover:bg-indigo-600 hover:text-white transition-all duration-300'
            >
                View More Specialists
            </button>
        </div>
    )
}

export default RelatedDoctors