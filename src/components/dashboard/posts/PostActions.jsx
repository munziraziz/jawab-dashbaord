// src/components/dashboard/posts/PostActions.jsx
import React, { useState, useRef, useEffect } from 'react';
import { MoreHorizontal, Edit, Eye, EyeOff, Trash2, Flag, Share2, Copy, BarChart } from 'lucide-react';

const PostActions = React.memo(({ 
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
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAction = (action) => {
    setIsOpen(false);
    switch (action) {
      case 'edit':
        onEdit(post);
        break;
      case 'hide':
        onHide(post.id, !post.hidden);
        break;
      case 'delete':
        onDelete(post.id);
        break;
      case 'report':
        onReport(post.id);
        break;
      case 'share':
        onShare(post);
        break;
      case 'copy':
        onCopy(post);
        break;
      case 'analytics':
        onAnalytics(post);
        break;
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Actions Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
        aria-label="Post actions"
      >
        <MoreHorizontal size={18} />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-xl border border-purple-100 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="py-1">
            {/* Edit */}
            <button
              onClick={() => handleAction('edit')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              <Edit size={16} className="mr-3" />
              Edit Post
            </button>

            {/* Hide/Unhide */}
            <button
              onClick={() => handleAction('hide')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              {post.hidden ? (
                <>
                  <Eye size={16} className="mr-3" />
                  Unhide Post
                </>
              ) : (
                <>
                  <EyeOff size={16} className="mr-3" />
                  Hide Post
                </>
              )}
            </button>

            {/* Analytics */}
            <button
              onClick={() => handleAction('analytics')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              <BarChart size={16} className="mr-3" />
              View Analytics
            </button>

            {/* Share */}
            <button
              onClick={() => handleAction('share')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              <Share2 size={16} className="mr-3" />
              Share Post
            </button>

            {/* Copy Link */}
            <button
              onClick={() => handleAction('copy')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              <Copy size={16} className="mr-3" />
              Copy Link
            </button>

            <div className="border-t border-purple-100 my-1"></div>

            {/* Report */}
            <button
              onClick={() => handleAction('report')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 transition-colors"
            >
              <Flag size={16} className="mr-3" />
              Report Post
            </button>

            {/* Status Updates */}
            {onUpdateStatus && (
              <>
                <div className="border-t border-purple-100 my-1"></div>
                <button
                  onClick={() => {
                    onUpdateStatus(post.id, { post_status: 'published' });
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center px-4 py-2.5 text-sm text-green-600 hover:bg-green-50 transition-colors"
                >
                  <Eye size={16} className="mr-3" />
                  Publish Post
                </button>
                <button
                  onClick={() => {
                    onUpdateStatus(post.id, { post_status: 'draft' });
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center px-4 py-2.5 text-sm text-yellow-600 hover:bg-yellow-50 transition-colors"
                >
                  <Edit size={16} className="mr-3" />
                  Mark as Draft
                </button>
                <button
                  onClick={() => {
                    onUpdateStatus(post.id, { is_featured: !post.is_featured });
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center px-4 py-2.5 text-sm text-purple-600 hover:bg-purple-50 transition-colors"
                >
                  <MoreHorizontal size={16} className="mr-3" />
                  {post.is_featured ? 'Remove Featured' : 'Mark as Featured'}
                </button>
              </>
            )}

            {/* Delete */}
            <button
              onClick={() => handleAction('delete')}
              className="w-full flex items-center px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <Trash2 size={16} className="mr-3" />
              Delete Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
});

PostActions.displayName = 'PostActions';
export default PostActions;