// src/components/dashboard/comments/CommentsPage.jsx
import React, { useState } from 'react';
import CommentsView from './CommentsView';
import { MessageSquare, BarChart3, Download } from 'lucide-react';

const CommentsPage = () => {
  const [view, setView] = useState('list'); // list, analytics

  return (
    <div className="p-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div>
          <div className="flex items-center space-x-3 mb-3">
            <div className="p-3 bg-purple-100 rounded-xl">
              <MessageSquare className="text-purple-600" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Comments Management</h1>
              <p className="text-gray-500">Monitor and moderate user comments across the platform</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* View Toggle */}
          <div className="flex items-center bg-purple-50 rounded-lg p-1">
            <button
              onClick={() => setView('list')}
              className={`px-3 py-1.5 rounded text-sm font-medium ${view === 'list' ? 'bg-white shadow-sm text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              List View
            </button>
            <button
              onClick={() => setView('analytics')}
              className={`px-3 py-1.5 rounded text-sm font-medium ${view === 'analytics' ? 'bg-white shadow-sm text-purple-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Analytics
            </button>
          </div>

          {/* Export Button */}
          <button className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm font-medium">
            <Download size={16} />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Comments Section */}
        <div className="lg:col-span-2">
          <CommentsView />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <div className="bg-white rounded-2xl border border-purple-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Comments Today</p>
                  <p className="text-2xl font-bold text-gray-800">1,247</p>
                </div>
                <BarChart3 className="text-purple-600" size={24} />
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Approval Rate</p>
                  <p className="text-2xl font-bold text-green-600">94.2%</p>
                </div>
                <div className="p-2 bg-green-100 rounded-lg">
                  <CheckCircle className="text-green-600" size={20} />
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div>
                  <p className="text-sm text-gray-500">Report Rate</p>
                  <p className="text-2xl font-bold text-red-600">2.3%</p>
                </div>
                <div className="p-2 bg-red-100 rounded-lg">
                  <AlertCircle className="text-red-600" size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-purple-100 p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <button className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg">
                    <CheckCircle className="text-purple-600" size={16} />
                  </div>
                  <span className="font-medium text-gray-700">Approve All Pending</span>
                </div>
              </button>
              <button className="w-full text-left p-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg">
                    <AlertCircle className="text-amber-600" size={16} />
                  </div>
                  <span className="font-medium text-gray-700">Review Reported</span>
                </div>
              </button>
              <button className="w-full text-left p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-white rounded-lg">
                    <Shield className="text-blue-600" size={16} />
                  </div>
                  <span className="font-medium text-gray-700">Moderation Rules</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentsPage;