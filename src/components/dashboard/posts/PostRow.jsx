// src/components/dashboard/posts/PostRow.jsx
import React from 'react';
import { MessageCircle, Heart, Share2, Globe, Image as ImageIcon, Video, Lock, Clock } from 'lucide-react';
import PostActions from './PostActions';

const PostRow = React.memo(({ 
  post, 
  onEdit, 
  onHide, 
  onDelete,
  onReport,
  onShare,
  onCopy,
  onAnalytics,
  onUpdateStatus
}) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getVisibilityIcon = (visibility) => {
    switch (visibility) {
      case 'private':
        return <Lock size={12} className="text-gray-400" />;
      case 'followers':
        return <Globe size={12} className="text-blue-400" />;
      default:
        return <Globe size={12} className="text-green-400" />;
    }
  };

  return (
    <div className={`p-6 hover:bg-purple-50 transition-colors border-b border-purple-100 last:border-b-0 ${post.hidden ? 'opacity-60' : ''}`}>
      <div className="flex gap-4">
        {/* Author Avatar */}
        <div className="w-12 h-12 rounded-full bg-purple-200 flex-shrink-0 overflow-hidden border-2 border-white">
          <img 
            src={post.author.avatar} 
            alt={post.author.name} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Post Content */}
        <div className="flex-1">
          {/* Post Header */}
          <div className="flex justify-between items-start mb-2">
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-gray-800">{post.author.name}</span>
                <span className="text-gray-400 text-sm">@{post.author.username}</span>
                <span className="text-gray-400 text-sm">•</span>
                <span className="text-gray-400 text-sm">{formatTime(post.timestamp)}</span>
                {post.hidden && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800">
                    <Clock size={10} className="mr-1" />
                    Hidden
                  </span>
                )}
              </div>
              <div className="flex items-center space-x-3 mt-1">
                <span className="inline-flex items-center text-xs text-gray-500">
                  {getVisibilityIcon(post.visibility)}
                  <span className="ml-1 capitalize">{post.visibility}</span>
                </span>
                {post.scheduled && (
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    Scheduled
                  </span>
                )}
              </div>
            </div>

            {/* Actions Dropdown */}
            <PostActions
              post={post}
              onEdit={onEdit}
              onHide={onHide}
              onDelete={onDelete}
              onReport={onReport}
              onShare={onShare}
              onCopy={onCopy}
              onAnalytics={onAnalytics}
              onUpdateStatus={onUpdateStatus}
            />
          </div>

          {/* Post Body */}
          <p className="text-gray-600 mb-4 leading-relaxed">
            {post.content}
          </p>

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, index) => (
                <span 
                  key={index} 
                  className="inline-flex items-center px-2.5 py-1 rounded-full bg-purple-50 text-purple-600 text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Media Preview */}
          {post.media && (
            <div className="mb-4 rounded-lg bg-purple-100 border border-purple-200 overflow-hidden">
              {post.media.type === 'image' ? (
                <div className="h-48 w-full flex items-center justify-center text-purple-400">
                  <ImageIcon size={32} />
                  <span className="ml-2">Image Preview</span>
                </div>
              ) : (
                <div className="h-48 w-full flex items-center justify-center text-purple-400">
                  <Video size={32} />
                  <span className="ml-2">Video Preview</span>
                </div>
              )}
            </div>
          )}

          {/* Status Badges */}
          <div className="flex items-center space-x-2 mb-2">
            {post.post_status === 'draft' && (
              <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full">
                Draft
              </span>
            )}
            {post.post_status === 'archived' && (
              <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded-full">
                Archived
              </span>
            )}
            {post.is_featured && (
              <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">
                Featured
              </span>
            )}
            {post.is_reported && (
              <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                Reported
              </span>
            )}
          </div>

          {/* Post Stats */}
          <div className="flex items-center space-x-6 text-gray-400 text-sm">
            <button className="flex items-center hover:text-purple-600 transition-colors">
              <MessageCircle size={16} className="mr-1.5" />
              {post.stats.comments}
            </button>
            <button className="flex items-center hover:text-red-500 transition-colors">
              <Heart size={16} className="mr-1.5" />
              {post.stats.likes}
            </button>
            <button className="flex items-center hover:text-blue-500 transition-colors">
              <Share2 size={16} className="mr-1.5" />
              {post.stats.shares}
            </button>
            <div className="text-xs text-gray-500 ml-auto">
              {post.stats.views.toLocaleString()} views
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

PostRow.displayName = 'PostRow';
export default PostRow;