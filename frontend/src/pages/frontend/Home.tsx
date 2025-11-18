import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, CheckCircle, Heart, ShoppingCart, Eye, Star, Users, Globe, TrendingUp, Award, Zap, LucideIcon, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';


interface HeroProps_0 {
  data?: any;
  title?: string;
  subtitle?: string;
  description?: string;
  primaryCTA?: string;
  secondaryCTA?: string;
  primaryCTALink?: string;
  secondaryCTALink?: string;
  features?: string[];
  className?: string;
  onPostClick?: (item: any) => void;
  onReadMore?: (itemId: string | number, item?: any) => void;
  onCategoryClick?: (category: string) => void;
  onAuthorClick?: (authorName: string) => void;
  onReadArticle?: (itemId: string | number, item?: any) => void;
}

function HeroSectionComponent0({
  title = 'Welcome to',
  subtitle = 'Our Platform',
  description = 'Discover amazing services tailored just for you.',
  primaryCTA = 'Get Started',
  secondaryCTA = 'Learn More',
  primaryCTALink = '/services',
  secondaryCTALink = '/about',
  features = ['Easy Booking', 'Secure Payment', '24/7 Support'],
  className
}: HeroProps_0) {
  const navigate = useNavigate();

  const handlePrimaryClick = () => {
    if (primaryCTALink) {
      navigate(primaryCTALink);
    }
  };

  const handleSecondaryClick = () => {
    if (secondaryCTALink) {
      navigate(secondaryCTALink);
    }
  };

  return (
    <section className={cn('relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 dark:from-blue-900 dark:via-purple-900 dark:to-indigo-950 overflow-hidden', className)}>
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:50px_50px]"></div>

      {/* Floating Gradient Orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-400/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-[1.1]">
            {title}
            <span className="block mt-2 bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
              {subtitle}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-50/90 mb-10 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <button
              className="bg-gradient-to-r from-white to-gray-100 text-gray-900 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 shadow-2xl hover:shadow-white/50 transition-all flex items-center justify-center gap-2 group"
              onClick={handlePrimaryClick}
            >
              {primaryCTA}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              className="border-2 border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 hover:border-white/50 transition-all"
              onClick={handleSecondaryClick}
            >
              {secondaryCTA}
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/80">
            {features.map((feature: string, index: number) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-300" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
    

interface ProductGridThreeColumnComponent1Props {
  title?: string;
  entity?: string;
  data?: any[];
  limit?: number;
  className?: string;
}

const ProductGridThreeColumnComponent1: React.FC<ProductGridThreeColumnComponent1Props> = ({
  title = 'Products',
  entity = 'courses',
  data: dataProp,
  limit = 6,
  className = ''
}) => {
  const navigate = useNavigate();

  // Only fetch if data not provided
  const { data: fetchedData, isLoading, error } = useQuery({
    queryKey: [entity, limit],
    queryFn: async () => {
      const response = await api.get<any>(`/${entity}?limit=${limit}`);
      return response.data || response;
    },
    enabled: !dataProp,
  });

  const data = dataProp || fetchedData || [];

  if (isLoading) {
    return (
      <div className="w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">{title}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(limit).fill(0).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <div className="animate-pulse">
                <div className="h-48 bg-gray-200 dark:bg-gray-700" />
                <CardContent className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full p-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">{title}</h2>
        <div className="text-center py-12 text-red-600 dark:text-red-400">
          Failed to load items. Please try again.
        </div>
      </div>
    );
  }

  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    navigate(`/${entity}/${itemId}`);
  };

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(numPrice)) return price;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(numPrice);
  };

  return (
    <div className={className}>
      {title && (
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">{title}</h2>
      )}

      {data.length === 0 ? (
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          No items available
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item, index) => {
            const itemId = item.id || item._id || index;
            const name = item.name || '';
            const price = item.price || 0;
            const image = item.image_url || '';
            const description = item.description || '';
            const category = item.category || '';

            return (
              <Card
                key={itemId}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
                  {image ? (
                    <img
                      src={image}
                      alt={name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => {
                        e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=400&background=random`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-4xl">
                      📦
                    </div>
                  )}

                  {/* Category Badge */}
                  {category && (
                    <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-gray-800/90">
                      {category}
                    </Badge>
                  )}

                  {/* Hover Actions */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(item);
                      }}
                      className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all hover:scale-110"
                    >
                      <Eye className="w-5 h-5 text-gray-900 dark:text-gray-100" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all hover:scale-110"
                    >
                      <Heart className="w-5 h-5 text-gray-900 dark:text-gray-100" />
                    </button>
                    <button
                      onClick={(e) => e.stopPropagation()}
                      className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all hover:scale-110"
                    >
                      <ShoppingCart className="w-5 h-5 text-gray-900 dark:text-gray-100" />
                    </button>
                  </div>
                </div>

                {/* Content */}
                <CardContent className="p-4" onClick={() => handleItemClick(item)}>
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2 line-clamp-1">
                    {name}
                  </h3>

                  {description && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
                      {description}
                    </p>
                  )}

                  <div className="flex items-center justify-between mt-4">
                    <div className="text-xl font-bold text-gray-900 dark:text-gray-100">
                      {formatPrice(price)}
                    </div>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleItemClick(item);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};





interface Statistic {
  id: string;
  value: number;
  label: string;
  icon: string;
  suffix?: string;
  prefix?: string;
  description?: string;
}

interface StatisticsNumbersSectionComponent2Props {
  courses?: any;
  className?: string;
  [key: string]: any;
}

const statsIconMap: Record<string, LucideIcon> = {
  Users,
  Heart,
  CheckCircle,
  Globe,
  TrendingUp,
  Award,
  Zap
};

// Counter animation hook
const useCounter = (end: number, duration: number = 2000, shouldStart: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = (currentTime - startTime) / duration;

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, shouldStart]);

  return count;
};

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

const StatisticsNumbersSectionComponent2: React.FC<StatisticsNumbersSectionComponent2Props> = ({
  courses,
  className
}) => {
  const statsData = courses || {};

  const title = courses?.title || '';
  const subtitle = courses?.subtitle || '';
  const badge = courses?.badge || '';
  const statistics = courses?.statistics || ([] as any[]);

  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={cn("py-16 sm:py-20 md:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50", className)}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg border-2 border-blue-700 rounded-full">
            {badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            {title}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {statistics.map((stat: Statistic) => {
            const Icon = statsIconMap[stat.icon] || TrendingUp;

            return (
              <StatCard
                key={stat.id}
                stat={stat}
                Icon={Icon}
                isVisible={isVisible}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};

interface StatCard_2Props {
  stat: Statistic;
  Icon: LucideIcon;
  isVisible: boolean;
  [key: string]: any;
}

const StatCard_2: React.FC<StatCard_2Props> = ({ stat, Icon, isVisible }) => {
  const count = useCounter(stat.value, 2000, isVisible);

  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-xl border-2 border-blue-700 hover:scale-110 transition-all">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
        {stat.prefix}
        {formatNumber(count)}
        {stat.suffix}
      </div>
      <div className="text-lg font-bold text-gray-700 mb-1">
        {stat.label}
      </div>
      {stat.description && (
        <p className="text-sm text-gray-500 font-medium">
          {stat.description}
        </p>
      )}
    </div>
  );
};



export default function Home() {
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

  const isLoading = coursesLoading;
  const hasError = coursesError;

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
          <span className="text-gray-900 font-medium">Home</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Home</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-12 row-start-1">
        {/* Welcome to Learning Platform */}
        <HeroSectionComponent0 title="Transform Your Skills" subtitle="Learn from expert instructors with our comprehensive online courses" data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-2">
        {/* Featured Courses */}
        <ProductGridThreeColumnComponent1 title="Featured Courses" entity="courses" data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-3">
        {/* Our Impact */}
        <StatisticsNumbersSectionComponent2 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}