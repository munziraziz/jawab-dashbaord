// src/components/dashboard/users/UsersTable.jsx
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import AddUserModal from './AddUserModal';
import EditUserModal from './EditUserModal';
import UserRow from './UserRow';
import UsersHeader from './UsersHeader';
import UsersTableFooter from './UsersTableFooter';
// import userApi from '../../../api/userApi';

const UsersTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const usersPerPage = 10;

  // Mock users data
  const mockUsers = [
    { id: 1, name: 'Admin User', handle: '@admin', email: 'admin@social.com', role: 'Admin', status: 'Active', joined: 'Jan 1, 2024', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin' },
    { id: 2, name: 'John Doe', handle: '@johndoe', email: 'john@example.com', role: 'User', status: 'Active', joined: 'Jan 5, 2024', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John' },
    { id: 3, name: 'Jane Smith', handle: '@janes', email: 'jane@example.com', role: 'Moderator', status: 'Active', joined: 'Jan 10, 2024', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jane' },
    { id: 4, name: 'Bob Wilson', handle: '@bobw', email: 'bob@example.com', role: 'User', status: 'Inactive', joined: 'Jan 15, 2024', img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob' },
  ];

  // Fetch users (Mocked)
  const fetchUsers = useCallback(async (page = 1) => {
    try {
      setLoading(true);
      setError(null);
      
      // Simulating API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      let filteredUsers = [...mockUsers];
      
      // Apply filters locally for demonstration
      if (searchTerm) {
        filteredUsers = filteredUsers.filter(u => 
          u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }
      
      if (roleFilter !== 'all') {
        filteredUsers = filteredUsers.filter(u => u.role.toLowerCase() === roleFilter.toLowerCase());
      }
      
      if (statusFilter !== 'all') {
        filteredUsers = filteredUsers.filter(u => u.status.toLowerCase() === statusFilter.toLowerCase());
      }

      setUsers(filteredUsers);
      setTotalUsers(filteredUsers.length);
      setTotalPages(Math.ceil(filteredUsers.length / usersPerPage) || 1);
      setCurrentPage(page);
      
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, roleFilter, statusFilter]);

  // Initial fetch and on filter change
  useEffect(() => {
    fetchUsers(1);
  }, [fetchUsers]);

  // Handle adding new user (Local)
  const handleAddUser = useCallback(async (userData) => {
    try {
      setLoading(true);
      
      const newUser = {
        ...userData,
        id: Date.now(),
        handle: `@${userData.name.toLowerCase().replace(/\s/g, '')}`,
        status: 'Active',
        joined: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        img: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.name}`
      };
      
      setUsers(prev => [newUser, ...prev]);
      setTotalUsers(prev => prev + 1);
      
      setSuccessMessage(`User "${userData.name}" added successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
      
    } catch (err) {
      setError('Failed to add user');
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle editing user
  const handleEditUser = useCallback((user) => {
    setSelectedUser(user);
    setShowEditUserModal(true);
  }, []);

  const handleSaveEdit = useCallback(async (userId, updatedData) => {
    try {
      setLoading(true);
      // Update user via API (you might need to add updateUser method to your API)
      // const response = await userApi.updateUser(userId, updatedData);
      
      // For now, update locally until you add the API method
      setUsers(prev => prev.map(user => 
        user.id === userId 
          ? { 
              ...user, 
              ...updatedData,
              img: `https://api.dicebear.com/7.x/avataaars/svg?seed=${updatedData.name}`
            }
          : user
      ));
      
      setSuccessMessage(`User "${updatedData.name}" updated successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
      
    } catch (err) {
      console.error('Error updating user:', err);
      setError('Failed to update user');
      setTimeout(() => setError(null), 3000);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleDeleteUser = useCallback((userId) => {
    const userToDelete = users.find(user => user.id === userId);
    if (window.confirm(`Are you sure you want to delete ${userToDelete?.name}?`)) {
      // In a real app, you would call an API endpoint to delete the user
      // For now, we'll update the local state
      setUsers(prev => prev.filter(user => user.id !== userId));
      setTotalUsers(prev => prev - 1);
      setSuccessMessage(`User "${userToDelete?.name}" deleted successfully!`);
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  }, [users]);

  const handlePageChange = useCallback((page) => {
    if (page >= 1 && page <= totalPages) {
      fetchUsers(page);
    }
  }, [totalPages, fetchUsers]);

  const handleSearch = useCallback((term) => {
    setSearchTerm(term);
  }, []);

  const handleRoleFilter = useCallback((role) => {
    setRoleFilter(role);
  }, []);

  const handleStatusFilter = useCallback((status) => {
    setStatusFilter(status);
  }, []);

  // Render loading state
  if (loading && users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-8">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  // Render error state
  if (error && users.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-purple-100 p-8">
        <div className="flex flex-col items-center justify-center py-12">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <span className="text-red-600 text-2xl">!</span>
          </div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => fetchUsers(1)}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Success Message */}
      {successMessage && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 shadow-lg">
            <span className="text-green-800 font-medium">{successMessage}</span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 shadow-lg">
            <span className="text-red-800 font-medium">{error}</span>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      <AddUserModal 
        isOpen={showAddUserModal}
        onClose={() => setShowAddUserModal(false)}
        onAddUser={handleAddUser}
        loading={loading}
      />

      {/* Edit User Modal */}
      <EditUserModal 
        isOpen={showEditUserModal}
        onClose={() => {
          setShowEditUserModal(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        onSave={handleSaveEdit}
        loading={loading}
      />

      {/* Main Users Table */}
      <div className="bg-white rounded-2xl border border-purple-100 overflow-hidden">
        <UsersHeader 
          userCount={totalUsers}
          onAddClick={() => setShowAddUserModal(true)}
          onSearch={handleSearch}
          onRoleFilter={handleRoleFilter}
          onStatusFilter={handleStatusFilter}
          loading={loading}
        />
        
        {loading && users.length > 0 && (
          <div className="p-4 border-b border-purple-100 bg-purple-50/50">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 border-2 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <span className="text-sm text-gray-600">Updating...</span>
            </div>
          </div>
        )}
        
        <div className="overflow-x-auto">
          {users.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <span className="text-gray-400 text-2xl">👤</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No users found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || roleFilter !== 'all' || statusFilter !== 'all' 
                  ? 'Try changing your search or filters'
                  : 'Start by adding your first user'}
              </p>
              <button
                onClick={() => setShowAddUserModal(true)}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Add First User
              </button>
            </div>
          ) : (
            <>
              <table className="w-full text-left border-collapse">
                <thead className="bg-purple-50 text-gray-500 text-xs uppercase font-medium">
                  <tr>
                    <th className="p-4">User</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Joined</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-purple-100 text-sm">
                  {users.map((user) => (
                    <UserRow
                      key={user.id}
                      user={user}
                      onDelete={handleDeleteUser}
                      onEdit={handleEditUser}
                    />
                  ))}
                </tbody>
              </table>

              {/* Table Footer */}
              <UsersTableFooter
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                userCount={totalUsers}
                loading={loading}
              />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default React.memo(UsersTable);