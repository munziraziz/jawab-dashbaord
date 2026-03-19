// src/components/dashboard/posts/EditPostModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Save, Hash, Bold, Italic, Link, Smile, Image as ImageIcon, Video, Hash as Hashtag } from 'lucide-react';

const EditPostModal = React.memo(({ 
  isOpen, 
  onClose, 
  post, 
  onSave 
}) => {
  const [formData, setFormData] = useState({
    content: '',
    tags: [],
    visibility: 'public',
    scheduled: false,
    scheduleTime: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newTag, setNewTag] = useState('');

  useEffect(() => {
    if (post) {
      setFormData({
        content: post.content || '',
        tags: post.tags || [],
        visibility: post.visibility || 'public',
        scheduled: post.scheduled || false,
        scheduleTime: post.scheduleTime || ''
      });
    }
  }, [post]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && newTag.trim()) {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      onSave(post.id, formData);
      setIsSubmitting(false);
      onClose();
    }, 800);
  };

  const handleClose = () => {
    setFormData({
      content: '',
      tags: [],
      visibility: 'public',
      scheduled: false,
      scheduleTime: ''
    });
    onClose();
  };

  if (!isOpen || !post) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-purple-100">
        {/* Modal Header */}
        <div className="p-6 border-b border-purple-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-purple-100">
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Edit Post</h3>
              <p className="text-sm text-gray-500">Update post content and settings</p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
            disabled={isSubmitting}
          >
            <X size={20} className="text-gray-500" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="divide-y divide-purple-100">
          {/* Content Editor */}
          <div className="p-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Post Content
            </label>
            <div className="border border-purple-200 rounded-lg overflow-hidden">
              {/* Editor Toolbar */}
              <div className="flex items-center space-x-2 p-3 border-b border-purple-100 bg-purple-50">
                <button type="button" className="p-2 hover:bg-white rounded">
                  <Bold size={16} className="text-gray-600" />
                </button>
                <button type="button" className="p-2 hover:bg-white rounded">
                  <Italic size={16} className="text-gray-600" />
                </button>
                <button type="button" className="p-2 hover:bg-white rounded">
                  <Link size={16} className="text-gray-600" />
                </button>
                <div className="h-4 w-px bg-purple-200"></div>
                <button type="button" className="p-2 hover:bg-white rounded">
                  <ImageIcon size={16} className="text-gray-600" />
                </button>
                <button type="button" className="p-2 hover:bg-white rounded">
                  <Video size={16} className="text-gray-600" />
                </button>
                <button type="button" className="p-2 hover:bg-white rounded">
                  <Smile size={16} className="text-gray-600" />
                </button>
              </div>
              
              {/* Textarea */}
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                rows="6"
                className="w-full p-4 border-none outline-none resize-none text-gray-700"
                placeholder="What's on your mind?"
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Tags Section */}
          <div className="p-6">
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tags & Hashtags
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1.5 rounded-full bg-purple-100 text-purple-600 text-sm"
                >
                  <Hashtag size={12} className="mr-1" />
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 text-purple-400 hover:text-purple-700"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Hash className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add a tag..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-purple-200 focus:border-purple-500 outline-none"
                  disabled={isSubmitting}
                />
              </div>
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-2.5 bg-purple-100 text-purple-600 font-medium rounded-lg hover:bg-purple-200 transition-colors"
                disabled={isSubmitting}
              >
                Add
              </button>
            </div>
          </div>

          {/* Settings Section */}
          <div className="p-6">
            <label className="block text-sm font-medium text-gray-700 mb-4">
              Post Settings
            </label>
            
            <div className="space-y-4">
              {/* Visibility */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Visibility
                </label>
                <select
                  name="visibility"
                  value={formData.visibility}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-lg border border-purple-200 focus:border-purple-500 outline-none"
                  disabled={isSubmitting}
                >
                  <option value="public">Public</option>
                  <option value="followers">Followers Only</option>
                  <option value="private">Private</option>
                </select>
              </div>

              {/* Schedule */}
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Schedule Post
                  </label>
                  <p className="text-xs text-gray-500">Set a future date to publish</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    name="scheduled"
                    checked={formData.scheduled}
                    onChange={handleInputChange}
                    className="sr-only peer"
                    disabled={isSubmitting}
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              {/* Schedule Time (Conditional) */}
              {formData.scheduled && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Schedule Time
                  </label>
                  <input
                    type="datetime-local"
                    name="scheduleTime"
                    value={formData.scheduleTime}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-purple-200 focus:border-purple-500 outline-none"
                    disabled={isSubmitting}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex space-x-3 p-6 border-t border-purple-100">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 py-3 rounded-lg border border-purple-200 text-purple-600 font-medium hover:bg-purple-50 transition-colors"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white font-semibold py-3 rounded-lg transition-all shadow-purple-glow hover:shadow-purple-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <Save size={20} />
                  <span>Save Changes</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

EditPostModal.displayName = 'EditPostModal';
export default EditPostModal;