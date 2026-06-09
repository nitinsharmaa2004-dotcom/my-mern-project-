import React, { useState, useContext } from 'react'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'
import axios from 'axios'

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [experience, setExperience] = useState('1')
  const [fees, setFees] = useState('')
  const [about, setAbout] = useState('')
  const [speciality, setSpeciality] = useState('General physician')
  const [degree, setDegree] = useState('')
  const [address1, setAddress1] = useState('')
  const [address2, setAddress2] = useState('')

  const { backendUrl, aToken } = useContext(AdminContext)

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {
      if (!docImg) return toast.error("Doctor profile image is required!")

      const formData = new FormData()
      formData.append('image', docImg)
      formData.append('name', name)
      formData.append('email', email)
      formData.append('password', password)
      formData.append('experience', Number(experience))
      formData.append('fees', Number(fees))
      formData.append('about', about)
      formData.append('speciality', speciality)
      formData.append('degree', degree)
      formData.append('address', JSON.stringify({ line1: address1, line2: address2 }))
      formData.append('date', Date.now()) // Important for database

      const { data } = await axios.post(backendUrl + '/api/admin/add-doctor', formData, { 
        headers: { aToken } 
      })

      if (data.success) {
        toast.success(data.message)
        // Reset form
        setName(''); setEmail(''); setPassword(''); setFees(''); setAbout(''); setDegree(''); setAddress1(''); setAddress2(''); setDocImg(false); setExperience('1')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.error(error)
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='w-full max-w-4xl space-y-6'>
      <p className='text-3xl font-black text-gray-900'>Onboard New Provider</p>

      <div className='bg-white px-10 py-10 border rounded-[35px] w-full'>
        <div className='flex items-center gap-6 mb-10'>
          <label htmlFor="doc-img" className='cursor-pointer flex flex-col items-center justify-center bg-gray-50 w-20 h-20 rounded-2xl border'>
            {docImg ? <img src={URL.createObjectURL(docImg)} alt="doctor" className='w-full h-full object-cover rounded-2xl' /> : "📷"}
          </label>
          <input onChange={(e) => setDocImg(e.target.files[0])} type="file" id="doc-img" hidden />
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <input onChange={(e)=>setName(e.target.value)} value={name} className='border rounded-[18px] p-4' type="text" placeholder='Full Name' required />
          <input onChange={(e)=>setEmail(e.target.value)} value={email} className='border rounded-[18px] p-4' type="email" placeholder='Email' required />
          <input onChange={(e)=>setPassword(e.target.value)} value={password} className='border rounded-[18px] p-4' type="password" placeholder='Password' required />
          <select onChange={(e)=>setSpeciality(e.target.value)} value={speciality} className='border rounded-[18px] p-4'>
            <option value="General physician">General physician</option>
            <option value="Gynecologist">Gynecologist</option>
            <option value="Dermatologist">Dermatologist</option>
            <option value="Pediatricians">Pediatricians</option>
            <option value="Neurologist">Neurologist</option>
          </select>
          <input onChange={(e)=>setDegree(e.target.value)} value={degree} className='border rounded-[18px] p-4' type="text" placeholder='Degree' required />
          <input onChange={(e)=>setExperience(e.target.value)} value={experience} className='border rounded-[18px] p-4' type="number" placeholder='Experience' required />
          <input onChange={(e)=>setFees(e.target.value)} value={fees} className='border rounded-[18px] p-4' type="number" placeholder='Fees' required />
          <input onChange={(e)=>setAbout(e.target.value)} value={about} className='border rounded-[18px] p-4' type="text" placeholder='About Doctor' required />
          <input onChange={(e)=>setAddress1(e.target.value)} value={address1} className='border rounded-[18px] p-4' type="text" placeholder='Address Line 1' required />
          <input onChange={(e)=>setAddress2(e.target.value)} value={address2} className='border rounded-[18px] p-4' type="text" placeholder='Address Line 2' required />
        </div>

        <button type='submit' className='bg-indigo-600 text-white px-12 py-5 rounded-2xl mt-8 font-black hover:bg-indigo-700 transition-all'>
          PUBLISH PROFILE 🛡️
        </button>
      </div>
    </form>
  )
}
export default AddDoctor