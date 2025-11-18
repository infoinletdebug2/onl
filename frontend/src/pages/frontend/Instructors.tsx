import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Twitter, Linkedin, Github, Mail, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';



interface TeamMember {
  id: number;
  name: string;
  role: string;
  department: string;
  photo: string;
  bio: string;
  email: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

interface CardsTeamGridProps {
  users?: any;
  className?: string;
  onMemberClick?: (member: TeamMember) => void;
  onSocialClick?: (platform: string, url: string, memberId: number) => void;
  onEmailClick?: (email: string, memberId: number) => void;
}

const CardsTeamGridContent: React.FC<CardsTeamGridProps>  = ({
  users,
  className,
  onMemberClick,
  onSocialClick,
  onEmailClick
}) => {
  const [hoveredMember, setHoveredMember] = useState<number | null>(null);

  const teamData = users || {};

  const title = users?.cardsTitle || ([] as any[]);
  const subtitle = users?.cardsSubtitle || ([] as any[]);
  const members = users?.teamMembers || ([] as any[]);

  const handleMemberClick = (member: TeamMember) => {
    if (onMemberClick) {
      onMemberClick(member);
    } else {
      console.log('Member clicked:', member.name);
    }
  };

  const handleSocialClick = (platform: string, url: string, memberId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onSocialClick) {
      onSocialClick(platform, url, memberId);
    } else {
      console.log('Social link clicked:', platform, url);
      window.open(url, '_blank');
    }
  };

  const handleEmailClick = (email: string, memberId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEmailClick) {
      onEmailClick(email, memberId);
    } else {
      console.log('Email clicked:', email);
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <div className={cn("space-y-8", className)}>
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-3">{title}</h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {members.map((member: TeamMember) => (
          <Card
            key={member.id}
            onClick={() => handleMemberClick(member)}
            onMouseEnter={() => setHoveredMember(member.id)}
            onMouseLeave={() => setHoveredMember(null)}
            className="overflow-hidden hover:shadow-2xl transition-all duration-300 cursor-pointer group"
          >
            <div className="relative h-80 overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img
                src={member.photo}
                alt={member.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity duration-300 ${hoveredMember === member.id ? 'opacity-100' : 'opacity-0'}`} />

              {hoveredMember === member.id && (
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  <button
                    onClick={(e) => handleEmailClick(member.email, member.id, e)}
                    className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all transform hover:scale-110"
                  >
                    <Mail className="h-5 w-5 text-gray-700" />
                  </button>
                  {member.socialLinks.twitter && (
                    <button
                      onClick={(e) => handleSocialClick('Twitter', member.socialLinks.twitter!, member.id, e)}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all transform hover:scale-110"
                    >
                      <Twitter className="h-5 w-5 text-blue-500" />
                    </button>
                  )}
                  {member.socialLinks.linkedin && (
                    <button
                      onClick={(e) => handleSocialClick('LinkedIn', member.socialLinks.linkedin!, member.id, e)}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all transform hover:scale-110"
                    >
                      <Linkedin className="h-5 w-5 text-blue-600" />
                    </button>
                  )}
                  {member.socialLinks.github && (
                    <button
                      onClick={(e) => handleSocialClick('GitHub', member.socialLinks.github!, member.id, e)}
                      className="p-3 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-all transform hover:scale-110"
                    >
                      <Github className="h-5 w-5 text-gray-700" />
                    </button>
                  )}
                </div>
              )}
            </div>

            <CardContent className="p-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-blue-600 transition-colors">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400 mb-3">
                {member.role}
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-3">
                {member.bio}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};



export default function Instructors() {
  const navigate = useNavigate();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['auth.users'],
    queryFn: async () => {
      const response = await api.get<any>(`/auth.users`);
      return response.data || response;
    },
    retry: false,
    
  });

  // Use fetched data or empty fallback
  const auth_usersData = error ? [] : (data || []);

  // Navigation handlers for interactive components
  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    if (itemId) {
      navigate(`/auth.users/${itemId}`);
    }
  };

  const handleReadMore = (itemId: number | string, item: any) => {
    navigate(`/auth.users/${itemId}`);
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
          <Link to="/courses" className="hover:text-gray-900">Course Catalog</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-gray-900 font-medium">Instructors</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Instructors</h1>
        {error && (
          <p className="text-sm text-amber-600">Unable to load data from server</p>
        )}
      </div>

      {/* Page Content */}
      <CardsTeamGridContent
        users={auth_usersData}
        data={auth_usersData}
        entity="auth.users"
        onPostClick={handleItemClick}
        onReadMore={handleReadMore}
        onCategoryClick={handleCategoryClick}
        onAuthorClick={handleAuthorClick}
        onReadArticle={handleReadMore}
      />
    </div>
  );
}