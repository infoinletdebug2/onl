import React, { useState, useRef, useEffect } from 'react';
import { LayoutDashboard, FolderKanban, CheckSquare, BarChart3, Users, Settings, ChevronDown, ChevronRight, Menu, X, Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, List } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';



interface SidebarNavigationProps_0 {
  courseModules?: any;
  className?: string;
  [key: string]: any;
}

function SidebarNavigationComponent0({ courseModules, className }: SidebarNavigationProps) {
  const sidebarData = courseModules || {};

  const brandName = courseModules?.brandName || '';
  const menuItems = courseModules?.menuItems || ([] as any[]);
  const userName = courseModules?.userName || '';
  const userEmail = courseModules?.userEmail || '';
  const userAvatar = courseModules?.userAvatar || '';

  const [expandedMenus, setExpandedMenus] = useState<string[]>(['projects']);

  const handleMenuClick = (item: any) => {
    console.log('Menu item clicked:', item);
  };

  const toggleSubmenu = (itemId: string) => {
    setExpandedMenus(prev =>
      prev.includes(itemId)
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getIcon = (iconName: string) => {
    const icons: any = {
      LayoutDashboard,
      FolderKanban,
      CheckSquare,
      BarChart3,
      Users,
      Settings
    };
    const Icon = icons[iconName];
    return Icon ? <Icon className="w-5 h-5" /> : null;
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={cn('w-64 bg-gradient-to-b from-white to-gray-50 dark:from-gray-800 dark:to-gray-900 border-r border-gray-200/50 dark:border-gray-700/50 flex flex-col shadow-xl', className)}>
        {/* Brand */}
        <div className="h-16 flex items-center gap-2 px-6 border-b border-gray-200/50 dark:border-gray-700/50">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
            <Play className="w-4 h-4 text-white fill-current ml-0.5" />
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">{brandName}</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-1">
            {menuItems.map((item: any) => (
              <li key={item.id}>
                <div>
                  <button
                    onClick={() => {
                      if (item.submenu) {
                        toggleSubmenu(item.id);
                      } else {
                        handleMenuClick(item);
                      }
                    }}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      item.active
                        ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    )}
                  >
                    {getIcon(item.icon)}
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge && (
                      <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                        {item.badge}
                      </span>
                    )}
                    {item.submenu && (
                      expandedMenus.includes(item.id) ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )
                    )}
                  </button>

                  {/* Submenu */}
                  {item.submenu && expandedMenus.includes(item.id) && (
                    <ul className="mt-1 ml-8 space-y-1">
                      {item.submenu.map((subItem: any) => (
                        <li key={subItem.id}>
                          <a
                            href={subItem.href}
                            onClick={(e) => {
                              e.preventDefault();
                              handleMenuClick(subItem);
                            }}
                            className="flex items-center justify-between px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                          >
                            <span>{subItem.label}</span>
                            {subItem.badge && (
                              <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                                {subItem.badge}
                              </span>
                            )}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </nav>

        {/* User Info */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <img
              src={userAvatar}
              alt={userName}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                {userName}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                {userEmail}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Sidebar Navigation - Fixed</h1>
          <p className="text-gray-600 dark:text-gray-400">Fixed sidebar with nested submenus and user profile</p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Card {i + 1}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Sample content for the main area.
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
    


interface VideoPlayerCustomComponent1Props { lessons?: any; className?: string; }
const VideoPlayerCustomComponent1: React.FC<VideoPlayerCustomComponent1Props> = ({ lessons, className }) => {
  const playerData = lessons || {};
  const videoUrl = playerData.videoUrl || lessons?.videoUrl || '';
  const posterImage = playerData.posterImage || lessons?.posterImage || '';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (videoRef.current) {
      isPlaying ? videoRef.current.pause() : videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    if (videoRef.current) {
      videoRef.current.currentTime = pos * duration;
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      videoRef.current.requestFullscreen?.();
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      setCurrentTime(video.currentTime);
      setProgress((video.currentTime / video.duration) * 100);
    };

    const handleLoadedMetadata = () => setDuration(video.duration);

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    return () => {
      video.removeEventListener('timeupdate', updateProgress);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
    };
  }, []);

  return (<>
<div className={className}>
      <div className="video-player group">
        <div className="video-wrapper">
          <video ref={videoRef} className="video-element" poster={posterImage} onClick={togglePlay}>
            <source src={videoUrl} type="video/mp4" />
          </video>
          <div className="controls-container">
            <div className="progress-bar" onClick={handleProgressClick}>
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="controls-row">
              <button onClick={togglePlay} className="control-btn">
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </button>
              <button onClick={toggleMute} className="control-btn">
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input type="range" min="0" max="1" step="0.01" value={volume} onChange={handleVolumeChange} className="volume-slider" />
              <span className="time-text flex-1">{formatTime(currentTime)} / {formatTime(duration)}</span>
              <button onClick={toggleFullscreen} className="control-btn">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>);
};


export default function CoursePlayer() {
  const navigate = useNavigate();

  // Fetch data for each entity used by components
  
  const { data: course_modulesData, isLoading: course_modulesLoading, error: course_modulesError } = useQuery({
    queryKey: ['course_modules'],
    queryFn: async () => {
      const response = await api.get<any>('/course_modules');
      return response.data || response;
    },
    retry: false,
  });

  const { data: lessonsData, isLoading: lessonsLoading, error: lessonsError } = useQuery({
    queryKey: ['lessons'],
    queryFn: async () => {
      const response = await api.get<any>('/lessons');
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

  const isLoading = course_modulesLoading || lessonsLoading;
  const hasError = course_modulesError || lessonsError;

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
          <span className="text-gray-900 font-medium">Course Player</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Course Player</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-3 row-start-1">
        {/* Course Content */}
        <SidebarNavigationComponent0 data={course_modulesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-9 row-start-1">
        {/* Lesson Content */}
        <VideoPlayerCustomComponent1 data={lessonsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}