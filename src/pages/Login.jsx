import React, { useState, useContext } from 'react'
import axios from 'axios'
import { AdminContext } from '../context/AdminContext'
import { toast } from 'react-toastify'

const Login = () => {
  const [state, setState] = useState('Login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  const { setAToken, backendUrl } = useContext(AdminContext)

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      if (state === 'Login') {
        // Admin Login API request
        const { data } = await axios.post(backendUrl + '/api/admin/login', { email, password })

        if (data.success) {
          localStorage.setItem('adminToken', data.token)
          setAToken(data.token)
          toast.success("Login Successful! 🚀")
        } else {
          toast.error(data.message) 
        }
      } else {
        // Sign Up API request (Backend mein '/api/admin/register' route hona chahiye)
        const { data } = await axios.post(backendUrl + '/api/admin/register', { email, password })
        
        if (data.success) {
          toast.success("Account Created! Please Login.")
          setState('Login') // Account banne ke baad login page par redirect kar diya
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      console.error("Auth Error:", error)
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[85vh] flex items-center justify-center px-5 py-10'>
      {/* ... tumhara baaki UI code waisa hi rahega ... */}
      <div className='flex flex-col gap-6 m-auto items-start p-12 w-full max-w-2xl bg-white border border-gray-100 rounded-[50px] text-gray-600 shadow-[0_30px_100px_rgba(0,0,0,0.12)]'>
        <div className='w-full mb-4'>
          <p className='text-5xl font-black text-indigo-600 mb-3 tracking-tighter'>
            {state === 'Sign Up' ? "Create Account" : "Welcome Back"}
          </p>
          <p className='text-lg text-gray-400 font-medium'>
            Please {state === 'Sign Up' ? "register" : "login"} to manage your health journey
          </p>
        </div>
        
        <div className='w-full space-y-6'>
          <div className='w-full'>
            <p className='text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-2'>Email Address</p>
            <input className='border-2 border-gray-50 rounded-[25px] w-full p-5 text-xl bg-gray-50 outline-none' type="email" onChange={(e) => setEmail(e.target.value)} value={email} placeholder='yourname@example.com' required />
          </div>
          <div className='w-full'>
            <p className='text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-2 ml-2'>Password</p>
            <input className='border-2 border-gray-50 rounded-[25px] w-full p-5 text-xl bg-gray-50 outline-none' type="password" onChange={(e) => setPassword(e.target.value)} value={password} placeholder='••••••••••••' required />
          </div>
        </div>

        <button type="submit" className='bg-indigo-600 text-white w-full py-6 mt-8 rounded-[30px] text-2xl font-black cursor-pointer'>
          {state === 'Sign Up' ? "Get Started Now" : "Login to Account"}
        </button>

        <div className='w-full text-center mt-6'>
          <p className='text-lg'>
            {state === "Sign Up" ? "Already have an account? " : "New to Prescripto? "}
            <span onClick={() => setState(state === 'Sign Up' ? 'Login' : 'Sign Up')} className='text-indigo-600 font-black underline cursor-pointer'>
              {state === 'Sign Up' ? "Login here" : "Create account"}
            </span>
          </p>
        </div>
      </div>
    </form>
  )
}

export default Login