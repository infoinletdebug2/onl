import React, { useState } from 'react';
import { Eye, EyeOff, User, Mail, Lock, Phone, MapPin, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';



interface FormModernProps {
  courses?: any;
  className?: string;
  [key: string]: any;
}

const FormModernContent: React.FC<FormModernProps>  = ({ courses, className }) => {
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



// Mock data for form/editor components
const mockEditorData = {
  titleLabel: 'Title',
  titlePlaceholder: 'Enter your post title...',
  contentLabel: 'Content',
  contentPlaceholder: 'Write your content here...',
  categoryLabel: 'Category',
  categoryPlaceholder: 'Select a category',
  tagsLabel: 'Tags',
  tagsPlaceholder: 'Enter tags separated by commas',
  attachFilesLabel: 'Attach Files',
  pollOptionsLabel: 'Poll Options',
  addPollOptionButton: 'Add Option',
  removePollButton: 'Remove Poll',
  createPollButton: 'Create Poll',
  postButton: 'Publish',
  saveDraftButton: 'Save Draft',
  previewButton: 'Preview',
  cancelButton: 'Cancel',
  backToEditButton: 'Back to Edit',
  uploadButton: 'Upload Files',
  removeFileButton: 'Remove',
  basicEditorTitle: 'Create New Post',
  markdownEditorTitle: 'Create New Post (Markdown)',
  richEditorTitle: 'Create New Post',
  editorDescription: 'Share your thoughts with the community',
  markdownDescription: 'Use Markdown syntax for formatting',
  richDescription: 'Use the rich text editor for formatting',
  boldLabel: 'Bold',
  italicLabel: 'Italic',
  underlineLabel: 'Underline',
  codeLabel: 'Code',
  linkLabel: 'Link',
  imageLabel: 'Image',
  listLabel: 'List',
  quoteLabel: 'Quote',
  headingLabel: 'Heading',
  titleRequiredMessage: 'Title is required',
  contentRequiredMessage: 'Content is required',
  categoryRequiredMessage: 'Please select a category',
  categories: [
    { id: 1, name: 'Technology', color: 'blue' },
    { id: 2, name: 'Development', color: 'purple' },
    { id: 3, name: 'Design', color: 'pink' },
    { id: 4, name: 'Backend', color: 'green' }
  ],
  placeholder: 'What\'s on your mind?',
  initialContent: '',
  characterLimit: 280,
  extendedCharacterLimit: 5000,
  userAvatar: 'https://ui-avatars.com/api/?name=User&background=0D8ABC&color=fff',
  userName: 'Current User',
  defaultVisibility: 'public',
  visibilityOptions: [
    { value: 'public', label: 'Public' },
    { value: 'followers', label: 'Followers Only' },
    { value: 'private', label: 'Private' }
  ],
  visibilityLabel: 'Visibility',
  charactersRemainingLabel: 'characters remaining',
  pollQuestion: 'Poll Question',
  pollOption: 'Option'
};

export default function CreateCourse() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePost = async (postData: any) => {
    setIsSubmitting(true);
    try {
      // Handle file uploads if present
      let payload = postData;
      if (postData.files && postData.files.length > 0) {
        const formData = new FormData();
        Object.keys(postData).forEach(key => {
          if (key === 'files') {
            postData.files.forEach((file: any) => {
              if (file.file) {
                formData.append('files', file.file);
              }
            });
          } else if (key === 'tags' && Array.isArray(postData.tags)) {
            formData.append('tags', JSON.stringify(postData.tags));
          } else if (key === 'category' && typeof postData.category === 'object') {
            formData.append('category', JSON.stringify(postData.category));
          } else if (key === 'poll' && postData.poll) {
            formData.append('poll', JSON.stringify(postData.poll));
          } else if (typeof postData[key] === 'string') {
            formData.append(key, postData[key]);
          }
        });
        payload = formData;
      }

      const response = await api.post(`/courses`, payload);
      toast.success('Created successfully!');
      navigate(`/courses`);
    } catch (error: any) {
      console.error('Failed to create:', error);
      toast.error(error?.message || 'Failed to create');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveDraft = async (draftData: any) => {
    try {
      // Save to localStorage as draft
      const drafts = JSON.parse(localStorage.getItem('courses_drafts') || '[]');
      drafts.push({ ...draftData, id: Date.now(), savedAt: new Date().toISOString() });
      localStorage.setItem('courses_drafts', JSON.stringify(drafts));
      toast.success('Draft saved!');
    } catch (error: any) {
      console.error('Failed to save draft:', error);
      toast.error('Failed to save draft');
    }
  };

  return (
    <div className="space-y-6 p-6">
      {/* Page Header with Breadcrumbs */}
      <div className="space-y-2">
        <nav className="flex items-center space-x-2 text-sm text-gray-600">
          <Link to="/" className="hover:text-gray-900">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/admin/dashboard" className="hover:text-gray-900">Admin Panel</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">Create Course</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Create Course</h1>
      </div>

      {/* Page Content */}
      <FormModernContent
        submitButtonText="Create Course" showCancelButton cancelButtonLink="/admin/courses"
        courses={mockEditorData}
        data={mockEditorData}
        mode="edit"
        onPost={handlePost}
        onSaveDraft={handleSaveDraft}
      />
    </div>
  );
}