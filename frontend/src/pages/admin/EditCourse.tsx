import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, Phone, MapPin, MoreHorizontal, Edit, Trash2, X, Loader2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '@/lib/api/api-client';



interface FormComponent0Props {
  courses?: any;
  className?: string;
  [key: string]: any;
}

const FormComponent0: React.FC<FormComponent0Props> = ({ courses, className }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);

  const sourceData = courses || {};
  
  const modernTitle = courses?.modernTitle || '';
  const modernDescription = courses?.modernDescription || '';
  const fullNameLabel = courses?.fullNameLabel || '';
  const fullNamePlaceholder = courses?.fullNamePlaceholder || '';
  const emailLabel = courses?.emailLabel || '';
  const emailPlaceholder = courses?.emailPlaceholder || '';
  const passwordLabel = courses?.passwordLabel || '';
  const passwordPlaceholder = courses?.passwordPlaceholder || '';
  const passwordHelperText = courses?.passwordHelperText || '';
  const phoneLabel = courses?.phoneLabel || '';
  const phonePlaceholder = courses?.phonePlaceholder || '';
  const countryLabel = courses?.countryLabel || '';
  const countryOptions = courses?.countryOptions || ([] as any[]);
  const dateOfBirthLabel = courses?.dateOfBirthLabel || '';
  const preferredTimeLabel = courses?.preferredTimeLabel || '';
  const favoriteColorLabel = courses?.favoriteColorLabel || '';
  const profilePictureLabel = courses?.profilePictureLabel || '';
  const experienceLevelLabel = courses?.experienceLevelLabel || '';
  const experienceBeginnerLabel = courses?.experienceBeginnerLabel || '';
  const experienceExpertLabel = courses?.experienceExpertLabel || '';
  const ratingLabel = courses?.ratingLabel || '';
  const skillsLabel = courses?.skillsLabel || '';
  const skillsPlaceholder = courses?.skillsPlaceholder || '';
  const websiteLabel = courses?.websiteLabel || '';
  const websitePlaceholder = courses?.websitePlaceholder || '';
  const genderLabel = courses?.genderLabel || '';
  const genderOptions = courses?.genderOptions || ([] as any[]);
  const accountTypeLabel = courses?.accountTypeLabel || '';
  const accountTypeOptions = courses?.accountTypeOptions || ([] as any[]);
  const interestsLabel = courses?.interestsLabel || '';
  const interestsOptions = courses?.interestsOptions || ([] as any[]);
  const notificationsLabel = courses?.notificationsLabel || ([] as any[]);
  const notificationsOptions = courses?.notificationsOptions || ([] as any[]);
  const bioLabel = courses?.bioLabel || '';
  const bioPlaceholder = courses?.bioPlaceholder || '';
  const bioHelperText = courses?.bioHelperText || '';
  const termsText = courses?.termsText || '';
  const submitButton = courses?.submitButton || '';
  const cancelButton = courses?.cancelButton || '';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    console.log('Form submitted:', { ...data, rating });
  };

  return (
    <div className={cn("bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 max-w-3xl mx-auto", className)}>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{modernTitle}</h2>
        <p className="text-gray-600 dark:text-gray-400">{modernDescription}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {fullNameLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              name="fullName"
              placeholder={fullNamePlaceholder}
              required
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {emailLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="email"
              placeholder={emailPlaceholder}
              className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {passwordLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder={passwordPlaceholder}
              className="w-full pl-12 pr-12 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{passwordHelperText}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {phoneLabel}
            </label>
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="tel"
                placeholder={phonePlaceholder}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {countryLabel} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <select className="w-full pl-12 pr-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all appearance-none">
                {countryOptions.map((option: any) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {dateOfBirthLabel}
            </label>
            <input
              type="date"
              className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {preferredTimeLabel}
            </label>
            <input
              type="time"
              className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {favoriteColorLabel}
            </label>
            <input
              type="color"
              defaultValue="#3b82f6"
              className="w-full h-12 px-2 py-1 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {profilePictureLabel}
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 dark:file:bg-blue-900 file:text-blue-700 dark:file:text-blue-300 file:font-semibold hover:file:bg-blue-100 dark:hover:file:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {experienceLevelLabel}
          </label>
          <input
            type="range"
            min="0"
            max="10"
            defaultValue="5"
            className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
            <span>{experienceBeginnerLabel}</span>
            <span>{experienceExpertLabel}</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {ratingLabel}
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className={`text-3xl transition-colors ${
                  star <= (hoveredRating || rating)
                    ? 'text-yellow-400'
                    : 'text-gray-300 dark:text-gray-600'
                }`}
              >
                ★
              </button>
            ))}
          </div>
          {rating > 0 && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">You rated: {rating} star{rating > 1 ? 's' : ''}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {skillsLabel}
          </label>
          <input
            type="text"
            placeholder={skillsPlaceholder}
            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {websiteLabel}
          </label>
          <input
            type="url"
            placeholder={websitePlaceholder}
            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            {genderLabel}
          </label>
          <div className="flex gap-3">
            {genderOptions.map((gender: string) => (
              <label key={gender} className="flex-1 cursor-pointer">
                <input type="radio" name="gender" value={gender.toLowerCase()} className="sr-only peer" />
                <div className="px-4 py-3 text-center border-2 border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-300 peer-checked:border-blue-500 peer-checked:bg-blue-500 peer-checked:text-white transition-all font-medium">
                  {gender}
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            {accountTypeLabel}
          </label>
          <div className="space-y-2">
            {accountTypeOptions.map((type: string) => (
              <label key={type} className="flex items-center cursor-pointer group">
                <input
                  type="radio"
                  name="accountType"
                  value={type.toLowerCase()}
                  className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-3 text-sm text-gray-700 dark:text-gray-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {type}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            {interestsLabel}
          </label>
          <div className="space-y-3">
            {interestsOptions.slice(0, 3).map((interest: any) => (
              <label key={interest.value} className="flex items-start p-4 border-2 border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-blue-300 dark:hover:border-blue-600 transition-all group">
                <input
                  type="checkbox"
                  value={interest.value}
                  className="w-5 h-5 mt-0.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <div className="ml-4">
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{interest.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{interest.description}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            {notificationsLabel}
          </label>
          <div className="space-y-3">
            {notificationsOptions.slice(0, 2).map((notif: any) => (
              <div key={notif.value} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-white">{notif.label}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{notif.description}</div>
                </div>
                <label className="relative inline-block cursor-pointer">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-12 h-6 bg-gray-300 dark:bg-gray-600 peer-checked:bg-blue-600 rounded-full transition-colors"></div>
                  <div className="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform peer-checked:translate-x-6"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            {bioLabel}
          </label>
          <textarea
            rows={4}
            placeholder={bioPlaceholder}
            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
          />
          <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">{bioHelperText}</p>
        </div>

        <label className="flex items-start cursor-pointer">
          <input
            type="checkbox"
            className="w-5 h-5 mt-0.5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="ml-3 text-sm text-gray-600 dark:text-gray-400">
            {termsText}
          </span>
        </label>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl transition-all transform hover:scale-[1.02] shadow-lg"
          >
            {submitButton}
          </button>
          <button
            type="button"
            className="px-6 py-3.5 border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 font-semibold rounded-xl transition-all"
          >
            {cancelButton}
          </button>
        </div>
      </form>
    </div>
  );
};




interface DataTableComponent1Props {
  [key: string]: any;
  className?: string;
  onView?: (item: any) => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

const DataTableComponent1: React.FC<DataTableComponent1Props> = ({
  className,
  onView,
  onEdit,
  onDelete
}) => {
  const navigate = useNavigate();
  const entity = 'course_modules';

  // Fetch data from API
  const { data: fetchedData, isLoading, error } = useQuery({
    queryKey: ['course_modules'],
    queryFn: async () => {
      const response = await api.get('/course_modules');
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
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Display Order</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">CategoryColor</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Featured</th>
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
                const display_order = item.display_order;
                const categoryColor = item.categoryColor;
                const featured = item.featured;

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
                      {display_order}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {categoryColor}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {featured}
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



export default function EditCourse() {
  const navigate = useNavigate();

  // Fetch data for each entity used by components
  
  const { data: coursesData, isLoading: coursesLoading, error: coursesError } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const response = await api.get<any>('/courses');
      return response.data || response;
    },
    retry: false,
  });

  const { data: course_modulesData, isLoading: course_modulesLoading, error: course_modulesError } = useQuery({
    queryKey: ['course_modules'],
    queryFn: async () => {
      const response = await api.get<any>('/course_modules');
      return response.data || response;
    },
    retry: false,
  });

  // Navigation handlers
  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    if (itemId) {
      navigate(`/posts/${itemId}`);
    }
  };

  const handleReadMore = (itemId: number | string, item?: any) => {
    navigate(`/posts/${itemId}`);
  };

  const handleCategoryClick = (category: string) => {
    navigate(`/categories/${encodeURIComponent(category)}`);
  };

  const handleAuthorClick = (authorName: string) => {
    navigate(`/authors/${encodeURIComponent(authorName)}`);
  };

  const isLoading = coursesLoading || course_modulesLoading;
  const hasError = coursesError || course_modulesError;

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
          <span className="text-gray-900 font-medium">Edit Course</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Edit Course</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-8 row-start-1">
        {/* Edit Course */}
        <FormComponent0 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-4 row-start-1">
        {/* Course Modules */}
        <DataTableComponent1 data={course_modulesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}