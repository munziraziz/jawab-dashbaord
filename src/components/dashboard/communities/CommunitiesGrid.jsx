// src/components/dashboard/communities/CommunitiesGrid.jsx
import React, { useState } from 'react';

import { 
  Globe, 
  Search, 
  Plus, 
  Settings, 
  Eye, 
  Users, 
  TrendingUp,
  Shield,
  Lock,
  Unlock,
  MoreVertical,
  Filter
} from 'lucide-react';

const CommunitiesGrid = ({ 
  communities = [], 
  loading = false,
  onViewCommunity,
  onEditCommunity,
  onToggleStatus,
  onSearch,
  onCreateNew,
  searchQuery = ''
}) => {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearch = (e) => {
    setLocalSearch(e.target.value);
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const getStatusBadge = (isActive) => {
    if (isActive) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
          Active
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
        <div className="w-2 h-2 bg-gray-500 rounded-full mr-1"></div>
        Inactive
      </span>
    );
  };

  const getMemberCountDisplay = (membersCount) => {
    if (membersCount >= 1000000) {
      return `${(membersCount / 1000000).toFixed(1)}M`;
    } else if (membersCount >= 1000) {
      return `${(membersCount / 1000).toFixed(1)}k`;
    }
    return membersCount.toString();
  };

  const getActivityLevel = (postsPerDay) => {
    if (postsPerDay >= 1000) return 'High';
    if (postsPerDay >= 100) return 'Medium';
    return 'Low';
  };


  



  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Communities</h2>
          <div className="flex space-x-3">
            <div className="bg-gray-200 animate-pulse h-10 w-48 rounded-lg"></div>
            <div className="bg-gray-200 animate-pulse h-10 w-32 rounded-lg"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-purple-100 overflow-hidden">
              <div className="h-24 bg-gray-200 animate-pulse"></div>
              <div className="pt-10 px-6 pb-6">
                <div className="h-6 bg-gray-200 animate-pulse rounded mb-4"></div>
                <div className="flex justify-between mt-4">
                  <div className="h-10 bg-gray-200 animate-pulse rounded w-20"></div>
                  <div className="h-10 bg-gray-200 animate-pulse rounded w-20"></div>
                </div>
                <div className="mt-6 flex space-x-2">
                  <div className="flex-1 h-8 bg-gray-200 animate-pulse rounded"></div>
                  <div className="flex-1 h-8 bg-gray-200 animate-pulse rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (communities.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Communities</h2>
            <p className="text-gray-500 text-sm mt-1">Manage and monitor platform communities</p>
          </div>
          <div className="flex space-x-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                value={localSearch}
                onChange={handleSearch}
                placeholder="Search communities..." 
                className="bg-white border border-purple-200 pl-10 pr-4 py-2 rounded-lg text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-48" 
              />
            </div>
            <button 
              onClick={onCreateNew}
              className="purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-purple-glow transition-all flex items-center space-x-2"
            >
              <Plus size={16} />
              <span>Create New</span>
            </button>
            
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-purple-100 p-12 text-center">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="text-purple-600" size={24} />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No Communities Found</h3>
          <p className="text-gray-500 mb-6">Create your first community to get started</p>
          <button 
            onClick={onCreateNew}
            className="purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white px-6 py-2.5 rounded-lg font-medium hover:shadow-purple-glow transition-all"
          >
            Create First Community
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Communities</h2>
          <p className="text-gray-500 text-sm mt-1">
            {communities.length} community{communities.length !== 1 ? 's' : ''} • 
            {communities.filter(c => c.is_active).length} active • 
            {communities.filter(c => !c.is_active).length} inactive
          </p>
        </div>
        <div className="flex space-x-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              value={localSearch}
              onChange={handleSearch}
              placeholder="Search communities..." 
              className="bg-white border border-purple-200 pl-10 pr-4 py-2 rounded-lg text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 w-48" 
            />
          </div>
          <div className="relative">
            <select className="appearance-none bg-white border border-purple-200 px-4 py-2 rounded-lg text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 pr-8 cursor-pointer">
              <option>All Status</option>
              <option>Active Only</option>
              <option>Inactive Only</option>
            </select>
            <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          </div>
          
          <button 
            onClick={onCreateNew}
            className="purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:shadow-purple-glow transition-all flex items-center space-x-2"
          >
            <Plus size={16} />
            <span>Create New</span>
          </button>
        </div>
      </div>

      {/* Communities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communities.map((community) => (
          <div 
            key={community.id} 
            className={`bg-white rounded-2xl border overflow-hidden group transition-all hover:-translate-y-1 hover:shadow-lg ${
              community.is_active ? 'border-green-200' : 'border-gray-200'
            }`}
          >
            {/* Header with color */}
            <div className={`h-24 ${community.color || 'bg-blue-500'} relative`}>
              <div className="absolute -bottom-8 left-6">
                <div className="w-16 h-16 rounded-xl bg-white p-1 border border-purple-100">
                  <div className={`w-full h-full rounded-lg ${community.color || 'bg-blue-500'} opacity-80 flex items-center justify-center text-white`}>
                    {community.icon || <Globe size={24} />}
                  </div>
                </div>
              </div>
              <div className="absolute top-3 right-3">
                {getStatusBadge(community.is_active)}
              </div>
              {community.is_private && (
                <div className="absolute top-3 left-3">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    <Lock size={10} className="mr-1" />
                    Private
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="pt-10 px-6 pb-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-purple-600 transition-colors truncate">
                  {community.name}
                </h3>
                <button className="text-gray-400 hover:text-gray-600 p-1">
                  <MoreVertical size={18} />
                </button>
              </div>
              
              {community.description && (
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">
                  {community.description}
                </p>
              )}

              {/* Stats */}
              <div className="flex justify-between mt-4 text-sm">
                <div className="flex flex-col">
                  <span className="text-gray-400 text-xs uppercase font-medium flex items-center">
                    <Users size={12} className="mr-1" />
                    Members
                  </span>
                  <span className="font-semibold text-gray-700 mt-1">
                    {getMemberCountDisplay(community.members_count || 0)}
                  </span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-gray-400 text-xs uppercase font-medium flex items-center justify-end">
                    <TrendingUp size={12} className="mr-1" />
                    Activity
                  </span>
                  <span className={`font-semibold mt-1 ${
                    community.posts_per_day >= 1000 ? 'text-green-600' :
                    community.posts_per_day >= 100 ? 'text-amber-600' : 'text-gray-600'
                  }`}>
                    {getActivityLevel(community.posts_per_day || 0)}
                  </span>
                </div>
              </div>

              {/* Admin/Owner Info */}
              {community.owner && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-xs font-medium text-purple-600 mr-2">
                      {community.owner.name?.charAt(0) || 'A'}
                    </div>
                    <div className="text-xs text-gray-600">
                      <span className="font-medium">Owner: </span>
                      {community.owner.name || 'Admin'}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex space-x-2">
                <button 
                  onClick={() => onEditCommunity && onEditCommunity(community)}
                  className="flex-1 py-2 rounded-lg bg-gray-50 text-gray-600 text-xs font-semibold hover:bg-gray-100 border border-gray-200 flex items-center justify-center space-x-1 transition-colors"
                >
                  <Settings size={14} />
                  <span>Settings</span>
                </button>
                <button 
                  onClick={() => onToggleStatus && onToggleStatus(community.id, !community.is_active)}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1 transition-colors ${
                    community.is_active 
                      ? 'bg-amber-50 text-amber-600 hover:bg-amber-100 border border-amber-200' 
                      : 'bg-green-50 text-green-600 hover:bg-green-100 border border-green-200'
                  }`}
                >
                  {community.is_active ? (
                    <>
                      <Lock size={14} />
                      <span>Deactivate</span>
                    </>
                  ) : (
                    <>
                      <Unlock size={14} />
                      <span>Activate</span>
                    </>
                  )}
                </button>
                <button 
                  onClick={() => onViewCommunity && onViewCommunity(community)}
                  className="flex-1 py-2 rounded-lg purple-gradient text-white text-xs font-semibold hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 shadow-purple-glow hover:shadow-purple-glow flex items-center justify-center space-x-1"
                >
                  <Eye size={14} />
                  <span>View</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
        <div className="bg-white rounded-xl border border-purple-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Communities</p>
              <p className="text-2xl font-bold text-gray-800">{communities.length}</p>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <Globe className="text-purple-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-green-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Active Communities</p>
              <p className="text-2xl font-bold text-green-600">
                {communities.filter(c => c.is_active).length}
              </p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <Unlock className="text-green-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-amber-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Members</p>
              <p className="text-2xl font-bold text-amber-600">
                {getMemberCountDisplay(communities.reduce((sum, c) => sum + (c.members_count || 0), 0))}
              </p>
            </div>
            <div className="p-2 bg-amber-50 rounded-lg">
              <Users className="text-amber-600" size={20} />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-blue-100 p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Activity</p>
              <p className="text-2xl font-bold text-blue-600">
                {communities.length > 0 
                  ? getActivityLevel(
                      communities.reduce((sum, c) => sum + (c.posts_per_day || 0), 0) / communities.length
                    )
                  : 'Low'
                }
              </p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendingUp className="text-blue-600" size={20} />
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunitiesGrid;