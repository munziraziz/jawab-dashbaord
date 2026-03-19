// src/components/dashboard/topics/TopicsPage.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import topicsApi from '../../../api/topicsapi';
import TopicsHeader from './TopicsHeader';
import TopicsGrid from './TopicsGrid';
import TopicTrendsChart from './TopicTrendsChart';
import AddTopicModal from './AddTopicModal';
import EditTopicModal from './EditTopicModal';
import LoadingSpinner from '../../common/LoadingSpinner';
import ErrorMessage from '../../common/ErrorMessage';

const TopicsPage = () => {
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('grid');
  const [filter, setFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedTopicForEdit, setSelectedTopicForEdit] = useState(null);
  
  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  // Mock topics data
  const mockTopics = [
    { id: 1, name: "Artificial Intelligence", description: "Trends and breakthroughs in AI", category: "technology", tags: ["AI", "ML", "Future"], trendingDuration: "15 days", engagedUsers: 250000, totalPosts: 1200, trend: 45, createdAt: new Date().toISOString(), hidden: false, pinned: true, reported: false, visibility: "public" },
    { id: 2, name: "K-Pop Global", description: "The worldwide phenomenon of Korean pop music", category: "entertainment", tags: ["Music", "K-Pop", "Culture"], trendingDuration: "30 days", engagedUsers: 1500000, totalPosts: 8500, trend: 60, createdAt: new Date().toISOString(), hidden: false, pinned: false, reported: false, visibility: "public" },
    { id: 3, name: "Climate Research", description: "Latest studies on climate change", category: "science", tags: ["Climate", "Environment", "Science"], trendingDuration: "5 days", engagedUsers: 85000, totalPosts: 450, trend: 15, createdAt: new Date().toISOString(), hidden: false, pinned: false, reported: false, visibility: "public" }
  ];

  // Fetch topics (Mocked)
  const fetchTopics = useCallback(async (page = 1, limit = 10, filterParam = 'all') => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const transformedTopics = mockTopics.map(topic => ({
        ...topic,
        color: getTopicColor(topic.category)
      }));

      setTopics(transformedTopics);
      setPagination({
        page: 1,
        limit: 10,
        total: transformedTopics.length,
        totalPages: 1
      });
    } catch (err) {
      setError(`Failed to load topics`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Helper function to assign colors based on category
  const getTopicColor = (category) => {
    const colorMap = {
      technology: 'bg-purple-500',
      entertainment: 'bg-pink-500',
      sports: 'bg-blue-500',
      politics: 'bg-red-500',
      science: 'bg-green-500',
      business: 'bg-yellow-500',
      health: 'bg-teal-500',
      education: 'bg-indigo-500',
      default: 'bg-gray-500'
    };
    return colorMap[category?.toLowerCase()] || colorMap.default;
  };

  // Initial fetch
  useEffect(() => {
    fetchTopics();
  }, [fetchTopics]);

  // Handle filter change
  useEffect(() => {
    if (filter !== 'all') {
      fetchTopics(1, pagination.limit, filter);
    }
  }, [filter, fetchTopics, pagination.limit]);

  // Filter topics client-side for some filters
  const filteredTopics = useMemo(() => {
    let filtered = [...topics];
    
    switch (filter) {
      case 'rising':
        filtered = filtered.filter(topic => topic.trend > 30);
        break;
      case 'declining':
        filtered = filtered.filter(topic => topic.trend < 10);
        break;
      case 'controversial':
        filtered = filtered.filter(topic => topic.reported);
        break;
      case 'pinned':
        filtered = filtered.filter(topic => topic.pinned);
        break;
      case 'hidden':
        filtered = filtered.filter(topic => topic.hidden);
        break;
      default:
        // 'all', 'trending', 'popular', 'new' are handled server-side
        break;
    }
    
    return filtered;
  }, [topics, filter]);

  // Calculate stats
  const topicCount = useMemo(() => pagination.total || topics.length, [pagination.total, topics.length]);
  const trendingCount = useMemo(() => topics.filter(t => t.trend > 20).length, [topics]);
  const pinnedCount = useMemo(() => topics.filter(t => t.pinned).length, [topics]);

  // Handle add topic (Local)
  const handleAddTopic = useCallback(async (topicData) => {
    try {
      // const response = await topicsApi.createTopic(topicData);
      
      const newTopic = {
        ...topicData,
        id: Date.now(),
        description: topicData.description || 'No description available',
        color: getTopicColor(topicData.category),
        category: topicData.category || 'general',
        tags: topicData.tags || [],
        trendingDuration: '0 days',
        engagedUsers: 0,
        totalPosts: 0,
        trend: 0,
        createdAt: new Date().toISOString(),
        hidden: false,
        pinned: false,
        reported: false,
        visibility: 'public'
      };
      
      setTopics(prev => [newTopic, ...prev]);
      setSuccessMessage(`Topic "${topicData.name}" created successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to create topic');
    }
  }, []);

  // Handle edit topic
  const handleEditTopic = useCallback((topic) => {
    setSelectedTopicForEdit(topic);
    setShowEditModal(true);
  }, []);

  // Handle save edit (Local)
  const handleSaveEdit = useCallback(async (topicId, updatedData) => {
    try {
      // const response = await topicsApi.updateTopic(topicId, updatedData);
      
      setTopics(prev => prev.map(topic => 
        topic.id === topicId 
          ? { 
              ...topic, 
              ...updatedData,
              color: getTopicColor(updatedData.category)
            }
          : topic
      ));
      
      setSuccessMessage(`Topic "${updatedData.name}" updated successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
      setShowEditModal(false);
      setSelectedTopicForEdit(null);
    } catch (err) {
      setError('Failed to update topic');
    }
  }, []);

  // Handle hide/unhide topic (Local)
  const handleHideTopic = useCallback(async (topicId, hidden) => {
    try {
      // await topicsApi.toggleTopicVisibility(topicId, hidden);
      
      setTopics(prev => prev.map(topic => 
        topic.id === topicId ? { ...topic, hidden } : topic
      ));
      
      const topic = topics.find(t => t.id === topicId);
      setSuccessMessage(hidden ? `Topic "${topic?.name}" hidden!` : `Topic "${topic?.name}" unhidden!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update topic visibility');
    }
  }, [topics]);

  // Handle pin/unpin topic (Local)
  const handlePinTopic = useCallback(async (topicId, pinned) => {
    try {
      // await topicsApi.toggleTopicPin(topicId, pinned);
      
      setTopics(prev => prev.map(topic => 
        topic.id === topicId ? { ...topic, pinned } : topic
      ));
      
      const topic = topics.find(t => t.id === topicId);
      setSuccessMessage(pinned ? `Topic "${topic?.name}" pinned to top!` : `Topic "${topic?.name}" unpinned!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update topic pin status');
    }
  }, [topics]);

  // Handle delete topic (Local)
  const handleDeleteTopic = useCallback(async (topicId) => {
    const topicToDelete = topics.find(t => t.id === topicId);
    
    if (window.confirm(`Are you sure you want to delete "${topicToDelete?.name}"? This action cannot be undone.`)) {
      try {
        // await topicsApi.deleteTopic(topicId);
        setTopics(prev => prev.filter(topic => topic.id !== topicId));
        setSuccessMessage(`Topic "${topicToDelete?.name}" deleted successfully!`);
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (err) {
        setError('Failed to delete topic');
      }
    }
  }, [topics]);

  // Handle report topic (Local)
  const handleReportTopic = useCallback(async (topicId) => {
    try {
      // await topicsApi.reportTopic(topicId);
      setTopics(prev => prev.map(topic => 
        topic.id === topicId ? { ...topic, reported: true } : topic
      ));
      
      const topic = topics.find(t => t.id === topicId);
      setSuccessMessage(`Topic "${topic?.name}" reported to moderators!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to report topic');
    }
  }, [topics]);

  // Handle analyze topic (Local)
  const handleAnalyzeTopic = useCallback(async (topic) => {
    try {
      // const response = await topicsApi.getTopicAnalytics(topic.id);
      alert(`Detailed analytics for "${topic.name}"\n\nEngaged Users: ${topic.engagedUsers.toLocaleString()}\nTotal Posts: ${topic.totalPosts.toLocaleString()}\nTrend: ${topic.trend}%`);
    } catch (err) {
      alert(`Basic analytics for "${topic.name}"\n\nEngaged Users: ${topic.engagedUsers.toLocaleString()}\nTotal Posts: ${topic.totalPosts.toLocaleString()}\nTrend: ${topic.trend}%`);
    }
  }, []);

  // Handle pagination
  const handlePageChange = useCallback((newPage) => {
    fetchTopics(newPage, pagination.limit, filter);
  }, [fetchTopics, pagination.limit, filter]);

  if (loading && topics.length === 0) {
    return <LoadingSpinner message="Loading topics..." />;
  }

  if (error && topics.length === 0) {
    return <ErrorMessage message={error} onRetry={() => fetchTopics()} />;
  }

  return (
    <>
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

      {/* Add Topic Modal */}
      <AddTopicModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddTopic={handleAddTopic}
      />

      {/* Edit Topic Modal */}
      <EditTopicModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedTopicForEdit(null);
        }}
        topic={selectedTopicForEdit}
        onSave={handleSaveEdit}
      />

      {/* Main Content */}
      <div className="space-y-8">
        <TopicsHeader
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          filter={filter}
          onFilterChange={setFilter}
          onAddTopic={() => setShowAddModal(true)}
          topicCount={topicCount}
          trendingCount={trendingCount}
        />

        {loading && topics.length > 0 && (
          <div className="text-center py-4">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
            <span className="ml-2 text-gray-600">Updating topics...</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Topics Grid */}
          <div className="lg:col-span-2">
            <TopicsGrid
              topics={filteredTopics}
              viewMode={viewMode}
              onEdit={handleEditTopic}
              onDelete={handleDeleteTopic}
              onAnalyze={handleAnalyzeTopic}
              onHide={handleHideTopic}
              onPin={handlePinTopic}
              onReport={handleReportTopic}
            />

            {/* Pagination Controls */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-center items-center space-x-2 mt-8">
                <button
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                  className="px-4 py-2 bg-white border border-purple-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50"
                >
                  Previous
                </button>
                
                <span className="text-gray-600">
                  Page {pagination.page} of {pagination.totalPages}
                </span>
                
                <button
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page >= pagination.totalPages}
                  className="px-4 py-2 bg-white border border-purple-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <TopicTrendsChart topics={topics} />
            
            {/* Quick Actions Panel */}
            <div className="bg-white rounded-2xl border border-purple-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={async () => {
                    const pinnedTopics = topics.filter(t => t.pinned);
                    try {
                      if (pinnedTopics.length > 0) {
                        // Unpin all
                        await Promise.all(pinnedTopics.map(topic => 
                          topicsApi.toggleTopicPin(topic.id, false)
                        ));
                        setTopics(prev => prev.map(topic => ({ ...topic, pinned: false })));
                        setSuccessMessage('All topics unpinned!');
                      } else {
                        // Pin top 3
                        const topThree = topics.slice(0, 3);
                        await Promise.all(topThree.map(topic => 
                          topicsApi.toggleTopicPin(topic.id, true)
                        ));
                        setTopics(prev => prev.map((topic, index) => 
                          index < 3 ? { ...topic, pinned: true } : topic
                        ));
                        setSuccessMessage('Top 3 topics pinned!');
                      }
                      setTimeout(() => setSuccessMessage(''), 3000);
                    } catch (err) {
                      console.error('Error in bulk pin/unpin:', err);
                      setError('Failed to update topics. Please try again.');
                    }
                  }}
                  className="w-full flex items-center justify-between p-3 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-lg">
                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={topics.filter(t => t.pinned).length > 0 ? "M5 15l7-7 7 7" : "M19 9l-7 7-7-7"} />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">
                      {topics.filter(t => t.pinned).length > 0 ? 'Unpin All Topics' : 'Pin Top Topics'}
                    </span>
                  </div>
                  <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">
                    {pinnedCount} pinned
                  </span>
                </button>
                
                <button
                  onClick={async () => {
                    const hiddenTopics = topics.filter(t => t.hidden);
                    try {
                      if (hiddenTopics.length > 0) {
                        // Unhide all
                        await Promise.all(hiddenTopics.map(topic => 
                          topicsApi.toggleTopicVisibility(topic.id, false)
                        ));
                        setTopics(prev => prev.map(topic => ({ ...topic, hidden: false })));
                        setSuccessMessage('All topics unhidden!');
                      } else {
                        // Hide low-engagement topics
                        const lowEngagement = topics.filter(t => t.engagedUsers < 50000);
                        await Promise.all(lowEngagement.map(topic => 
                          topicsApi.toggleTopicVisibility(topic.id, true)
                        ));
                        setTopics(prev => prev.map(topic => 
                          topic.engagedUsers < 50000 ? { ...topic, hidden: true } : topic
                        ));
                        setSuccessMessage('Low-engagement topics hidden!');
                      }
                      setTimeout(() => setSuccessMessage(''), 3000);
                    } catch (err) {
                      console.error('Error in bulk hide/unhide:', err);
                      setError('Failed to update topics. Please try again.');
                    }
                  }}
                  className="w-full flex items-center justify-between p-3 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-lg">
                      <svg className="w-4 h-4 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L6.59 6.59m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">
                      {topics.filter(t => t.hidden).length > 0 ? 'Unhide All Topics' : 'Hide Low Topics'}
                    </span>
                  </div>
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
                    {topics.filter(t => t.hidden).length} hidden
                  </span>
                </button>

                <button
                  onClick={() => {
                    // Export all topics to CSV
                    const data = topics.map(topic => ({
                      Topic: topic.name,
                      Description: topic.description,
                      Category: topic.category,
                      Tags: topic.tags.join('; '),
                      'Engaged Users': topic.engagedUsers,
                      'Total Posts': topic.totalPosts,
                      'Trend %': topic.trend,
                      'Trending Duration': topic.trendingDuration,
                      'Status': topic.pinned ? 'Pinned' : topic.hidden ? 'Hidden' : 'Active',
                      'Created At': new Date(topic.createdAt).toLocaleDateString()
                    }));
                    
                    const csv = [
                      Object.keys(data[0]), // Headers
                      ...data.map(row => Object.values(row))
                    ].map(row => row.join(',')).join('\n');
                    
                    const blob = new Blob([csv], { type: 'text/csv' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `topics-export-${new Date().toISOString().split('T')[0]}.csv`;
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    URL.revokeObjectURL(url);
                    
                    setSuccessMessage('All topics exported to CSV!');
                    setTimeout(() => setSuccessMessage(''), 3000);
                  }}
                  className="w-full flex items-center justify-between p-3 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-white rounded-lg">
                      <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <span className="font-medium text-gray-700">Export All Data</span>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 px-2 py-1 rounded">
                    CSV
                  </span>
                </button>
              </div>
            </div>

            {/* Stats Summary */}
            <div className="bg-white rounded-2xl border border-purple-100 p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Topic Summary</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Total Topics</span>
                  <span className="font-medium text-gray-800">{topicCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Pinned Topics</span>
                  <span className="font-medium text-purple-600">{pinnedCount}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Hidden Topics</span>
                  <span className="font-medium text-amber-600">{topics.filter(t => t.hidden).length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Reported Topics</span>
                  <span className="font-medium text-red-600">{topics.filter(t => t.reported).length}</span>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-purple-100">
                  <span className="text-sm text-gray-600">Avg. Engagement</span>
                  <span className="font-medium text-green-600">
                    {topicCount > 0 
                      ? Math.round(topics.reduce((sum, t) => sum + t.engagedUsers, 0) / topicCount).toLocaleString()
                      : '0'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Avg. Trend</span>
                  <span className="font-medium text-blue-600">
                    {topicCount > 0 
                      ? `${Math.round(topics.reduce((sum, t) => sum + t.trend, 0) / topicCount)}%`
                      : '0%'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default React.memo(TopicsPage);