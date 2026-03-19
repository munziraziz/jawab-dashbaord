// src/components/dashboard/users/UserRow.jsx
import React from 'react';
import { MoreHorizontal, Shield } from 'lucide-react';


const UserRow = React.memo(({ user, onDelete, onEdit }) => {
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      onDelete(user.id);
    }
  };

  const handleEdit = () => {
    onEdit(user);
  };

  return (

    
    <tr className="hover:bg-purple-50 transition-colors">
      <td className="p-4">
        <div className="flex items-center space-x-3">
          <img 
            src={user.img} 
            alt={user.name} 
            className="w-10 h-10 rounded-full bg-purple-200 border-2 border-white" 
          />
          <div>
            <div className="font-semibold text-gray-800">{user.name}</div>
            <div className="text-gray-500 text-xs">{user.handle}</div>
          </div>
        </div>
      </td>
      <td className="p-4 text-gray-600">
        {user.email}
      </td>
      <td className="p-4">
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold inline-flex items-center space-x-1 ${
          user.role === 'Pro' 
            ? 'bg-purple-100 text-purple-600' 
            : user.role === 'Admin' 
            ? 'bg-amber-100 text-amber-600' 
            : user.role === 'Moderator'
            ? 'bg-blue-100 text-blue-600'
            : 'bg-gray-100 text-gray-600'
        }`}>
          <Shield size={12} />
          <span>{user.role}</span>
        </span>
      </td>
      <td className="p-4">
        <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${
          user.status === 'Active' 
            ? 'text-green-600 bg-green-50' 
            : user.status === 'Suspended'
            ? 'text-red-600 bg-red-50'
            : user.status === 'Pending'
            ? 'text-yellow-600 bg-yellow-50'
            : 'text-gray-600 bg-gray-50'
        }`}>
          <span className={`w-2 h-2 rounded-full mr-2 ${
            user.status === 'Active' ? 'bg-green-500' 
            : user.status === 'Suspended' ? 'bg-red-500'
            : user.status === 'Pending' ? 'bg-yellow-500'
            : 'bg-gray-500'
          }`}></span>
          {user.status}
        </span>
      </td>
      <td className="p-4 text-gray-500">
        {user.joined}
      </td>
      <td className="p-4 text-right">
        <div className="flex items-center justify-end space-x-2">
          <button
            onClick={handleEdit}
            className="p-1.5 text-purple-600 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-colors"
            title="Edit User"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete User"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
          <button className="p-1.5 text-gray-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
            <MoreHorizontal size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
  
  
});

UserRow.displayName = 'UserRow';
export default UserRow;