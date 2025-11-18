import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { useAuth } from '@/contexts/AuthContext';
import { api } from '@/lib/api/api-client';
import { User, Mail, Save, ArrowLeft, Edit2, X, ShoppingCart, UserPlus, Briefcase, DollarSign, MessageSquare, Eye, ArrowRight, List, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useQuery } from '@tanstack/react-query';

interface UserProfileViewProps_0 {
  data?: any;
  className?: string;
  [key: string]: any;
}

function UserProfileViewComponent0({ data: propData, className }: UserProfileViewProps) {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [user, setUser] = useState<any>(propData?.user || propData?.data?.user || propData || null);
  const [loading, setLoading] = useState(!propData);
  const [saving, setSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    bio: '',
    avatar_url: '',
  });

  useEffect(() => {
    if (propData) {
      const userData = propData?.user || propData?.data?.user || propData;
      setUser(userData);
      initFormData(userData);
      setLoading(false);
    } else {
      fetchProfile();
    }
  }, [propData]);

  const initFormData = (userData: any) => {
    setFormData({
      name: userData?.raw_user_meta_data?.name || userData?.raw_user_meta_data?.full_name || userData?.email?.split('@')[0] || '',
      email: userData?.email || '',
      bio: userData?.raw_user_meta_data?.bio || '',
      avatar_url: userData?.raw_user_meta_data?.avatar_url || '',
    });
  };

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get<any>('/profile');
      if (response.data?.success && response.data?.data?.user) {
        const userData = response.data.data.user;
        setUser(userData);
        initFormData(userData);
      }
    } catch (error: any) {
      console.error('Failed to fetch profile:', error);
      toast.error('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const response = await api.put<any>('/auth/profile', {
        name: formData.name,
        bio: formData.bio,
        avatar_url: formData.avatar_url,
      });

      if (response.data?.success) {
        toast.success('Profile updated successfully');
        setEditMode(false);
        fetchProfile();
      } else {
        toast.error(response.data?.message || 'Failed to update profile');
      }
    } catch (error: any) {
      console.error('Failed to update profile:', error);
      toast.error(error.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className={`${className || ''}`}>
      <div className="grid gap-6">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal information</CardDescription>
              </div>
              {!editMode ? (
                <Button onClick={() => setEditMode(true)} variant="outline">
                  <Edit2 className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex gap-2">
                  <Button onClick={handleSave} disabled={saving}>
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="mr-2 h-4 w-4" />
                        Save
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setEditMode(false);
                      if (user) initFormData(user);
                    }}
                  >
                    <X className="mr-2 h-4 w-4" />
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-8">
              {/* Avatar Section */}
              <div className="flex flex-col items-center">
                <Avatar className="h-32 w-32">
                  <AvatarImage src={formData.avatar_url} alt={formData.name} />
                  <AvatarFallback className="text-2xl bg-blue-500 text-white">
                    {getInitials(formData.name || 'U')}
                  </AvatarFallback>
                </Avatar>
                {editMode && (
                  <div className="mt-4 w-full">
                    <Label htmlFor="avatar_url" className="text-sm">Avatar URL</Label>
                    <Input
                      id="avatar_url"
                      name="avatar_url"
                      value={formData.avatar_url}
                      onChange={handleInputChange}
                      placeholder="https://example.com/avatar.jpg"
                      className="mt-1"
                    />
                  </div>
                )}
              </div>

              {/* Form Section */}
              <div className="flex-1 space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {editMode ? (
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                    />
                  ) : (
                    <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-md">
                      <User className="h-4 w-4 text-gray-500" />
                      <span>{formData.name || 'Not set'}</span>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-md">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>{formData.email}</span>
                  </div>
                  <p className="text-xs text-gray-500">Email cannot be changed</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  {editMode ? (
                    <Textarea
                      id="bio"
                      name="bio"
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Tell us about yourself..."
                      rows={4}
                    />
                  ) : (
                    <div className="p-2 bg-gray-50 rounded-md min-h-[100px]">
                      <span className="text-gray-700">{formData.bio || 'No bio added yet'}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Account Stats Card */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Your account details and activity</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Member Since</p>
                <p className="text-lg font-semibold">
                  {user?.created_at
                    ? new Date(user.created_at).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Last Sign In</p>
                <p className="text-lg font-semibold">
                  {user?.last_sign_in_at
                    ? new Date(user.last_sign_in_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric',
                      })
                    : 'N/A'}
                </p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Account Status</p>
                <p className="text-lg font-semibold text-green-600">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-200">
          <CardHeader>
            <CardTitle className="text-red-600">Danger Zone</CardTitle>
            <CardDescription>Irreversible account actions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div>
                <p className="font-semibold">Sign Out</p>
                <p className="text-sm text-gray-500">Sign out from your account</p>
              </div>
              <Button
                variant="destructive"
                onClick={() => {
                  logout();
                  navigate('/login');
                }}
              >
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}




interface Statistic {
  title: string;
  value: string;
  icon: string;
  backgroundColor: string;
  supportingText: string;
  progress: number;
  actionLink: string;
}

interface StatisticsCardsComponent1Props {
  enrollments?: any;
  className?: string;
  [key: string]: any;
}

const StatisticsCardsComponent1: React.FC<StatisticsCardsComponent1Props> = ({
  enrollments,
  className
}) => {
  const statisticsData = enrollments || {};

  const statistics: Statistic[] = enrollments?.statistics || ([] as any[]);
  const sectionTitle = enrollments?.sectionTitle || '';
  const viewDetailsLabel = enrollments?.viewDetailsLabel || '';

  const iconMap: any = {
    ShoppingCart,
    UserPlus,
    Briefcase,
    DollarSign,
    MessageSquare,
    Eye
  };

  return (
    <div className={cn("w-full space-y-6", className)}>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{sectionTitle}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statistics.map((stat, index) => {
          const Icon = iconMap[stat.icon] || ShoppingCart;

          return (
            <Card key={index} className="hover:shadow-2xl transition-all hover:scale-105 bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-2">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold text-gray-600 dark:text-gray-400">
                  {stat.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className={cn("p-3 rounded-full shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 border-2 border-blue-700")}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                    {stat.supportingText}
                  </p>

                  <button className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline font-bold hover:scale-105 transition-all">
                    {viewDetailsLabel}
                    <ArrowRight className="h-4 w-4 ml-1" />
                  </button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};





interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  color: string;
}

interface ActivityFeedComponent2Props {
  lessonProgress?: any;
  className?: string;
  onActivityClick?: (activity: Activity) => void;
  [key: string]: any;
}

const ActivityFeedComponent2: React.FC<ActivityFeedComponent2Props> = ({ lessonProgress, className, onActivityClick }) => {
  const sourceData = lessonProgress || {};
  
  const title = lessonProgress?.compactTitle || '';
  const subtitle = lessonProgress?.compactSubtitle || '';
  const badgeText = lessonProgress?.badgeText || '';
  const activities = lessonProgress?.compactActivities || ([] as any[]);
  const activitiesLabel = lessonProgress?.activitiesLabel || ([] as any[]);
  const usersLabel = lessonProgress?.usersLabel || ([] as any[]);
  const actionsLabel = lessonProgress?.actionsLabel || '';
  const timeSpanLabel = lessonProgress?.timeSpanLabel || '';
  const statsActivities = lessonProgress?.compactStatsActivities || ([] as any[]);
  const statsUsers = lessonProgress?.compactStatsUsers || ([] as any[]);
  const statsActions = lessonProgress?.compactStatsActions || ([] as any[]);
  const statsTimeSpan = lessonProgress?.compactStatsTimeSpan || ([] as any[]);

  const handleActivityClick = (activity: Activity) => {
    if (onActivityClick) {
      onActivityClick(activity);
    } else {
      console.log('Activity clicked:', activity);
    }
  };

  return (
    <div className={cn("space-y-6", className)}>
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <List className="h-5 w-5 text-orange-600" />
                {title}
              </CardTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {subtitle}
              </p>
            </div>
            <Badge variant="secondary" className="bg-orange-100 text-orange-600">
              {badgeText}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            {activities.map((activity: Activity) => (
              <div
                key={activity.id}
                onClick={() => handleActivityClick(activity)}
                className="flex items-center justify-between py-3 px-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className={`h-2 w-2 rounded-full bg-${activity.color}-500 flex-shrink-0`} />
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="font-medium text-gray-900 dark:text-white text-sm truncate">
                      {activity.user}
                    </span>
                    <span className="text-sm text-gray-500 dark:text-gray-400 flex-shrink-0">
                      {activity.action}
                    </span>
                    <span className="font-medium text-gray-700 dark:text-gray-300 text-sm truncate">
                      {activity.target}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs text-gray-400 dark:text-gray-500">
                    {activity.time}
                  </span>
                  <ArrowRight className="h-4 w-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-600">{statsActivities}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{activitiesLabel}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">{statsUsers}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{usersLabel}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">{statsActions}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{actionsLabel}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">{statsTimeSpan}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{timeSpanLabel}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};



export default function StudentProfile() {
  const navigate = useNavigate();

  // Fetch data for each entity used by components
  
  const { data: auth_usersData, isLoading: auth_usersLoading, error: auth_usersError } = useQuery({
    queryKey: ['auth.users'],
    queryFn: async () => {
      const response = await api.get<any>('/auth.users');
      return response.data || response;
    },
    retry: false,
  });

  const { data: enrollmentsData, isLoading: enrollmentsLoading, error: enrollmentsError } = useQuery({
    queryKey: ['enrollments'],
    queryFn: async () => {
      const response = await api.get<any>('/enrollments');
      return response.data || response;
    },
    retry: false,
  });

  const { data: lesson_progressData, isLoading: lesson_progressLoading, error: lesson_progressError } = useQuery({
    queryKey: ['lesson_progress'],
    queryFn: async () => {
      const response = await api.get<any>('/lesson_progress');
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

  const isLoading = auth_usersLoading || enrollmentsLoading || lesson_progressLoading;
  const hasError = auth_usersError || enrollmentsError || lesson_progressError;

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
          <Link to="/student/courses" className="hover:text-gray-900">Student Area</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">My Profile</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-4 row-start-1">
        {/* My Profile */}
        <UserProfileViewComponent0 data={auth_usersData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-8 row-start-1">
        {/* Learning Statistics */}
        <StatisticsCardsComponent1 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-2">
        {/* Recent Activity */}
        <ActivityFeedComponent2 data={lesson_progressData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}