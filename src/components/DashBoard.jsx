import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/dashboard`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setMessage(res.data.message);
            } catch (error) {
                setMessage(error.response?.data?.message || 'Error occurred');
            }
        };
        fetchDashboard();
    }, []);

    return (
        <div className="container">
            <h2>Dashboard</h2>
            <p>{message}</p>
        </div>
    );
}

export default Dashboard;
