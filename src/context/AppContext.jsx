import { createContext, useState, useEffect } from "react";
import axios from "axios";

export const AppContext = createContext();

const AppContextProvider = (props) => {
    const backendUrl = "http://localhost:4000";
    const [doctors, setDoctors] = useState([]);
    const [token, setToken] = useState(localStorage.getItem('token') || false);
    const [appointments, setAppointments] = useState([]); 

    const getDoctorsData = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/doctor/list');
            if (data.success) {
                setDoctors(data.doctors);
            }
        } catch (error) {
            console.error(error);
        }
    };

    // 👈 Naya function: Backend se user ki appointments lana
   const getUserAppointments = async () => {
    try {
        const { data } = await axios.get(backendUrl + '/api/user/list-appointments', { 
            headers: { token } 
        });
        if (data.success) {
            setAppointments(data.appointments.reverse());
        }
    } catch (error) {
        console.log(error);
    }
};

    const value = {
        doctors, getDoctorsData, backendUrl, token, setToken,
        appointments, setAppointments, getUserAppointments // 👈 Context mein add kiya
    };

    useEffect(() => {
        getDoctorsData();
    }, []);

    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    );
};

export default AppContextProvider;