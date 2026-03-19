// src/components/dashboard/posts/PostsList.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
// import postsApi from '../../../api/postsApi';
import PostsHeader from './PostsHeader';
import PostRow from './PostRow';
import EditPostModal from './EditPostModal';
import LoadingSpinner from '../../common/LoadingSpinner';
import ErrorMessage from '../../common/ErrorMessage';

const PostsList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('list');
  const [filter, setFilter] = useState('all');
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Pagination state
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0
  });

  // Fetch posts (Mocked)
  const fetchPosts = useCallback(async (page = 1, limit = 10, filterParam = 'all') => {
    console.log('📤 Fetching posts from Mock Data...');
    setLoading(true);
    setError(null);
    
    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const testPosts = getTestPosts();
      setPosts(testPosts);
      
      setPagination({
        page: 1,
        limit: 10,
        total: testPosts.length,
        totalPages: 1
      });
      
    } catch (err) {
      console.error('💥 Error fetching posts:', err);
      setError(`Failed to load posts`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Test data for development
  const getTestPosts = () => {
    return [
      {
        id: 1,
        author: {
          name: "Sarah Wilson",
          username: "sarahw",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
        },
        content: "Just deployed a new update to the dashboard! The new purple theme looks absolutely stunning.",
        tags: ["design", "ui", "dashboard"],
        media: null,
        visibility: "public",
        scheduled: false,
        hidden: false,
        timestamp: "2024-01-15T10:30:00",
        stats: { likes: 1242, comments: 42, shares: 18, views: 12500 }
      },
      {
        id: 2,
        author: {
          name: "Mike Chen",
          username: "mikey_c",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike"
        },
        content: "Working on some exciting new features for our community platform.",
        tags: ["community", "features"],
        media: null,
        visibility: "followers",
        scheduled: false,
        hidden: false,
        timestamp: "2024-01-14T14:20:00",
        stats: { likes: 856, comments: 89, shares: 32, views: 8900 }
      },
      {
        id: 3,
        author: {
          name: "Jessica Day",
          username: "jess_d",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jess"
        },
        content: "Just uploaded a tutorial video on advanced React patterns.",
        tags: ["react", "tutorial"],
        media: { type: "video", url: "" },
        visibility: "public",
        scheduled: true,
        hidden: false,
        timestamp: "2024-01-13T09:15:00",
        stats: { likes: 2105, comments: 156, shares: 45, views: 21500 }
      }
    ];
  };

  // Initial fetch
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // Handle filter change
  useEffect(() => {
    if (filter !== 'all') {
      fetchPosts(1, pagination.limit, filter);
    }
  }, [filter, fetchPosts, pagination.limit]);

  // Filter posts client-side for some filters
  const filteredPosts = useMemo(() => {
    let filtered = [...posts];
    
    switch (filter) {
      case 'today':
        const today = new Date().toDateString();
        filtered = filtered.filter(post => new Date(post.timestamp).toDateString() === today);
        break;
      case 'week':
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        filtered = filtered.filter(post => new Date(post.timestamp) > weekAgo);
        break;
      case 'month':
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        filtered = filtered.filter(post => new Date(post.timestamp) > monthAgo);
        break;
      case 'with-media':
        filtered = filtered.filter(post => post.media);
        break;
      case 'text-only':
        filtered = filtered.filter(post => !post.media);
        break;
      case 'featured':
        filtered = filtered.filter(post => post.is_featured);
        break;
      case 'reported':
        filtered = filtered.filter(post => post.is_reported);
        break;
      case 'hidden':
        filtered = filtered.filter(post => post.hidden);
        break;
      case 'scheduled':
        filtered = filtered.filter(post => post.scheduled);
        break;
      default:
        // 'all', 'popular', 'recent' are handled server-side
        if (filter === 'popular') {
          filtered = filtered.sort((a, b) => b.stats.likes - a.stats.likes);
        } else if (filter === 'recent') {
          filtered = filtered.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        }
        break;
    }
    
    return filtered;
  }, [posts, filter]);

  // Handle post status update (Local)
  const handleUpdatePostStatus = useCallback(async (postId, statusData) => {
    try {
      console.log('🔄 Updating post status locally:', { postId, statusData });
      // await postsApi.updatePostStatus(postId, statusData);
      
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              ...statusData,
              post_status: statusData.post_status || post.post_status,
              is_featured: statusData.is_featured !== undefined ? statusData.is_featured : post.is_featured
            }
          : post
      ));
      
      setSuccessMessage('Post status updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update post status');
    }
  }, []);

  // Handle post edit
  const handleEditPost = useCallback((post) => {
    setSelectedPost(post);
    setShowEditModal(true);
  }, []);

  const handleSaveEdit = useCallback(async (postId, updatedData) => {
    try {
      // Mock update locally
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { ...post, ...updatedData, edited: true }
          : post
      ));
      
      setSuccessMessage('Post updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to update post');
    }
  }, []);

  // Handle hide/unhide
  const handleHidePost = useCallback(async (postId, hidden) => {
    try {
      // Update via status API
      await handleUpdatePostStatus(postId, { hidden });
    } catch (err) {
      console.error('Error hiding post:', err);
      setError('Failed to update post visibility. Please try again.');
      setTimeout(() => setError(null), 5000);
    }
  }, [handleUpdatePostStatus]);

  // Handle delete (Local)
  const handleDeletePost = useCallback(async (postId) => {
    const postToDelete = posts.find(post => post.id === postId);
    if (!window.confirm(`Are you sure you want to delete this post by ${postToDelete?.author.name}?`)) {
      return;
    }

    try {
      // await postsApi.deletePost(postId);
      setPosts(prev => prev.filter(post => post.id !== postId));
      setSuccessMessage('Post deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to delete post');
    }
  }, [posts]);

  // Handle report post
  const handleReportPost = useCallback(async (postId) => {
    try {
      // You might need to implement a report endpoint
      // For now, update locally
      setPosts(prev => prev.map(post => 
        post.id === postId 
          ? { ...post, is_reported: true }
          : post
      ));
      
      setSuccessMessage('Post reported to moderators!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      console.error('Error reporting post:', err);
      setError('Failed to report post. Please try again.');
      setTimeout(() => setError(null), 5000);
    }
  }, []);

  // Handle share post
  const handleSharePost = useCallback((post) => {
    console.log('Share post:', post);
    navigator.clipboard.writeText(`https://socialadmin.com/post/${post.id}`);
    setSuccessMessage('Post link copied to clipboard!');
    setTimeout(() => setSuccessMessage(''), 3000);
  }, []);

  const handleCopyPost = useCallback((post) => {
    console.log('Copy post:', post);
    navigator.clipboard.writeText(post.content);
    setSuccessMessage('Post content copied!');
    setTimeout(() => setSuccessMessage(''), 3000);
  }, []);

  const handleViewAnalytics = useCallback((post) => {
    console.log('View analytics for post:', post);
    alert(`Analytics for post by ${post.author.name} would open here`);
  }, []);

  // Handle pagination
  const handlePageChange = useCallback((newPage) => {
    fetchPosts(newPage, pagination.limit, filter);
  }, [fetchPosts, pagination.limit, filter]);

  // Show loading state
  if (loading && posts.length === 0) {
    return <LoadingSpinner message="Loading posts..." />;
  }

  // Show error state
  if (error && posts.length === 0) {
    return <ErrorMessage message={error} onRetry={() => fetchPosts()} />;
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

      {/* Debug Info */}
      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-medium text-blue-800">Posts API Integration</h3>
            <p className="text-sm text-blue-600">
              {posts.length} posts loaded • Page {pagination.page} of {pagination.totalPages}
            </p>
          </div>
          <button
            onClick={() => fetchPosts()}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Edit Post Modal */}
      <EditPostModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSelectedPost(null);
        }}
        post={selectedPost}
        onSave={handleSaveEdit}
      />

      {/* Main Posts Container */}
      <div className="bg-white rounded-2xl border border-purple-100 overflow-hidden">
        <PostsHeader
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          filter={filter}
          onFilterChange={setFilter}
          postCount={filteredPosts.length}
        />

        {/* Posts List */}
        <div className="divide-y divide-purple-100">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostRow
                key={post.id}
                post={post}
                onEdit={handleEditPost}
                onHide={handleHidePost}
                onDelete={handleDeletePost}
                onReport={handleReportPost}
                onShare={handleSharePost}
                onCopy={handleCopyPost}
                onAnalytics={handleViewAnalytics}
                onUpdateStatus={handleUpdatePostStatus}
              />
            ))
          ) : (
            <div className="p-12 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">No posts found</h3>
              <p className="text-gray-500">Try changing your filters to see more posts.</p>
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {pagination.totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 p-6 border-t border-purple-100">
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
    </>
  );
};

export default React.memo(PostsList);