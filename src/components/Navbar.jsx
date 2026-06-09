import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { NavLink, useNavigate } from 'react-router-dom';
import { AdminContext } from '../context/AdminContext';

const Navbar = () => {
    const navigate = useNavigate();
    // Context se aToken access kiya
    const { aToken, setAToken } = useContext(AdminContext);

    const logout = () => {
        localStorage.removeItem('adminToken');
        setAToken(''); // Token empty kar diya
        navigate('/'); // Home par bhej diya
    };

    return (
        <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-gray-400'>
            {/* Logo */}
            <img onClick={() => navigate('/')} className='w-44 cursor-pointer' src={assets.logo} alt="Logo" />
            
            {/* Menu Links */}
            <ul className='hidden md:flex items-start gap-5 font-medium'>
                <NavLink to='/'><li className='py-1 uppercase'>Home</li></NavLink>
                <NavLink to='/doctors'><li className='py-1 uppercase'>All Doctors</li></NavLink>
                <NavLink to='/about'><li className='py-1 uppercase'>About</li></NavLink>
                <NavLink to='/contact'><li className='py-1 uppercase'>Contact</li></NavLink>
            </ul>

            {/* Login/Logout Button Section */}
            <div className='flex items-center gap-4'>
                {aToken ? (
                    <button onClick={logout} className='bg-red-500 text-white px-8 py-3 rounded-full'>Logout Admin</button>
                ) : (
                    <button onClick={() => navigate('/login')} className='bg-primary text-white px-8 py-3 rounded-full'>Login</button>
                )}
            </div>
        </div>
    );
};
export default Navbar;