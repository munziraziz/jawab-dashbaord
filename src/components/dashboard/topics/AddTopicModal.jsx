// src/components/dashboard/topics/AddTopicModal.jsx
import React, { useState } from 'react';
import { X, Hash, Tag, Palette, Save } from 'lucide-react';

const AddTopicModal = React.memo(({ isOpen, onClose, onAddTopic }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'bg-purple-500',
    category: 'technology',
    tags: [],
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newTag, setNewTag] = useState('');

  const colors = [
    { value: 'bg-purple-500', label: 'Purple', color: '#9333ea' },
    { value: 'bg-blue-500', label: 'Blue', color: '#3b82f6' },
    { value: 'bg-green-500', label: 'Green', color: '#10b981' },
    { value: 'bg-red-500', label: 'Red', color: '#ef4444' },
    { value: 'bg-amber-500', label: 'Amber', color: '#f59e0b' },
    { value: 'bg-pink-500', label: 'Pink', color: '#ec4899' },
  ];

  const categories = [
    { value: 'technology', label: 'Technology' },
    { value: 'design', label: 'Design' },
    { value: 'lifestyle', label: 'Lifestyle' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'business', label: 'Business' },
    { value: 'education', label: 'Education' },
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      const newTopic = {
        id: Date.now(),
        ...formData,
        trendingDuration: '2 hours',
        engagedUsers: 1000, // Default value instead of initialEngagement
        totalPosts: 100, // Default value
        trend: Math.floor(Math.random() * 30) + 5,
        createdAt: new Date().toISOString(),
        pinned: false,
        hidden: false,
      };

      onAddTopic(newTopic);
      setIsSubmitting(false);
      resetForm();
      onClose();
    }, 800);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      color: 'bg-purple-500',
      category: 'technology',
      tags: [],
    });
    setNewTag('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden border border-purple-100">
        {/* Modal Header */}
        <div className="p-6 border-b border-purple-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Hash className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800">Add New Topic</h3>
              <p className="text-sm text-gray-500">Create a new trending topic</p>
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
          {/* Basic Info */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center space-x-2">
                    <Tag size={16} className="text-purple-500" />
                    <span>Topic Name</span>
                  </div>
                </label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                    <Hash size={16} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                    placeholder="Enter topic name"
                    disabled={isSubmitting}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center space-x-2">
                    <Palette size={16} className="text-purple-500" />
                    <span>Color Theme</span>
                  </div>
                </label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, color: color.value }))}
                      className={`w-8 h-8 rounded-lg ${formData.color === color.value ? 'ring-2 ring-offset-2 ring-purple-500' : ''}`}
                      style={{ backgroundColor: color.color }}
                      title={color.label}
                      disabled={isSubmitting}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="3"
                className="w-full p-4 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                placeholder="Describe this topic..."
                disabled={isSubmitting}
              />
            </div>
          </div>

          {/* Category & Tags */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                  disabled={isSubmitting}
                >
                  {categories.map((cat) => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Removed Initial Engagement Field - This space is now empty */}
              <div></div>
            </div>

            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Related Tags
              </label>
              <div className="flex flex-wrap gap-2 mb-3">
                {formData.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-purple-100 text-purple-600 text-sm"
                  >
                    #{tag}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(tag)}
                      className="ml-2 text-purple-400 hover:text-purple-700"
                      disabled={isSubmitting}
                    >
                      <X size={12} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                  placeholder="Add a related tag..."
                  className="flex-1 px-4 py-2.5 rounded-lg border border-purple-200 focus:border-purple-500 outline-none"
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-2.5 bg-purple-100 text-purple-600 font-medium rounded-lg hover:bg-purple-200 transition-colors"
                  disabled={isSubmitting}
                >
                  Add Tag
                </button>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex space-x-3 p-6">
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
                  <span>Creating...</span>
                </>
              ) : (
                <>
                  <Save size={20} />
                  <span>Create Topic</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
});

AddTopicModal.displayName = 'AddTopicModal';
export default AddTopicModal;