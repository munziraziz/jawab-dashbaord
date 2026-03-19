// src/components/dashboard/topics/EditTopicModal.jsx
import React, { useState, useEffect } from 'react';
import { X, Hash, Tag, TrendingUp, Users, MessageSquare, Palette, Save, BarChart, Clock, Globe, Lock } from 'lucide-react';

const EditTopicModal = React.memo(({ 
  isOpen, 
  onClose, 
  topic, 
  onSave 
}) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'bg-purple-500',
    category: 'technology',
    tags: [],
    visibility: 'public',
    scheduledUpdate: false,
    updateFrequency: 'daily',
    priority: 'medium'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [changes, setChanges] = useState([]);

  // Color options
  const colors = [
    { value: 'bg-purple-500', label: 'Purple', color: '#9333ea' },
    { value: 'bg-blue-500', label: 'Blue', color: '#3b82f6' },
    { value: 'bg-green-500', label: 'Green', color: '#10b981' },
    { value: 'bg-red-500', label: 'Red', color: '#ef4444' },
    { value: 'bg-amber-500', label: 'Amber', color: '#f59e0b' },
    { value: 'bg-pink-500', label: 'Pink', color: '#ec4899' },
    { value: 'bg-indigo-500', label: 'Indigo', color: '#6366f1' },
    { value: 'bg-emerald-500', label: 'Emerald', color: '#34d399' },
  ];

  // Category options
  const categories = [
    { value: 'technology', label: 'Technology' },
    { value: 'design', label: 'Design' },
    { value: 'lifestyle', label: 'Lifestyle' },
    { value: 'entertainment', label: 'Entertainment' },
    { value: 'business', label: 'Business' },
    { value: 'education', label: 'Education' },
    { value: 'health', label: 'Health & Wellness' },
    { value: 'sports', label: 'Sports' },
  ];

  // Initialize form with topic data
  useEffect(() => {
    if (topic) {
      const initialData = {
        name: topic.name || '',
        description: topic.description || '',
        color: topic.color || 'bg-purple-500',
        category: topic.category || 'technology',
        tags: topic.tags || [],
        visibility: topic.visibility || 'public',
        scheduledUpdate: topic.scheduledUpdate || false,
        updateFrequency: topic.updateFrequency || 'daily',
        priority: topic.priority || 'medium'
      };
      
      setFormData(initialData);
      setChanges([]);
    }
  }, [topic]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => {
      const oldValue = prev[name];
      
      // Track changes
      if (oldValue !== newValue && !changes.includes(name)) {
        setChanges(prevChanges => [...prevChanges, name]);
      }
      
      return {
        ...prev,
        [name]: newValue
      };
    });
  };

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }));
      setNewTag('');
      
      if (!changes.includes('tags')) {
        setChanges(prev => [...prev, 'tags']);
      }
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
    
    if (!changes.includes('tags')) {
      setChanges(prev => [...prev, 'tags']);
    }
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
      onSave(topic.id, formData);
      setIsSubmitting(false);
      onClose();
    }, 800);
  };

  const handleClose = () => {
    if (changes.length > 0) {
      const confirmed = window.confirm('You have unsaved changes. Are you sure you want to discard them?');
      if (!confirmed) return;
    }
    
    setFormData({
      name: '',
      description: '',
      color: 'bg-purple-500',
      category: 'technology',
      tags: [],
      visibility: 'public',
      scheduledUpdate: false,
      updateFrequency: 'daily',
      priority: 'medium'
    });
    setChanges([]);
    onClose();
  };

  const getVisibilityIcon = (visibility) => {
    switch (visibility) {
      case 'private':
        return <Lock size={16} className="text-red-500" />;
      case 'restricted':
        return <Globe size={16} className="text-amber-500" />;
      default:
        return <Globe size={16} className="text-green-500" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'low':
        return 'bg-green-100 text-green-800';
      case 'medium':
        return 'bg-amber-100 text-amber-800';
      case 'high':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!isOpen || !topic) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl overflow-hidden border border-purple-100 max-h-[90vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="sticky top-0 bg-white z-10 p-6 border-b border-purple-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-xl ${topic.color}`}>
              <Hash size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">Edit Topic</h3>
              <p className="text-sm text-gray-500">Update topic details and settings</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            {changes.length > 0 && (
              <span className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
                {changes.length} change{changes.length !== 1 ? 's' : ''}
              </span>
            )}
            <button
              onClick={handleClose}
              className="p-2 hover:bg-purple-50 rounded-lg transition-colors"
              disabled={isSubmitting}
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <form onSubmit={handleSubmit} className="divide-y divide-purple-100">
          {/* Basic Information Section */}
          <div className="p-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-6">Basic Information</h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Topic Name */}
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

              {/* Category */}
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

              {/* Color Theme */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center space-x-2">
                    <Palette size={16} className="text-purple-500" />
                    <span>Color Theme</span>
                  </div>
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, color: color.value }));
                        if (!changes.includes('color')) {
                          setChanges(prev => [...prev, 'color']);
                        }
                      }}
                      className={`relative h-10 rounded-lg ${formData.color === color.value ? 'ring-2 ring-offset-2 ring-purple-500' : 'hover:opacity-90'}`}
                      style={{ backgroundColor: color.color }}
                      title={color.label}
                      disabled={isSubmitting}
                    >
                      {formData.color === color.value && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-4 h-4 bg-white rounded-full"></div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Priority Level */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['low', 'medium', 'high'].map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => {
                        setFormData(prev => ({ ...prev, priority: level }));
                        if (!changes.includes('priority')) {
                          setChanges(prev => [...prev, 'priority']);
                        }
                      }}
                      className={`px-4 py-2.5 rounded-lg text-sm font-medium capitalize transition-colors ${formData.priority === level ? getPriorityColor(level) : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      disabled={isSubmitting}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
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
                placeholder="Describe this topic in detail..."
                disabled={isSubmitting}
              />
              <div className="text-xs text-gray-500 mt-1">
                Brief description helps users understand the topic better
              </div>
            </div>
          </div>

          {/* Tags Section */}
          <div className="p-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Tags & Keywords</h4>
            <div className="mb-4">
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
                {formData.tags.length === 0 && (
                  <span className="text-sm text-gray-400 italic">No tags added yet</span>
                )}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Add a new tag..."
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

          {/* Settings Section */}
          <div className="p-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-6">Topic Settings</h4>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Visibility */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center space-x-2">
                    {getVisibilityIcon(formData.visibility)}
                    <span>Visibility</span>
                  </div>
                </label>
                <select
                  name="visibility"
                  value={formData.visibility}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                  disabled={isSubmitting}
                >
                  <option value="public">Public - Visible to all users</option>
                  <option value="restricted">Restricted - Limited visibility</option>
                  <option value="private">Private - Admin only</option>
                </select>
              </div>

              {/* Update Frequency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-purple-500" />
                    <span>Update Frequency</span>
                  </div>
                </label>
                <select
                  name="updateFrequency"
                  value={formData.updateFrequency}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border border-purple-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
                  disabled={isSubmitting}
                >
                  <option value="realtime">Real-time updates</option>
                  <option value="hourly">Hourly updates</option>
                  <option value="daily">Daily updates</option>
                  <option value="weekly">Weekly updates</option>
                </select>
              </div>

              {/* Scheduled Updates */}
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="flex items-center space-x-2 mb-1">
                      <TrendingUp size={16} className="text-purple-500" />
                      <span className="font-medium text-gray-700">Scheduled Updates</span>
                    </div>
                    <p className="text-sm text-gray-500">Automatically refresh topic data</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      name="scheduledUpdate"
                      checked={formData.scheduledUpdate}
                      onChange={handleInputChange}
                      className="sr-only peer"
                      disabled={isSubmitting}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Current Stats (Read-only) */}
          <div className="p-6 bg-purple-50">
            <h4 className="text-lg font-semibold text-gray-800 mb-4">Current Statistics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <Users size={20} className="text-purple-500" />
                  <span className="text-xs text-gray-500">Engaged</span>
                </div>
                <div className="text-2xl font-bold text-gray-800">{topic.engagedUsers.toLocaleString()}</div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <MessageSquare size={20} className="text-green-500" />
                  <span className="text-xs text-gray-500">Posts</span>
                </div>
                <div className="text-2xl font-bold text-gray-800">{topic.totalPosts.toLocaleString()}</div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <BarChart size={20} className="text-blue-500" />
                  <span className="text-xs text-gray-500">Trend</span>
                </div>
                <div className={`text-2xl font-bold ${topic.trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {topic.trend >= 0 ? '+' : ''}{topic.trend}%
                </div>
              </div>
              
              <div className="bg-white p-4 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <Clock size={20} className="text-amber-500" />
                  <span className="text-xs text-gray-500">Trending For</span>
                </div>
                <div className="text-xl font-bold text-gray-800">{topic.trendingDuration}</div>
              </div>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="sticky bottom-0 bg-white border-t border-purple-100 p-6">
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 py-3 rounded-lg border border-purple-200 text-purple-600 font-medium hover:bg-purple-50 transition-colors"
                disabled={isSubmitting}
              >
                Discard Changes
              </button>
              <button
                type="submit"
                disabled={isSubmitting || changes.length === 0}
                className="flex-1 purple-gradient hover:bg-gradient-to-r hover:from-purple-700 hover:to-purple-900 text-white font-semibold py-3 rounded-lg transition-all shadow-purple-glow hover:shadow-purple-glow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Saving Changes...</span>
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    <span>Save Changes ({changes.length})</span>
                  </>
                )}
              </button>
            </div>
            {changes.length > 0 && (
              <div className="mt-4 text-sm text-gray-500">
                <span className="font-medium">Changes detected:</span> {changes.map(change => 
                  <span key={change} className="inline-block mx-1 px-2 py-1 bg-purple-100 text-purple-600 rounded text-xs">
                    {change}
                  </span>
                )}
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
});

EditTopicModal.displayName = 'EditTopicModal';
export default EditTopicModal;
