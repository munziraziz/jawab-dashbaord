// src/components/dashboard/topics/TopicsGrid.jsx
import React from 'react';
import TopicCard from './TopicCard';

const TopicsGrid = React.memo(({ 
  topics, 
  viewMode,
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
  if (topics.length === 0) {
    return (
      <div className="p-12 text-center">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 20l4-16m2 16l4-16M6 9h14M4 15h14" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">No topics found</h3>
        <p className="text-gray-500">Try changing your filters or add a new topic.</p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {topics.map((topic) => (
          <div key={topic.id} className="bg-white rounded-xl border border-purple-100 p-6 hover:shadow-sm transition-shadow">
            <TopicCard
              topic={topic}
              onEdit={onEdit}
              onDelete={onDelete}
              onAnalyze={onAnalyze}
              onHide={onHide}
              onPin={onPin}
              onCopy={onCopy}
              onReport={onReport}
              onShare={onShare}
              onExport={onExport}
              onFilter={onFilter}
            />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {topics.map((topic) => (
        <TopicCard
          key={topic.id}
          topic={topic}
          onEdit={onEdit}
          onDelete={onDelete}
          onAnalyze={onAnalyze}
          onHide={onHide}
          onPin={onPin}
          onCopy={onCopy}
          onReport={onReport}
          onShare={onShare}
          onExport={onExport}
          onFilter={onFilter}
        />
      ))}
    </div>
  );
});

TopicsGrid.displayName = 'TopicsGrid';
export default TopicsGrid;