import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, SkipForward, SkipBack, Settings, List, ChevronRight } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';


interface VideoPlayerCustomProps { lessons?: any; className?: string; }
const VideoPlayerCustomContent: React.FC<VideoPlayerCustomProps>  = ({ lessons, className }) => {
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


export default function LessonView() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ['lessons', courseId],
    queryFn: async () => {
      const response = await api.get<any>(`/lessons/${courseId}`);
      return response.data || response;
    },
    retry: false,
    enabled: !!courseId
  });

  // Use fetched data or empty fallback
  const lessonsData = error ? {} : (data || {});

  // Navigation handlers for interactive components
  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    if (itemId) {
      navigate(`/lessons/${itemId}`);
    }
  };

  const handleReadMore = (itemId: number | string, item: any) => {
    navigate(`/lessons/${itemId}`);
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
          <Link to="/student/courses" className="hover:text-gray-900">Student Area</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">Lesson</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Lesson</h1>
        {error && (
          <p className="text-sm text-amber-600">Unable to load data from server</p>
        )}
      </div>

      {/* Page Content */}
      <VideoPlayerCustomContent
        lessons={lessonsData}
        data={lessonsData}
        entity="lessons"
        onPostClick={handleItemClick}
        onReadMore={handleReadMore}
        onCategoryClick={handleCategoryClick}
        onAuthorClick={handleAuthorClick}
        onReadArticle={handleReadMore}
      />
    </div>
  );
}