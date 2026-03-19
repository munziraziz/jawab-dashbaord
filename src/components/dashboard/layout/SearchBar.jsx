// src/components/dashboard/layout/SearchBar.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { Search, X, Clock, Users, Hash, Globe } from 'lucide-react';

// Mock search results data
const mockSearchData = {
  users: [
    { id: 1, name: 'Sarah Wilson', handle: '@sarahw', type: 'user' },
    { id: 2, name: 'Mike Chen', handle: '@mikey_c', type: 'user' },
    { id: 3, name: 'Jessica Day', handle: '@jess_d', type: 'user' },
  ],
  communities: [
    { id: 1, name: 'Tech Enthusiasts', members: '125k', type: 'community' },
    { id: 2, name: 'Digital Art', members: '89k', type: 'community' },
  ],
  topics: [
    { id: 1, name: '#Technology', posts: '450k', type: 'topic' },
    { id: 2, name: '#Design', posts: '320k', type: 'topic' },
    { id: 3, name: '#Minimalism', posts: '210k', type: 'topic' },
  ],
  recentSearches: ['dashboard', 'users', 'analytics', 'reports']
};

const SearchBar = React.memo(() => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [recentSearches, setRecentSearches] = useState(mockSearchData.recentSearches);
  const [loading, setLoading] = useState(false);

  // Debounced search
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults(null);
      return;
    }

    const timer = setTimeout(() => {
      performSearch(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const performSearch = useCallback((query) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const filteredResults = {
        users: mockSearchData.users.filter(item => 
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.handle.toLowerCase().includes(query.toLowerCase())
        ),
        communities: mockSearchData.communities.filter(item => 
          item.name.toLowerCase().includes(query.toLowerCase())
        ),
        topics: mockSearchData.topics.filter(item => 
          item.name.toLowerCase().includes(query.toLowerCase())
        )
      };

      setSearchResults(filteredResults);
      setLoading(false);
    }, 200);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent searches if not already there
      if (!recentSearches.includes(searchQuery.toLowerCase())) {
        setRecentSearches(prev => [searchQuery.toLowerCase(), ...prev.slice(0, 4)]);
      }
      
      // Perform search action (you can replace this with actual navigation)
      console.log('Searching for:', searchQuery);
      setIsFocused(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const handleRecentSearchClick = (term) => {
    setSearchQuery(term);
    performSearch(term);
  };

  const handleResultClick = (item) => {
    console.log('Clicked:', item);
    setSearchQuery('');
    setSearchResults(null);
    setIsFocused(false);
    
    // Add to recent searches
    if (!recentSearches.includes(item.name.toLowerCase())) {
      setRecentSearches(prev => [item.name.toLowerCase(), ...prev.slice(0, 4)]);
    }
  };

  const getResultIcon = (type) => {
    switch (type) {
      case 'user':
        return <Users className="w-4 h-4 text-purple-500" />;
      case 'community':
        return <Globe className="w-4 h-4 text-blue-500" />;
      case 'topic':
        return <Hash className="w-4 h-4 text-green-500" />;
      default:
        return <Search className="w-4 h-4 text-gray-400" />;
    }
  };




  return (
    <div className="relative">
      {/* Search Form */}
      <form onSubmit={handleSearch} className="relative">
        <div className={`hidden md:flex items-center bg-white px-3 py-2 rounded-lg border transition-all duration-200 ${
          isFocused 
            ? 'border-purple-500 shadow-purple-glow' 
            : 'border-purple-200 hover:border-purple-300'
        }`}>
          <Search size={18} className={`mr-2 ${isFocused ? 'text-purple-500' : 'text-purple-400'}`} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search users, communities, topics..."
            className="bg-transparent border-none outline-none text-sm w-64 placeholder-purple-300 text-gray-700"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={handleClearSearch}
              className="ml-2 p-1 hover:bg-purple-50 rounded"
            >
              <X size={16} className="text-gray-400" />
            </button>
          )}
        </div>
      </form>

      {/* Search Results Dropdown */}
      {(isFocused || searchQuery) && (
        <div className="absolute top-full right-0 mt-2 w-96 bg-white rounded-xl shadow-2xl border border-purple-100 z-50 animate-in slide-in-from-top-5 duration-200">
          {/* Search Results Content */}
          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center p-8">
                <div className="w-6 h-6 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              </div>
            ) : searchQuery ? (
              searchResults ? (
                <>
                  {/* Users Results */}
                  {searchResults.users.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Users</h4>
                      <div className="space-y-2">
                        {searchResults.users.map(user => (
                          <button
                            key={user.id}
                            onClick={() => handleResultClick(user)}
                            className="w-full flex items-center p-3 hover:bg-purple-50 rounded-lg transition-colors text-left group"
                          >
                            <div className="w-8 h-8 rounded-full bg-purple-200 flex items-center justify-center mr-3">
                              {getResultIcon(user.type)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-800">{user.name}</div>
                              <div className="text-xs text-gray-500">{user.handle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Communities Results */}
                  {searchResults.communities.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Communities</h4>
                      <div className="space-y-2">
                        {searchResults.communities.map(community => (
                          <button
                            key={community.id}
                            onClick={() => handleResultClick(community)}
                            className="w-full flex items-center p-3 hover:bg-purple-50 rounded-lg transition-colors text-left group"
                          >
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                              {getResultIcon(community.type)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-800">{community.name}</div>
                              <div className="text-xs text-gray-500">{community.members} members</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Topics Results */}
                  {searchResults.topics.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold text-gray-500 uppercase mb-3">Topics</h4>
                      <div className="space-y-2">
                        {searchResults.topics.map(topic => (
                          <button
                            key={topic.id}
                            onClick={() => handleResultClick(topic)}
                            className="w-full flex items-center p-3 hover:bg-purple-50 rounded-lg transition-colors text-left group"
                          >
                            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-3">
                              {getResultIcon(topic.type)}
                            </div>
                            <div className="flex-1">
                              <div className="font-medium text-gray-800">{topic.name}</div>
                              <div className="text-xs text-gray-500">{topic.posts} posts</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* No Results */}
                  {Object.values(searchResults).every(arr => arr.length === 0) && (
                    <div className="py-8 text-center">
                      <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">No results found for</p>
                      <p className="text-gray-700 font-medium">"{searchQuery}"</p>
                    </div>
                  )}
                </>
              ) : null
            ) : (
              /* Recent Searches */
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase">Recent Searches</h4>
                  <button
                    onClick={() => setRecentSearches([])}
                    className="text-xs text-purple-600 hover:text-purple-700"
                  >
                    Clear all
                  </button>
                </div>
                <div className="space-y-2">
                  {recentSearches.map((term, index) => (
                    <button
                      key={index}
                      onClick={() => handleRecentSearchClick(term)}
                      className="w-full flex items-center p-3 hover:bg-purple-50 rounded-lg transition-colors text-left group"
                    >
                      <Clock size={16} className="text-gray-400 mr-3" />
                      <span className="text-gray-700">{term}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-purple-100">
                  <p className="text-xs text-gray-500 mb-2">Try searching for:</p>
                  <div className="flex flex-wrap gap-2">
                    {['users', 'communities', 'analytics', 'reports'].map((term) => (
                      <button
                        key={term}
                        onClick={() => handleRecentSearchClick(term)}
                        className="px-3 py-1.5 text-xs bg-purple-50 text-purple-600 hover:bg-purple-100 rounded-full transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';
export default SearchBar;