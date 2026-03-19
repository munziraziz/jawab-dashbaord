// src/components/dashboard/topics/TopicsHeader.jsx
import React from 'react';
import { Hash, Plus, Filter, TrendingUp, Grid, List } from 'lucide-react';

const TopicsHeader = React.memo(({ 
  viewMode, 
  onViewModeChange,
  filter, 
  onFilterChange,
  onAddTopic,
  topicCount,
  trendingCount 
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 p-8">
      <div>
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-3 bg-purple-100 rounded-xl">
            <Hash className="text-purple-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Topics Management</h1>
            <p className="text-gray-500">Monitor and manage trending topics across the platform</p>
          </div>
        </div>
        <div className="flex items-center space-x-6 mt-4">
          <div>
            <div className="text-2xl font-bold text-gray-800">{topicCount}</div>
            <div className="text-sm text-gray-500">Total Topics</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-green-600">{trendingCount}</div>
            <div className="text-sm text-gray-500">Trending Now</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">+24%</div>
            <div className="text-sm text-gray-500">Weekly Growth</div>
          </div>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        {/* View Toggle */}
        <div className="flex items-center bg-purple-50 rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
            title="Grid View"
          >
            <Grid size={18} className={viewMode === 'grid' ? 'text-purple-600' : 'text-gray-400'} />
          </button>
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
            title="List View"
          >
            <List size={18} className={viewMode === 'list' ? 'text-purple-600' : 'text-gray-400'} />
          </button>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="appearance-none bg-white border border-purple-200 text-gray-700 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 pl-10 pr-8 py-2.5 outline-none cursor-pointer"
          >
            <option value="all">All Topics</option>
            <option value="trending">Trending Now</option>
            <option value="rising">Rising Fast</option>
            <option value="declining">Declining</option>
            <option value="new">New This Week</option>
            <option value="popular">Most Popular</option>
            <option value="controversial">Controversial</option>
          </select>
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>

        {/* Add Topic Button */}
        <button
          onClick={onAddTopic}
          className="purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white px-4 py-2.5 rounded-lg font-medium flex items-center space-x-2 transition-all shadow-purple-glow hover:shadow-purple-glow"
        >
          <Plus size={18} />
          <span>Add Topic</span>
        </button>
      </div>
    </div>
  );
});

TopicsHeader.displayName = 'TopicsHeader';
export default TopicsHeader;