// src/components/dashboard/overview/StatCard.jsx
import React from 'react';
import { TrendingUp } from 'lucide-react';

const StatCard = ({ title, count, icon: Icon, trend }) => (
  <div className="bg-white p-6 rounded-2xl border border-purple-100 ">
    <div className="flex items-start justify-between mb-4">
      <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
        <Icon size={24} />
      </div>
      {trend && (
        <span className="inline-flex items-center text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
          <TrendingUp size={14} className="mr-1" />
          {trend}
        </span>
      )}
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-3xl font-bold text-gray-800">{count}</p>
  </div>
);

export default StatCard;