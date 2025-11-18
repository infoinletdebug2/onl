import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MoreHorizontal, Edit, Trash2, Eye, X, Loader2, ChevronRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { api } from '@/lib/api/api-client';


interface TableProps {
  [key: string]: any;
  className?: string;
  onView?: (item: any) => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

const TableContent: React.FC<TableProps>  = ({
  className,
  onView,
  onEdit,
  onDelete
}) => {
  const navigate = useNavigate();
  const entity = 'courses';

  // Fetch data from API
  const { data: fetchedData, isLoading, error } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const response = await api.get('/courses');
      return (response as any).data || [];
    }
  });

  const [data, setData] = useState<any[]>([]);

  // Update local state when data is fetched
  React.useEffect(() => {
    if (fetchedData) {
      setData(Array.isArray(fetchedData) ? fetchedData : []);
    }
  }, [fetchedData]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; item: any | null }>({ open: false, item: null });

  const handleView = (item: any) => {
    const itemId = item.id || item._id;
    if (onView) {
      onView(item);
    } else {
      // Navigate to detail page
      navigate(`${window.location.pathname}/${itemId}`);
    }
    setOpenDropdown(null);
  };

  const handleEdit = (item: any) => {
    const itemId = item.id || item._id;
    if (onEdit) {
      onEdit(item);
    } else {
      // Navigate to edit page
      navigate(`${window.location.pathname}/${itemId}/edit`);
    }
    setOpenDropdown(null);
  };

  const handleDeleteClick = (item: any) => {
    setDeleteModal({ open: true, item });
    setOpenDropdown(null);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModal.item) return;

    const itemId = deleteModal.item.id || deleteModal.item._id;

    if (!entity) {
      console.error('Cannot delete: entity is required');
      setDeleteModal({ open: false, item: null });
      return;
    }

    try {
      // Make API call to delete the item
      await api.delete(`/${entity}/${itemId}`);

      // Remove from local state after successful deletion
      setData(data.filter(d => (d.id || d._id) !== itemId));

      // Call parent handler if provided
      if (onDelete) {
        onDelete({ id: itemId, entity });
      }

      setDeleteModal({ open: false, item: null });
    } catch (error) {
      console.error('Failed to delete item:', error);
      alert('Failed to delete item. Please try again.');
      setDeleteModal({ open: false, item: null });
    }
  };

  const toggleDropdown = (itemId: string) => {
    setOpenDropdown(openDropdown === itemId ? null : itemId);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className={cn('w-full max-w-6xl mx-auto p-4', className)}>
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
            <span className="ml-3 text-gray-600 dark:text-gray-400">Loading data...</span>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={cn('w-full max-w-6xl mx-auto p-4', className)}>
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-red-200 dark:border-red-700 overflow-hidden">
          <div className="flex flex-col items-center justify-center py-12">
            <X className="w-12 h-12 text-red-600 mb-3" />
            <span className="text-red-600 dark:text-red-400 font-medium">Failed to load data</span>
            <span className="text-sm text-gray-600 dark:text-gray-400 mt-2">{error?.message || 'An error occurred'}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className={cn('w-full max-w-6xl mx-auto p-4', className)}>
        <div className="bg-white dark:bg-gray-900 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
                  <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Id</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Title</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Level</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Price</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Enrollment Count</th>
                  <th className="w-12 py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-gray-500">
                      No data available
                    </td>
                  </tr>
                ) : (
                  data.map((item, index) => {
                    const itemId = item.id || item._id || index;
                    const id = item.id;
                const title = item.title;
                const level = item.level;
                const price = item.price;
                const enrollment_count = item.enrollment_count;

                    return (
                      <tr
                        key={itemId}
                        className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <td className="py-4 px-6">
                      <div className="text-gray-900 dark:text-gray-100 font-medium truncate max-w-xs">
                        {id}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {title}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {level}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {price}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {enrollment_count}
                    </td>
                        <td className="py-4 px-6 relative">
                          <button
                            onClick={() => toggleDropdown(itemId)}
                            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                          >
                            <MoreHorizontal className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                          </button>

                          {openDropdown === itemId && (
                            <div className="absolute right-0 top-12 z-10 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-1">
                              <button
                                onClick={() => handleView(item)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                              >
                                <Eye className="w-4 h-4" />
                                View Details
                              </button>
                              <button
                                onClick={() => handleEdit(item)}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                              >
                                <Edit className="w-4 h-4" />
                                Edit
                              </button>
                              <button
                                onClick={() => handleDeleteClick(item)}
                                className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2"
                              >
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setDeleteModal({ open: false, item: null })}
          ></div>
          <div className="relative bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Confirm Delete
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                  Are you sure you want to delete this item? This action cannot be undone.
                </p>
              </div>
              <button
                onClick={() => setDeleteModal({ open: false, item: null })}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setDeleteModal({ open: false, item: null })}
                className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};



export default function ManageCourses() {
  const navigate = useNavigate();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const response = await api.get<any>(`/courses`);
      return response.data || response;
    },
    retry: false,
    
  });

  // Use fetched data or empty fallback
  const coursesData = error ? [] : (data || []);

  // Navigation handlers for interactive components
  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    if (itemId) {
      navigate(`/courses/${itemId}`);
    }
  };

  const handleReadMore = (itemId: number | string, item: any) => {
    navigate(`/courses/${itemId}`);
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/categories/${encodeURIComponent(category)}`);
  };

  const handleAuthorClick = (authorName: string) => {
    navigate(`/authors/${encodeURIComponent(authorName)}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      {/* Page Header with Breadcrumbs */}
      <div className="space-y-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/admin/dashboard" className="hover:text-gray-900">Admin Panel</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">Manage Courses</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Manage Courses</h1>
        {error && (
          <p className="text-sm text-amber-600">Unable to load data from server</p>
        )}
      </div>

      {/* Page Content */}
      <TableContent
        courses={coursesData}
        data={coursesData}
        entity="courses"
        onPostClick={handleItemClick}
        onReadMore={handleReadMore}
        onCategoryClick={handleCategoryClick}
        onAuthorClick={handleAuthorClick}
        onReadArticle={handleReadMore}
      />
    </div>
  );
}