// src/components/dashboard/comments/CommentsView.jsx
import React, { useState, useEffect, useCallback } from 'react';
// import commentsApi from '../../../api/commentsApi';
import { 
  MessageSquare, 
  User, 
  Clock, 
  ThumbsUp, 
  AlertCircle, 
  Trash2, 
  CheckCircle,
  MoreVertical,
  Shield,
  Filter,
  Search,
  RefreshCw
} from 'lucide-react';

const CommentsView = () => {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all, approved, pending, reported

  // Mock comments data
  const mockComments = [
    {
      id: 1,
      content: "This is a great update! The UI looks much cleaner now.",
      created_at: new Date(Date.now() - 3600000).toISOString(),
      is_approved: true,
      is_reported: false,
      likes_count: 12,
      user: { id: 101, name: "Alice Johnson", avatar: null, role: "user" },
      post: { id: 1, title: "SocialAdmin Dashboard Update" }
    },
    {
      id: 2,
      content: "Can we add a dark mode toggle in the next version?",
      created_at: new Date(Date.now() - 7200000).toISOString(),
      is_approved: false,
      is_reported: false,
      likes_count: 5,
      user: { id: 102, name: "Bob Smith", avatar: null, role: "user" },
      post: { id: 1, title: "SocialAdmin Dashboard Update" }
    },
    {
      id: 3,
      content: "This comment contains inappropriate content and should be removed.",
      created_at: new Date(Date.now() - 86400000).toISOString(),
      is_approved: false,
      is_reported: true,
      likes_count: 0,
      user: { id: 103, name: "Spammer", avatar: null, role: "user" },
      post: { id: 2, title: "Community Guidelines" }
    }
  ];

  // Fetch comments (Mocked)
  const fetchComments = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      setComments(mockComments);
    } catch (err) {
      setError(`Failed to load comments`);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  // Handle delete comment (Local)
  const handleDeleteComment = useCallback(async (commentId, commentContent) => {
    if (!window.confirm(`Are you sure you want to delete this comment? This action cannot be undone.`)) {
      return;
    }

    try {
      // await commentsApi.deleteComment(commentId);
      setComments(prev => prev.filter(comment => comment.id !== commentId));
      setSuccessMessage('Comment deleted successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to delete comment');
    }
  }, []);

  // Handle approve comment (Local)
  const handleApproveComment = useCallback(async (commentId) => {
    try {
      // await commentsApi.approveComment?.(commentId);
      setComments(prev => prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, is_approved: true, is_reported: false }
          : comment
      ));
      
      setSuccessMessage('Comment approved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to approve comment');
    }
  }, []);

  // Handle report comment (Local)
  const handleReportComment = useCallback(async (commentId) => {
    try {
      // await commentsApi.reportComment?.(commentId);
      setComments(prev => prev.map(comment => 
        comment.id === commentId 
          ? { ...comment, is_reported: true }
          : comment
      ));
      
      setSuccessMessage('Comment reported to moderators!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Failed to report comment');
    }
  }, []);

  // Format time ago
  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
  };

  // Get user avatar initials
  const getUserInitials = (name) => {
    return name?.charAt(0).toUpperCase() || 'U';
  };

  // Get status badge
  const getStatusBadge = (comment) => {
    if (comment.is_reported) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
          <AlertCircle size={10} className="mr-1" />
          Reported
        </span>
      );
    } else if (!comment.is_approved) {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
          <Clock size={10} className="mr-1" />
          Pending
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <CheckCircle size={10} className="mr-1" />
          Approved
        </span>
      );
    }
  };

  // Filter comments
  const filteredComments = comments.filter(comment => {
    if (!searchQuery.trim() && filter === 'all') return true;
    
    const matchesSearch = searchQuery.trim() === '' || 
      comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      comment.user.name.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filter === 'all' ||
      (filter === 'approved' && comment.is_approved) ||
      (filter === 'pending' && !comment.is_approved && !comment.is_reported) ||
      (filter === 'reported' && comment.is_reported);
    
    return matchesSearch && matchesFilter;
  });

  if (loading && comments.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-gray-800">Latest Comments</h3>
          <div className="w-8 h-8 bg-gray-200 animate-pulse rounded"></div>
        </div>
        <div className="space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-10 h-10 bg-gray-200 animate-pulse rounded-full"></div>
              <div className="flex-1 space-y-3">
                <div className="flex justify-between">
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-24"></div>
                  <div className="h-4 bg-gray-200 animate-pulse rounded w-16"></div>
                </div>
                <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
                <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
                <div className="flex gap-3">
                  <div className="h-6 bg-gray-200 animate-pulse rounded w-16"></div>
                  <div className="h-6 bg-gray-200 animate-pulse rounded w-16"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-purple-100 p-6">
      {/* Success Message */}
      {successMessage && (
        <div className="mb-4 animate-in slide-in-from-right duration-300">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <span className="text-green-800 text-sm">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="mb-4 animate-in slide-in-from-left duration-300">
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <span className="text-red-800 text-sm">{error}</span>
            <button 
              onClick={() => setError(null)} 
              className="ml-4 text-red-600 hover:text-red-800 text-sm"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-bold text-gray-800">Comments Management</h3>
          <p className="text-gray-500 text-sm mt-1">
            {comments.length} total • {comments.filter(c => c.is_approved).length} approved • 
            {comments.filter(c => c.is_reported).length} reported
          </p>
        </div>
        <button
          onClick={fetchComments}
          className="p-2 text-gray-500 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
          title="Refresh comments"
        >
          <RefreshCw size={18} />
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search comments or users..."
            className="w-full pl-10 pr-4 py-2 border border-purple-200 rounded-lg text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>
        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="appearance-none bg-white border border-purple-200 px-4 py-2 rounded-lg text-sm outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200 pr-8 cursor-pointer w-full md:w-40"
          >
            <option value="all">All Comments</option>
            <option value="approved">Approved Only</option>
            <option value="pending">Pending Only</option>
            <option value="reported">Reported Only</option>
          </select>
          <Filter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        </div>
      </div>

      {/* Comments List */}
      {filteredComments.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="text-purple-600" size={24} />
          </div>
          <h4 className="text-lg font-semibold text-gray-800 mb-2">No comments found</h4>
          <p className="text-gray-500 text-sm">
            {searchQuery || filter !== 'all' 
              ? 'Try adjusting your search or filter settings' 
              : 'No comments have been posted yet'
            }
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredComments.map((comment) => (
            <div key={comment.id} className="flex gap-4 group">
              {/* User Avatar */}
              <div className="flex-shrink-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                  comment.user.role === 'admin' ? 'bg-purple-100 text-purple-600' :
                  comment.user.role === 'moderator' ? 'bg-blue-100 text-blue-600' :
                  'bg-gray-100 text-gray-600'
                }`}>
                  {getUserInitials(comment.user.name)}
                </div>
              </div>

              {/* Comment Content */}
              <div className={`flex-1 p-4 rounded-r-xl rounded-bl-xl border ${
                comment.is_reported 
                  ? 'bg-red-50 border-red-200' 
                  : comment.is_approved 
                    ? 'bg-green-50 border-green-200'
                    : 'bg-purple-50 border-purple-100'
              }`}>
                {/* Comment Header */}
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-gray-800">
                        {comment.user.name}
                      </span>
                      {comment.user.role === 'admin' && (
                        <span className="px-2 py-0.5 bg-purple-100 text-purple-600 text-xs rounded-full">
                          Admin
                        </span>
                      )}
                      {comment.user.role === 'moderator' && (
                        <span className="px-2 py-0.5 bg-blue-100 text-blue-600 text-xs rounded-full">
                          Mod
                        </span>
                      )}
                      {getStatusBadge(comment)}
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-400 flex items-center">
                        <Clock size={10} className="mr-1" />
                        {formatTimeAgo(comment.created_at)}
                      </span>
                      <span className="text-xs text-gray-400 flex items-center">
                        <ThumbsUp size={10} className="mr-1" />
                        {comment.likes_count} likes
                      </span>
                      <span className="text-xs text-blue-500">
                        Post: {comment.post.title}
                      </span>
                    </div>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={16} />
                  </button>
                </div>

                {/* Comment Text */}
                <p className="text-sm text-gray-600 mb-3 whitespace-pre-wrap">
                  {comment.content}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                  {!comment.is_approved && (
                    <button
                      onClick={() => handleApproveComment(comment.id)}
                      className="text-xs text-green-600 font-medium hover:underline hover:text-green-700 flex items-center gap-1"
                    >
                      <CheckCircle size={12} />
                      Approve
                    </button>
                  )}
                  
                  {!comment.is_reported && (
                    <button
                      onClick={() => handleReportComment(comment.id)}
                      className="text-xs text-amber-600 font-medium hover:underline hover:text-amber-700 flex items-center gap-1"
                    >
                      <AlertCircle size={12} />
                      Report
                    </button>
                  )}

                  <button
                    onClick={() => handleDeleteComment(comment.id, comment.content)}
                    className="text-xs text-red-500 font-medium hover:underline hover:text-red-600 flex items-center gap-1 ml-auto"
                  >
                    <Trash2 size={12} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Summary */}
      {comments.length > 0 && (
        <div className="mt-8 pt-6 border-t border-gray-100">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Comment Statistics</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Total Comments</p>
              <p className="text-lg font-bold text-gray-800">{comments.length}</p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Approved</p>
              <p className="text-lg font-bold text-green-600">
                {comments.filter(c => c.is_approved).length}
              </p>
            </div>
            <div className="bg-amber-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Pending</p>
              <p className="text-lg font-bold text-amber-600">
                {comments.filter(c => !c.is_approved && !c.is_reported).length}
              </p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <p className="text-xs text-gray-500">Reported</p>
              <p className="text-lg font-bold text-red-600">
                {comments.filter(c => c.is_reported).length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* API Note */}
      <div className="mt-6 pt-6 border-t border-gray-100">
        <div className="flex items-start gap-2">
          <Shield size={14} className="text-purple-600 mt-0.5" />
          <div>
            <p className="text-xs text-gray-500">
              <strong>Note:</strong> Comment management is currently using local state. 
              Full API integration will be available when the comment module is implemented.
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Available API endpoints: GET /admin/comments, DELETE /admin/comments/:id
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommentsView;