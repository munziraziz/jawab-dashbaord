// src/components/dashboard/posts/PostsHeader.jsx
import React from 'react';
import { Filter, Grid, List } from 'lucide-react';

const PostsHeader = React.memo(({ 
  viewMode, 
  onViewModeChange,
  filter, 
  onFilterChange,
  postCount 
}) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-6 border-b border-purple-100">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Recent Posts</h2>
        <p className="text-sm text-gray-500 mt-1">{postCount} posts • Last 7 days</p>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        {/* View Toggle */}
        <div className="flex items-center bg-purple-50 rounded-lg p-1">
          <button
            onClick={() => onViewModeChange('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
            title="List View"
          >
            <List size={18} className={viewMode === 'list' ? 'text-purple-600' : 'text-gray-400'} />
          </button>
          <button
            onClick={() => onViewModeChange('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow-sm' : 'hover:bg-white/50'}`}
            title="Grid View"
          >
            <Grid size={18} className={viewMode === 'grid' ? 'text-purple-600' : 'text-gray-400'} />
          </button>
        </div>

        {/* Filter Dropdown */}
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => onFilterChange(e.target.value)}
            className="appearance-none bg-white border border-purple-200 text-gray-700 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 pl-10 pr-8 py-2.5 outline-none cursor-pointer"
          >
            <option value="all">All Posts</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="popular">Most Popular</option>
            <option value="recent">Most Recent</option>
            <option value="with-media">With Media</option>
            <option value="text-only">Text Only</option>
          </select>
          <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        </div>
      </div>
    </div>
  );
});

PostsHeader.displayName = 'PostsHeader';
export default PostsHeader;