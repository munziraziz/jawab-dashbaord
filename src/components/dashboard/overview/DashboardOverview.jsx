// src/components/dashboard/overview/DashboardOverview.jsx
import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Crown, 
  Globe, 
  FileText, 
  MessageCircle, 
  Hash, 
  CheckCircle,
  BarChart2,
  TrendingUp,
  TrendingDown,
  Loader2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import StatCard from './StatCard';
// import dashboardApi from '../../../api/dashboardApi';

const DashboardOverview = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [timeRange, setTimeRange] = useState('week'); // week, month, year

  // Format numbers with K/M suffix
  const formatNumber = (num) => {
    if (!num && num !== 0) return '0';
    const numValue = Number(num);
    
    if (numValue >= 1000000) {
      return (numValue / 1000000).toFixed(1) + 'M';
    }
    if (numValue >= 1000) {
      return (numValue / 1000).toFixed(1) + 'K';
    }
    return numValue.toString();
  };

  // Calculate percentage change (mock for now - you can get this from API if available)
  const calculateTrend = (current, previous) => {
    if (!previous || previous === 0) return '+0%';
    const change = ((current - previous) / previous) * 100;
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(0)}%`;
  };

  // Fetch dashboard stats (Mocked)
  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Mock data for development
      setStats({
        total_users: 1250,
        active_users: 1100,
        verified_users: 1050,
        pro_users: 150,
        total_posts: 5000,
        published_posts: 4500,
        draft_posts: 500,
        total_comments: 15000,
        total_topics: 200,
        active_topics: 180,
        total_communities: 50,
        active_communities: 45,
        total_polls: 300,
        published_polls: 250,
        recent_users: 25,
        recent_posts: 150,
        trending_topics: [
          {
            topic_id: 5, topic_name: "Technology", topic_slug: "technology",
            usage_count: 450, community_count: 25, post_count: 425
          },
          {
            topic_id: 10, topic_name: "Programming", topic_slug: "programming",
            usage_count: 380, community_count: 20, post_count: 360
          },
          {
            topic_id: 15, topic_name: "Design", topic_slug: "design",
            usage_count: 320, community_count: 18, post_count: 302
          }
        ]
      });
      
    } catch (err) {
      console.error('Error fetching dashboard stats:', err);
      setError('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchDashboardStats();
  }, []);

  // Handle refresh
  const handleRefresh = () => {
    fetchDashboardStats();
  };

  // Handle time range change
  const handleTimeRangeChange = (range) => {
    setTimeRange(range);
    // Here you could fetch time-specific stats if your API supports it
  };

  // Prepare stat cards data from API response
  const getStatCardsData = () => {
    if (!stats) return [];
    
    return [
      { 
        title: 'Total Users', 
        count: formatNumber(stats.total_users), 
        icon: Users, 
        trend: calculateTrend(stats.total_users, stats.total_users * 0.88), // Mock previous
        description: `${formatNumber(stats.active_users)} active • ${formatNumber(stats.recent_users)} new this week`
      },
      { 
        title: 'Pro Users', 
        count: formatNumber(stats.pro_users), 
        icon: Crown, 
        trend: calculateTrend(stats.pro_users, stats.pro_users * 0.95), // Mock previous
        description: `${Math.round((stats.pro_users / stats.total_users) * 100)}% of total users`
      },
      { 
        title: 'Communities', 
        count: formatNumber(stats.total_communities), 
        icon: Globe, 
        trend: calculateTrend(stats.total_communities, stats.total_communities * 0.98), // Mock previous
        description: `${formatNumber(stats.active_communities)} active communities`
      },
      { 
        title: 'Total Posts', 
        count: formatNumber(stats.total_posts), 
        icon: FileText, 
        trend: calculateTrend(stats.total_posts, stats.total_posts * 0.82), // Mock previous
        description: `${formatNumber(stats.published_posts)} published • ${formatNumber(stats.recent_posts)} new this week`
      },
      { 
        title: 'Comments', 
        count: formatNumber(stats.total_comments), 
        icon: MessageCircle, 
        trend: calculateTrend(stats.total_comments, stats.total_comments * 0.85), // Mock previous
        description: `Comments across all posts`
      },
      { 
        title: 'Topics', 
        count: formatNumber(stats.total_topics), 
        icon: Hash, 
        trend: calculateTrend(stats.total_topics, stats.total_topics * 0.76), // Mock previous
        description: `${formatNumber(stats.active_topics)} active topics`
      },
      { 
        title: 'Verified Users', 
        count: formatNumber(stats.verified_users), 
        icon: CheckCircle, 
        trend: calculateTrend(stats.verified_users, stats.verified_users * 0.92), // Mock previous
        description: `${Math.round((stats.verified_users / stats.total_users) * 100)}% verification rate`
      },
      { 
        title: 'Published Polls', 
        count: formatNumber(stats.published_polls), 
        icon: BarChart2, 
        trend: calculateTrend(stats.published_polls, stats.published_polls * 0.98), // Mock previous
        description: `${formatNumber(stats.total_polls)} total polls created`
      },
    ];
  };

  // Generate mock chart data based on time range
  const generateChartData = () => {
    const dataPoints = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 12;
    return Array.from({ length: dataPoints }, (_, i) => ({
      height: Math.floor(Math.random() * 60) + 40, // Random between 40-100
      label: timeRange === 'week' 
        ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i] || `Day ${i+1}`
        : timeRange === 'month' 
        ? `Day ${i+1}`
        : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i] || `M ${i+1}`
    }));
  };

  // Loading state
  if (loading && !stats) {
    return (
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl border border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <div className="h-8 w-48 bg-gray-200 rounded-lg animate-pulse mb-2"></div>
              <div className="h-4 w-64 bg-gray-200 rounded animate-pulse"></div>
            </div>
            <div className="h-10 w-32 bg-gray-200 rounded-lg animate-pulse"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-purple-100 animate-pulse">
              <div className="flex justify-between items-start mb-4">
                <div className="h-6 w-24 bg-gray-200 rounded"></div>
                <div className="h-8 w-8 bg-gray-200 rounded-lg"></div>
              </div>
              <div className="h-10 w-20 bg-gray-200 rounded-lg mb-2"></div>
              <div className="h-4 w-32 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error state
  if (error && !stats) {
    return (
      <div className="space-y-6">
        <div className="bg-white p-8 rounded-2xl border border-purple-100">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
              <p className="text-gray-500">Welcome to your daily social analysis.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl border border-purple-100 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
            <AlertCircle className="text-red-600" size={32} />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Error Loading Dashboard</h3>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={handleRefresh}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors flex items-center gap-2 mx-auto"
          >
            <RefreshCw size={18} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const chartData = generateChartData();
  const statCardsData = getStatCardsData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-8 rounded-2xl border border-purple-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Dashboard Overview</h2>
            <p className="text-gray-500">Welcome to your daily social analysis.</p>
          </div>
          
          <div className="flex items-center gap-3">
            {loading && (
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Updating...</span>
              </div>
            )}
            
            <div className="flex items-center bg-purple-50 rounded-lg p-1">
              {['week', 'month', 'year'].map((range) => (
                <button
                  key={range}
                  onClick={() => handleTimeRangeChange(range)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    timeRange === range
                      ? 'bg-white text-purple-600 shadow-sm'
                      : 'text-gray-600 hover:text-purple-600'
                  }`}
                  disabled={loading}
                >
                  {range.charAt(0).toUpperCase() + range.slice(1)}
                </button>
              ))}
            </div>
            
            <button
              onClick={handleRefresh}
              disabled={loading}
              className="p-2 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCardsData.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts / Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        {/* User Growth Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-purple-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">User Growth</h3>
              <p className="text-sm text-gray-500">
                {timeRange === 'week' ? 'Last 7 days' : 
                 timeRange === 'month' ? 'Last 30 days' : 
                 'Last 12 months'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-sm text-green-600">
                <TrendingUp size={16} />
                <span>+12.5% growth</span>
              </div>
            </div>
          </div>
          
          {/* Chart Area */}
          <div className="h-64 flex items-end space-x-1 justify-between px-2">
            {chartData.map((item, i) => (
              <div key={i} className="w-full relative group">
                <div className="h-full flex flex-col justify-end">
                  <div className="relative">
                    <div 
                      className="w-full bg-purple-100 rounded-t-lg transition-all duration-300 group-hover:bg-purple-200"
                      style={{ height: `${item.height}%` }}
                    >
                      <div className="absolute inset-0 purple-gradient rounded-t-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                        {item.height}%
                      </div>
                      <div className="w-2 h-2 bg-gray-900 rotate-45 mx-auto -mt-1"></div>
                    </div>
                  </div>
                </div>
                <div className="text-center mt-2">
                  <span className="text-xs text-gray-400">{item.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Topics */}
        <div className="bg-white p-6 rounded-2xl border border-purple-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800">Trending Topics</h3>
            <span className="text-sm text-purple-600 bg-purple-50 px-3 py-1 rounded-full">
              {stats?.trending_topics?.length || 0} topics
            </span>
          </div>
          
          <div className="space-y-4">
            {stats?.trending_topics?.slice(0, 5).map((topic, i) => {
              const maxUsage = Math.max(...(stats.trending_topics?.map(t => t.usage_count) || [100]));
              const widthPercentage = (topic.usage_count / maxUsage) * 100;
              
              return (
                <div key={topic.topic_id} className="group">
                  <div className="flex justify-between items-center text-sm mb-1">
                    <div className="flex items-center gap-2">
                      <Hash size={14} className="text-gray-400" />
                      <span className="font-medium text-gray-700 group-hover:text-purple-600 transition-colors">
                        {topic.topic_name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">{formatNumber(topic.usage_count)} uses</span>
                      {i < 3 && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          i === 0 ? 'bg-yellow-100 text-yellow-800' :
                          i === 1 ? 'bg-gray-100 text-gray-800' :
                          'bg-orange-100 text-orange-800'
                        }`}>
                          #{i + 1}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-2 bg-purple-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full purple-gradient rounded-full transition-all duration-500"
                      style={{ width: `${widthPercentage}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{formatNumber(topic.community_count)} communities</span>
                    <span>{formatNumber(topic.post_count)} posts</span>
                  </div>
                </div>
              );
            })}
            
            {(!stats?.trending_topics || stats.trending_topics.length === 0) && (
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                  <Hash className="text-gray-400" size={24} />
                </div>
                <p className="text-gray-500">No trending topics data available</p>
              </div>
            )}
          </div>
          
          {stats?.trending_topics && stats.trending_topics.length > 5 && (
            <div className="mt-6 pt-4 border-t border-gray-100">
              <button className="w-full text-center text-sm text-purple-600 hover:text-purple-700 font-medium">
                View all {stats.trending_topics.length} topics →
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Additional Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-purple-100">
          <h4 className="font-semibold text-gray-700 mb-4">Content Overview</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Published Posts</span>
              <span className="font-semibold">{formatNumber(stats?.published_posts)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Draft Posts</span>
              <span className="font-semibold">{formatNumber(stats?.draft_posts)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Comments</span>
              <span className="font-semibold">{formatNumber(stats?.total_comments)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Published Polls</span>
              <span className="font-semibold">{formatNumber(stats?.published_polls)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-purple-100">
          <h4 className="font-semibold text-gray-700 mb-4">User Engagement</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Active Users</span>
              <span className="font-semibold">{formatNumber(stats?.active_users)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Verified Users</span>
              <span className="font-semibold">{formatNumber(stats?.verified_users)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Recent Users (7d)</span>
              <span className="font-semibold">{formatNumber(stats?.recent_users)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Recent Posts (7d)</span>
              <span className="font-semibold">{formatNumber(stats?.recent_posts)}</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-purple-100">
          <h4 className="font-semibold text-gray-700 mb-4">Platform Activity</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Active Communities</span>
              <span className="font-semibold">{formatNumber(stats?.active_communities)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Active Topics</span>
              <span className="font-semibold">{formatNumber(stats?.active_topics)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Polls</span>
              <span className="font-semibold">{formatNumber(stats?.total_polls)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Content Ratio</span>
              <span className="font-semibold">
                {stats?.total_posts && stats?.total_comments 
                  ? `1:${Math.round(stats.total_comments / stats.total_posts)}` 
                  : '1:0'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;