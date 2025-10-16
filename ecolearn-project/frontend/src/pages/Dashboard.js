// src/pages/Dashboard.js
import React from 'react';
import { useEco } from '../context/EcoContext';
import { TrendingUp, Leaf, Award, Users } from 'lucide-react';

const Dashboard = () => {
  const { state } = useEco();

  const stats = [
    { icon: Leaf, label: 'Eco Points', value: state.ecoPoints, color: 'text-green-500' },
    { icon: Award, label: 'Badges', value: state.badges.length, color: 'text-yellow-500' },
    { icon: Users, label: 'Rank', value: `#${state.analytics.rank || 1}`, color: 'text-blue-500' },
    { icon: TrendingUp, label: 'Level', value: state.level, color: 'text-purple-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Eco Education Dashboard</h1>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
            {/* Activity list component */}
          </div>
          
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
            {/* Quick actions component */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
