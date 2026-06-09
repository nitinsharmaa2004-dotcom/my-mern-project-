import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

  const [userData, setUserData] = useState({
    name: "Nitin Kumar",
    image: assets.profile_pic,
    email: 'nitin.dev@gmail.com',
    phone: '+1 123 456 7890',
    address: {
      line1: "57th Cross, Richmond",
      line2: "Circle, Church Road, London"
    },
    gender: 'Male',
    dob: '2000-01-20'
  })

  const [isEdit, setIsEdit] = useState(false)

  return (
    <div className='max-w-lg flex flex-col gap-4 text-sm pt-5'>
      
      {/* Profile Picture */}
      <img className='w-36 rounded-2xl shadow-lg' src={userData.image} alt="" />

      {/* Name Section */}
      {
        isEdit 
        ? <input className='bg-gray-50 text-3xl font-medium max-w-60 mt-4 p-2 rounded-lg outline-indigo-500' type="text" value={userData.name} onChange={e => setUserData(prev => ({...prev, name: e.target.value}))} />
        : <p className='font-medium text-3xl text-neutral-800 mt-4'>{userData.name}</p>
      }

      <hr className='bg-zinc-400 h-[1px] border-none' />

      {/* Contact Info */}
      <div>
        <p className='text-neutral-500 underline mt-3 uppercase font-bold tracking-wider'>Contact Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-3 mt-3 text-neutral-700'>
          <p className='font-medium'>Email:</p>
          <p className='text-blue-500'>{userData.email}</p>
          
          <p className='font-medium'>Phone:</p>
          {
            isEdit 
            ? <input className='bg-gray-100 max-w-52 p-1 rounded' type="text" value={userData.phone} onChange={e => setUserData(prev => ({...prev, phone: e.target.value}))} />
            : <p className='text-blue-400'>{userData.phone}</p>
          }

          <p className='font-medium'>Address:</p>
          {
            isEdit 
            ? <p>
                <input className='bg-gray-100 w-full p-1 rounded mb-1' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={userData.address.line1} type="text" />
                <br />
                <input className='bg-gray-100 w-full p-1 rounded' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={userData.address.line2} type="text" />
              </p>
            : <p className='text-gray-500'>
                {userData.address.line1}
                <br />
                {userData.address.line2}
              </p>
          }
        </div>
      </div>

      {/* Basic Info */}
      <div>
        <p className='text-neutral-500 underline mt-3 uppercase font-bold tracking-wider'>Basic Information</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-3 mt-3 text-neutral-700'>
          <p className='font-medium'>Gender:</p>
          {
            isEdit 
            ? <select className='max-w-20 bg-gray-100 p-1 rounded' onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            : <p className='text-gray-400'>{userData.gender}</p>
          }

          <p className='font-medium'>Birthday:</p>
          {
            isEdit 
            ? <input className='max-w-32 bg-gray-100 p-1 rounded' type="date" onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
            : <p className='text-gray-400'>{userData.dob}</p>
          }
        </div>
      </div>

      {/* Action Button */}
      <div className='mt-10'>
        {
          isEdit 
          ? <button className='border border-indigo-600 px-8 py-2 rounded-full hover:bg-indigo-600 hover:text-white transition-all font-bold text-indigo-600 shadow-md' onClick={() => setIsEdit(false)}>Save Information</button>
          : <button className='border border-gray-400 px-8 py-2 rounded-full hover:bg-indigo-600 hover:text-white transition-all font-medium shadow-sm' onClick={() => setIsEdit(true)}>Edit Profile</button>
        }
      </div>

    </div>
  )
}

export default MyProfile