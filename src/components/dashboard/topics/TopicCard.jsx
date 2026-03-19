// src/components/dashboard/topics/TopicCard.jsx
import React, { useState, useEffect } from 'react';
import { Hash, TrendingUp, TrendingDown, Users, MessageSquare, BarChart } from 'lucide-react';
import TopicActionsDropdown from './TopicActionsDropdown';

const TopicCard = React.memo(({ 
  topic: propTopic,
  onEdit, 
  onDelete, 
  onAnalyze,
  onHide,
  onPin,
  onCopy,
  onReport,
  onShare,
  onExport,
  onFilter 
}) => {
  // State for mock data - this will be used when no prop is provided
  const [mockData, setMockData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Use propTopic if provided, otherwise use mockData
  const topic = propTopic || mockData;

  // Mock data configuration - Replace this with real API call when integrating
  const mockTopic = {
    id: 'mock-1',
    name: 'Artificial Intelligence',
    description: 'Discussions about AI advancements, machine learning models, and their impact on society and technology.',
    color: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    trend: 24.5,
    engagedUsers: 15420,
    totalPosts: 83250,
    tags: ['ai', 'machinelearning', 'tech', 'innovation', 'future'],
    trendingDuration: '3 days',
    createdAt: '2024-01-15T10:30:00Z',
    pinned: true,
    hidden: false,
    category: 'Technology'
  };

  // Simulate loading mock data
  useEffect(() => {
    if (!propTopic) { // Only use mock data if no prop is provided
      const timer = setTimeout(() => {
        setMockData(mockTopic);
        setIsLoading(false);
      }, 300); // Simulate network delay
      
      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, [propTopic]);

  const getTrendColor = (trend) => {
    return trend >= 0 ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50';
  };

  const getTrendIcon = (trend) => {
    return trend >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />;
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleCardClick = () => {
    if (!topic) return;
    onAnalyze?.(topic);
  };

  // Small Pin Icon for topic heading
  const SmallPinIcon = () => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="14" 
      height="14" 
      viewBox="0 0 24 24" 
      fill="currentColor"
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className="text-amber-500"
    >
      <path d="M12 17v5" />
      <path d="M9 10v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h12" />
      <path d="M15 9.34V6h1a2 2 0 0 0 0-4H7.89" />
      <path d="M9 6v4.66" />
    </svg>
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-6 animate-pulse overflow-hidden">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-xl bg-gray-200 relative w-10 h-10 sm:w-12 sm:h-12"></div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-200 rounded w-24 sm:w-32"></div>
              <div className="h-3 bg-gray-100 rounded w-16 sm:w-24"></div>
            </div>
          </div>
          <div className="w-8 h-8 bg-gray-200 rounded-lg"></div>
        </div>
        <div className="h-3 bg-gray-200 rounded mb-4"></div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-100 rounded-lg p-3 h-16 sm:h-20"></div>
          <div className="bg-gray-100 rounded-lg p-3 h-16 sm:h-20"></div>
        </div>
      </div>
    );
  }

  // Error state or no data
  if (!topic) {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-4 sm:p-6 overflow-hidden">
        <div className="text-center text-gray-500">
          <p>No topic data available</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`bg-white rounded-2xl border border-purple-100 p-4 sm:p-6 cursor-pointer transition-all relative overflow-hidden ${topic.hidden ? 'opacity-70' : ''}`}
      onClick={handleCardClick}
      data-mock={!propTopic ? "true" : "false"}
    >
      {/* Topic Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-2 sm:space-x-3 min-w-0 flex-1">
          <div className={`p-2 sm:p-3 rounded-xl ${topic.color} relative flex-shrink-0`}>
            <Hash size={18} className="text-white sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="flex items-center space-x-1.5 sm:space-x-2 mb-1 flex-wrap">
              <div className="flex items-center space-x-1 sm:space-x-1.5 flex-1 min-w-0">
                <h3 className="font-bold text-gray-800 truncate text-sm sm:text-base">{topic.name}</h3>
                {/* Small pin icon next to topic name when pinned */}
                {topic.pinned && (
                  <span className="flex-shrink-0" title="Pinned">
                    <SmallPinIcon />
                  </span>
                )}
              </div>
              {/* Status badges - shown inline with topic name */}
              <div className="flex items-center space-x-1 flex-shrink-0 mt-1 sm:mt-0">
                {!propTopic && (
                  <span className="px-1.5 sm:px-2 py-0.5 bg-purple-100 text-purple-800 text-xs font-medium rounded-full whitespace-nowrap">
                    Mock Data
                  </span>
                )}
                {topic.hidden && (
                  <span className="px-1.5 sm:px-2 py-0.5 bg-gray-100 text-gray-800 text-xs font-medium rounded-full whitespace-nowrap">
                    Hidden
                  </span>
                )}
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-1">
              <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getTrendColor(topic.trend)} flex-shrink-0`}>
                {getTrendIcon(topic.trend)}
                <span className="ml-1">{Math.abs(topic.trend)}%</span>
              </span>
              <span className="text-xs text-gray-500 whitespace-nowrap">7d trend</span>
            </div>
          </div>
        </div>
        
        {/* Actions Dropdown - Only three dots menu remains */}
        <div className="relative ml-1 sm:ml-2 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          <TopicActionsDropdown
            topic={topic}
            onEdit={onEdit}
            onAnalyze={onAnalyze}
            onHide={onHide}
            onPin={onPin}
            onCopy={onCopy}
            onReport={onReport}
            onDelete={onDelete}
            onShare={onShare}
            onExport={onExport}
            onFilter={onFilter}
          />
        </div>
      </div>

      {/* Topic Description */}
      <p className="text-xs sm:text-sm text-gray-600 mb-4 sm:mb-6 line-clamp-2 break-words">
        {topic.description}
      </p>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <div className="bg-purple-50 rounded-lg p-2 sm:p-3 hover:bg-purple-100 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <Users size={14} className="text-purple-500 sm:w-4 sm:h-4" />
            <span className="text-xs text-gray-500">Engaged</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-gray-800">{formatNumber(topic.engagedUsers)}</div>
          <div className="text-xs text-purple-600 mt-1 truncate">
            +{Math.floor(topic.engagedUsers * 0.12).toLocaleString()} this week
          </div>
        </div>
        
        <div className="bg-green-50 rounded-lg p-2 sm:p-3 hover:bg-green-100 transition-colors">
          <div className="flex items-center justify-between mb-1">
            <MessageSquare size={14} className="text-green-500 sm:w-4 sm:h-4" />
            <span className="text-xs text-gray-500 ">Posts</span>
          </div>
          <div className="text-lg sm:text-xl font-bold text-gray-800">{formatNumber(topic.totalPosts)}</div>
          <div className="text-xs text-green-600 mt-1 truncate">
            +{Math.floor(topic.totalPosts * 0.08).toLocaleString()} new
          </div>
        </div>
      </div>

      {/* Tags */}
      {topic.tags && topic.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
          {topic.tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index} 
              className="inline-flex items-center px-2 py-0.5 rounded-full bg-purple-50 text-purple-600 text-xs font-medium hover:bg-purple-100 transition-colors truncate max-w-[120px] sm:max-w-none"
            >
              #{tag}
            </span>
          ))}
          {topic.tags.length > 3 && (
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs font-medium truncate">
              +{topic.tags.length - 3} more
            </span>
          )}
        </div>
      )}

      {/* Time and Date Information - Now on same line */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm text-gray-500 mb-3 sm:mb-4 space-y-2 sm:space-y-0">
        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          <div className="flex items-center">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-xs font-medium whitespace-nowrap truncate">Trending for {topic.trendingDuration}</span>
          </div>
          <div className="flex items-center">
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400 mr-1.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs whitespace-nowrap truncate">{formatDate(topic.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Separator and Action Buttons */}
      <div className="border-t border-purple-100 pt-3 sm:pt-4">
        {/* Action Buttons - Without "Quick Actions" text */}
        <div className="flex items-center justify-end space-x-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(topic);
            }}
            className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors text-xs font-medium whitespace-nowrap truncate"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-3.5 sm:w-3.5 mr-1 sm:mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
            <span className="truncate">Edit</span>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAnalyze?.(topic);
            }}
            className="inline-flex items-center px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg bg-purple-50 text-purple-600 hover:bg-purple-100 transition-colors text-xs font-medium whitespace-nowrap truncate"
          >
            <BarChart size={12} className="mr-1 sm:mr-1.5 sm:w-3.5 sm:h-3.5" />
            <span className="truncate">Analyze</span>
          </button>
        </div>
      </div>
    </div>
  );
});

TopicCard.displayName = 'TopicCard';
export default TopicCard;