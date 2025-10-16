// src/components/TeacherDashboard/Analytics.js
import React, { useState, useEffect } from 'react';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import axios from 'axios';

const TeacherAnalytics = ({ schoolId }) => {
  const [analytics, setAnalytics] = useState({});
  const [timeRange, setTimeRange] = useState('month');

  useEffect(() => {
    fetchAnalytics();
  }, [timeRange]);

  const fetchAnalytics = async () => {
    try {
      const response = await axios.get(`/api/analytics/school/${schoolId}?period=${timeRange}`);
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }
  };

  const chartData = {
    labels: ['CO2 Reduced', 'Water Saved', 'Waste Reduced'],
    datasets: [
      {
        label: 'Environmental Impact',
        data: [
          analytics.impact?.co2Reduced || 0,
          analytics.impact?.waterSaved || 0,
          analytics.impact?.wasteReduced || 0
        ],
        backgroundColor: ['#4CAF50', '#2196F3', '#FF9800']
      }
    ]
  };

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Total Students</h3>
          <p className="text-2xl">{analytics.totalStudents || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Active Participants</h3>
          <p className="text-2xl">{analytics.activeParticipants || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Total Eco Points</h3>
          <p className="text-2xl">{analytics.totalEcoPoints || 0}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="text-lg font-semibold">Challenges Completed</h3>
          <p className="text-2xl">{analytics.challengesCompleted || 0}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Environmental Impact</h3>
          <Doughnut data={chartData} />
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-xl font-semibold mb-4">Student Progress</h3>
          {/* Progress chart component */}
        </div>
      </div>
    </div>
  );
};

export default TeacherAnalytics;
