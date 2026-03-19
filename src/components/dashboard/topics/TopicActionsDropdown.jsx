// src/components/dashboard/topics/TopicActionsDropdown.jsx
import React, { useState, useRef, useEffect } from 'react';
import { 
  MoreHorizontal, 
  Edit, 
  BarChart, 
  Eye, 
  EyeOff, 
  Copy, 
  Flag, 
  Trash2, 
  Share2, 
  Download, 
  Filter,
  Pin
} from 'lucide-react';

// Custom Unpin icon (since lucide-react doesn't have it)
const Unpin = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <line x1="2" y1="2" x2="22" y2="22" />
    <path d="M12 17v5" />
    <path d="M9 10v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h12" />
    <path d="M15 9.34V6h1a2 2 0 0 0 0-4H7.89" />
    <path d="M9 6v4.66" />
  </svg>
);

const TopicActionsDropdown = React.memo(({ 
  topic, 
  onEdit, 
  onAnalyze, 
  onHide,
  onPin,
  onCopy,
  onReport,
  onDelete,
  onShare,
  onExport,
  onFilter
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

  const handleAction = (action, e) => {
    e?.stopPropagation();
    setIsOpen(false);
    
    switch (action) {
      case 'edit':
        onEdit(topic);
        break;
      case 'analyze':
        onAnalyze(topic);
        break;
      case 'hide':
        onHide(topic.id, !topic.hidden);
        break;
      case 'pin':
        onPin(topic.id, !topic.pinned);
        break;
      case 'copy':
        onCopy(topic);
        break;
      case 'report':
        onReport(topic.id);
        break;
      case 'delete':
        onDelete(topic.id);
        break;
      case 'share':
        onShare(topic);
        break;
      case 'export':
        onExport(topic);
        break;
      case 'filter':
        onFilter(topic);
        break;
      default:
        break;
    }
  };

  const menuItems = [
    {
      id: 'edit',
      label: 'Edit Topic',
      icon: Edit,
      color: 'text-blue-600 hover:bg-blue-50',
      show: true
    },
    {
      id: 'analyze',
      label: 'View Analytics',
      icon: BarChart,
      color: 'text-purple-600 hover:bg-purple-50',
      show: true
    },
    {
      id: 'hide',
      label: topic.hidden ? 'Unhide Topic' : 'Hide Topic',
      icon: topic.hidden ? Eye : EyeOff,
      color: 'text-amber-600 hover:bg-amber-50',
      show: true
    },
    {
      id: 'pin',
      label: topic.pinned ? 'Unpin from Top' : 'Pin to Top',
      icon: topic.pinned ? Unpin : Pin,
      color: 'text-green-600 hover:bg-green-50',
      show: true
    },
    {
      id: 'copy',
      label: 'Copy Topic Link',
      icon: Copy,
      color: 'text-gray-600 hover:bg-gray-50',
      show: true
    },
    {
      id: 'share',
      label: 'Share Topic',
      icon: Share2,
      color: 'text-indigo-600 hover:bg-indigo-50',
      show: true
    },
    {
      id: 'filter',
      label: 'Filter by Topic',
      icon: Filter,
      color: 'text-cyan-600 hover:bg-cyan-50',
      show: true
    },
    {
      id: 'export',
      label: 'Export Data',
      icon: Download,
      color: 'text-emerald-600 hover:bg-emerald-50',
      show: true
    },
    {
      type: 'divider',
      show: true
    },
    {
      id: 'report',
      label: 'Report Topic',
      icon: Flag,
      color: 'text-orange-600 hover:bg-orange-50',
      show: true
    },
    {
      id: 'delete',
      label: 'Delete Topic',
      icon: Trash2,
      color: 'text-red-600 hover:bg-red-50',
      show: true
    }
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Three Dots Button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors group"
        aria-label="Topic actions"
      >
        <MoreHorizontal size={18} />
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          More actions
        </div>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-1 w-56 bg-white rounded-xl shadow-2xl border border-purple-100 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="py-2">
            {/* Menu Header */}
            <div className="px-4 py-2 border-b border-purple-100 mb-1">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${topic.color}`}></div>
                <span className="font-medium text-gray-800 text-sm truncate">{topic.name}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {topic.engagedUsers.toLocaleString()} engaged users
              </div>
            </div>

            {/* Menu Items */}
            <div className="max-h-80 overflow-y-auto">
              {menuItems.filter(item => item.show).map((item, index) => {
                if (item.type === 'divider') {
                  return <div key={`divider-${index}`} className="border-t border-purple-100 my-1"></div>;
                }

                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={(e) => handleAction(item.id, e)}
                    className={`w-full flex items-center px-4 py-2.5 text-sm transition-colors ${item.color}`}
                  >
                    <Icon size={16} className="mr-3" />
                    <span>{item.label}</span>
                    {item.id === 'pin' && topic.pinned && (
                      <span className="ml-auto text-xs bg-green-100 text-green-800 px-1.5 py-0.5 rounded">Pinned</span>
                    )}
                    {item.id === 'hide' && topic.hidden && (
                      <span className="ml-auto text-xs bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">Hidden</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick Actions Footer */}
            <div className="border-t border-purple-100 mt-1 pt-2">
              <div className="px-4 py-2">
                <div className="text-xs text-gray-500 mb-2">Quick Actions</div>
                <div className="flex space-x-2">
                  <button
                    onClick={(e) => handleAction('analyze', e)}
                    className="flex-1 flex items-center justify-center p-2 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition-colors text-xs"
                    title="Analytics"
                  >
                    <BarChart size={14} />
                  </button>
                  <button
                    onClick={(e) => handleAction('share', e)}
                    className="flex-1 flex items-center justify-center p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors text-xs"
                    title="Share"
                  >
                    <Share2 size={14} />
                  </button>
                  <button
                    onClick={(e) => handleAction('export', e)}
                    className="flex-1 flex items-center justify-center p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors text-xs"
                    title="Export"
                  >
                    <Download size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

TopicActionsDropdown.displayName = 'TopicActionsDropdown';
export default TopicActionsDropdown;