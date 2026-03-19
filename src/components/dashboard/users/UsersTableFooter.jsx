// src/components/dashboard/users/UsersTableFooter.jsx
import React from 'react';

const UsersTableFooter = React.memo(({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  userCount 
}) => {
  return (
    <div className="p-4 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm text-gray-500">
        Showing {userCount} of {userCount} users • Page {currentPage} of {totalPages}
      </div>
      <div className="flex items-center space-x-2">
        <button 
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1.5 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
        >
          <span>←</span>
          <span>Previous</span>
        </button>
        <div className="flex items-center space-x-1">
          {[...Array(totalPages)].map((_, index) => {
            const pageNumber = index + 1;
            return (
              <button
                key={pageNumber}
                onClick={() => onPageChange(pageNumber)}
                className={`w-8 h-8 flex items-center justify-center text-sm rounded-lg ${
                  currentPage === pageNumber
                    ? 'bg-purple-100 text-purple-600 font-medium'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                {pageNumber}
              </button>
            );
          })}
        </div>
        <button 
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1.5 text-sm text-gray-600 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-1"
        >
          <span>Next</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
});

UsersTableFooter.displayName = 'UsersTableFooter';
export default UsersTableFooter;