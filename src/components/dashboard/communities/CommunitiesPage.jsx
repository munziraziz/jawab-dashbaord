// src/components/dashboard/communities/CommunitiesPage.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import communitiesApi from '../../../api/communitiesApi';
import CommunitiesGrid from './CommunitiesGrid';
import LoadingSpinner from '../../common/LoadingSpinner';
import ErrorMessage from '../../common/ErrorMessage';

const CommunitiesPage = () => {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  // Mock communities data
  const mockCommunities = [
    { id: 1, name: "Tech Enthusiasts", description: "A community for gadget lovers", category: "technology", members_count: 1200, posts_per_day: 15, is_active: true, is_private: false, created_at: "2023-11-01T10:00:00Z" },
    { id: 2, name: "Movie Buffs", description: "Discussing latest cinema hits", category: "entertainment", members_count: 850, posts_per_day: 10, is_active: true, is_private: false, created_at: "2023-11-15T14:30:00Z" },
    { id: 3, name: "Pro Gamers", description: "Competitive gaming hub", category: "gaming", members_count: 3200, posts_per_day: 45, is_active: false, is_private: false, created_at: "2023-10-20T08:15:00Z" }
  ];

  // Fetch communities (Mocked)
  const fetchCommunities = useCallback(async (page = 1, limit = 10) => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const transformedCommunities = mockCommunities.map(community => ({
        ...community,
        color: getCommunityColor(community.category)
      }));

      setCommunities(transformedCommunities);
      setPagination({
        page: 1,
        limit: 10,
        total: transformedCommunities.length,
        totalPages: 1
      });
    } catch (err) {
      setError(`Failed to load communities`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Helper function to assign colors based on category
  const getCommunityColor = (category) => {
    const colorMap = {
      technology: 'bg-blue-500',
      entertainment: 'bg-purple-500',
      gaming: 'bg-green-500',
      education: 'bg-indigo-500',
      business: 'bg-amber-500',
      sports: 'bg-red-500',
      art: 'bg-pink-500',
      music: 'bg-teal-500',
      default: 'bg-gray-500'
    };
    return colorMap[category?.toLowerCase()] || colorMap.default;
  };

  // Initial fetch
  useEffect(() => {
    fetchCommunities();
  }, [fetchCommunities]);

  // Handle search
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    // You can implement debounced API search here
  }, []);

  // Handle toggle community status (Local)
  const handleToggleStatus = useCallback(async (communityId, newStatus) => {
    try {
      // await communitiesApi.updateCommunityStatus(communityId, newStatus);
      
      setCommunities(prev => prev.map(community => 
        community.id === communityId 
          ? { ...community, is_active: newStatus }
          : community
      ));
      
      const community = communities.find(c => c.id === communityId);
      setSuccessMessage(`Community "${community?.name}" ${newStatus ? 'activated' : 'deactivated'} successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update community status');
    }
  }, [communities]);

  // Handle view community
  const handleViewCommunity = useCallback((community) => {
    // Implement view community functionality
    alert(`Viewing community: ${community.name}\nID: ${community.id}`);
  }, []);

  // Handle edit community
  const handleEditCommunity = useCallback((community) => {
    // Implement edit community functionality
    alert(`Editing community: ${community.name}\nID: ${community.id}`);
  }, []);

  // Handle create new community
  const handleCreateNew = useCallback(() => {
    // Implement create community functionality
    alert('Create new community dialog would open here');
  }, []);

  // Filter communities based on search
  const filteredCommunities = useMemo(() => {
    if (!searchQuery.trim()) return communities;
    
    const query = searchQuery.toLowerCase();
    return communities.filter(community => 
      community.name.toLowerCase().includes(query) ||
      (community.description && community.description.toLowerCase().includes(query)) ||
      (community.category && community.category.toLowerCase().includes(query))
    );
  }, [communities, searchQuery]);

  if (loading && communities.length === 0) {
    return <LoadingSpinner message="Loading communities..." />;
  }

  if (error && communities.length === 0) {
    return <ErrorMessage message={error} onRetry={() => fetchCommunities()} />;
  }

  return (
    <div className="p-8">
      {/* Success Message */}
      {successMessage && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg">
            <span className="text-green-800 font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="fixed top-6 left-6 z-50 animate-in slide-in-from-left duration-300">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg">
            <span className="text-red-800 font-medium">{error}</span>
            <button 
              onClick={() => setError(null)} 
              className="ml-4 text-red-600 hover:text-red-800"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <CommunitiesGrid
        communities={filteredCommunities}
        loading={loading && communities.length > 0}
        onViewCommunity={handleViewCommunity}
        onEditCommunity={handleEditCommunity}
        onToggleStatus={handleToggleStatus}
        onSearch={handleSearch}
        onCreateNew={handleCreateNew}
        searchQuery={searchQuery}
      />

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="flex justify-center items-center space-x-2 mt-8">
          <button
            onClick={() => fetchCommunities(pagination.page - 1, pagination.limit)}
            disabled={pagination.page === 1}
            className="px-4 py-2 bg-white border border-purple-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50"
          >
            Previous
          </button>
          
          <span className="text-gray-600">
            Page {pagination.page} of {pagination.totalPages}
          </span>
          
          <button
            onClick={() => fetchCommunities(pagination.page + 1, pagination.limit)}
            disabled={pagination.page >= pagination.totalPages}
            className="px-4 py-2 bg-white border border-purple-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50"
          >
            Next
          </button>
          
        </div>
      )}
    </div>
  );
};

export default CommunitiesPage;
