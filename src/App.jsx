import React, { useContext } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { AdminContext } from './context/AdminContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Admin Components
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Appointments from './pages/Appointments';
import AddDoctor from './pages/AddDoctor';
import AllDoctors from './pages/AllDoctors';
import Sidebar from './components/Sidebar';

// User Components
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Doctors from './pages/Doctors';
import MyProfile from './pages/MyProfile';
import MyAppointments from './pages/MyAppointments';
import Appointment from './pages/Appointment';

const App = () => {
  const { aToken, setAToken } = useContext(AdminContext);

  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      
      {/* Agar aToken hai toh Admin Panel, nahi toh User Website */}
      {aToken ? (
        <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans">
          <div className="bg-white border-b px-8 py-4 flex justify-between items-center h-[70px]">
            <span className="text-2xl font-black text-indigo-600">Prescripto</span>
            <button onClick={() => { setAToken(''); localStorage.removeItem('adminToken'); }} className='bg-rose-500 text-white px-5 py-2 rounded-full font-bold text-sm'>Logout</button>
          </div>
          <div className="flex flex-1">
            <Sidebar />
            <div className="flex-1 p-8 overflow-y-auto">
              <Routes>
                <Route path='/admin-dashboard' element={<Dashboard />} />
                <Route path='/all-appointments' element={<Appointments />} />
                <Route path='/add-doctor' element={<AddDoctor />} />
                <Route path='/doctors-list' element={<AllDoctors />} />
                <Route path='*' element={<Navigate to='/admin-dashboard' />} />
              </Routes>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-4 sm:mx-[10%]">
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<Doctors />} />
            <Route path='/doctors/:speciality' element={<Doctors />} />
            <Route path='/login' element={<Login />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/my-profile' element={<MyProfile />} />
            <Route path='/my-appointments' element={<MyAppointments />} />
            <Route path='/appointment/:docId' element={<Appointment />} />
            <Route path='*' element={<Navigate to='/' />} />
          </Routes>
          <Footer />
        </div>
      )}
    </>
  );
};

export default App;