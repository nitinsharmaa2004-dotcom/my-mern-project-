import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import Appointment from "../pages/Appointment"; // Jo tumne diya tha, wo maine waisa hi rakha hai

export const AdminContext = createContext();

const AdminContextProvider = (props) => {
    const [aToken, setAToken] = useState(localStorage.getItem('adminToken') || '');
    const [doctors, setDoctors] = useState([]);
    const [dashData, setDashData] = useState(false); 
    const [appointments, setAppointments] = useState([]); // Ye state wahi hai
    
    const backendUrl = "http://localhost:4000";

    const getAllDoctors = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/admin/all-doctors`, { 
                headers: { atoken: aToken } 
            });
            if (data.success) {
                setDoctors(data.doctors);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const getDashData = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/admin/dashboard`, { 
                headers: { atoken: aToken } 
            });
            if (data.success) {
                setDashData(data.dashData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(`${backendUrl}/api/admin/cancel-appointment`, 
                { appointmentId }, 
                { headers: { atoken: aToken } }
            );
            if (data.success) {
                toast.success(data.message);
                getDashData(); 
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Yahi wo function hai jo tumne manga tha, jo appointments fetch karega
    const getAllAppointments = async () => {
        try {
            const { data } = await axios.get(`${backendUrl}/api/admin/appointments`, { 
                headers: { atoken: aToken } 
            });
            if (data.success) {
                setAppointments(data.appointments);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const value = { 
        aToken, setAToken, 
        backendUrl, 
        doctors, getAllDoctors, 
        dashData, getDashData, 
        cancelAppointment, appointments, getAllAppointments // Yahan maine appointments add kar diya hai
    };

    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    );
};

export default AdminContextProvider;