import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get('http://localhost:5000/api/auth/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setMessage(res.data.msg);
      } catch {
        setMessage('Unauthorized. Please login again.');
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-green-100">
      <div className="bg-white p-10 shadow-2xl rounded-xl text-center max-w-lg w-full">
        <h1 className="text-3xl font-bold text-green-700 mb-4">🌞 Welcome to SunPower Dashboard</h1>
        <p className="text-gray-700 mb-6">{message}</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-6 py-2 rounded-md transition-all"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
