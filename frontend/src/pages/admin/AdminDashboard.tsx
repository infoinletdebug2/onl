import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, TrendingUp, Activity, Clock, Eye, ArrowUpRight, ArrowDownRight, Download, MoreHorizontal, Edit, Trash2, X, Loader2, List, ArrowRight, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '@/lib/api/api-client';
import { Badge } from '@/components/ui/badge';



interface Metric {
  label: string;
  currentValue: string;
  previousValue: string;
  changePercentage: number;
  trend: 'up' | 'down';
  icon: string;
  timePeriod: string;
  drillDownLink: string;
}

interface AnalyticsOverviewCardsComponent0Props {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const AnalyticsOverviewCardsComponent0: React.FC<AnalyticsOverviewCardsComponent0Props> = ({
  courses,
  className,
  onViewSalesData,
  onRefreshAnalytics,
  onLoadAnalytics
}) => {
  const analyticsData = courses || {};

  const metrics: Metric[] = courses?.metrics || ([] as any[]);
  const sectionTitle = courses?.sectionTitle || '';
  const viewDetailsLabel = courses?.viewDetailsLabel || '';

  const iconMap: any = {
    DollarSign,
    Users,
    TrendingUp,
    Activity,
    Clock,
    Eye
  };

  return (
    <div className={cn("w-full space-y-6 bg-gradient-to-br from-gray-50 via-blue-50/20 to-purple-50/20 dark:from-gray-900 dark:via-blue-900/10 dark:to-purple-900/10 p-6 rounded-3xl", className)}>
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-gray-100 dark:to-gray-300 bg-clip-text text-transparent">{sectionTitle}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metrics.map((metric: any, index: number) => {
          const Icon = iconMap[metric.icon] || TrendingUp;
          const isPositive = metric.trend === 'up';
          const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight;

          return (
            <Card key={index} className="rounded-2xl shadow-xl border border-gray-200/50 dark:border-gray-700/50 bg-gradient-to-br from-white via-blue-50/30 to-white dark:from-gray-800 dark:via-blue-900/20 dark:to-gray-800 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  {metric.label}
                </CardTitle>
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 dark:from-blue-600 dark:to-blue-700 flex items-center justify-center shadow-lg">
                  <Icon className="h-5 w-5 text-white" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                  {metric.currentValue}
                </div>
                <div className="flex items-center mt-2 text-xs">
                  <TrendIcon
                    className={cn(
                      "h-4 w-4 mr-1",
                      isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                    )}
                  />
                  <span className={cn(
                    "font-medium",
                    isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
                  )}>
                    {Math.abs(metric.changePercentage)}%
                  </span>
                  <span className="text-gray-500 dark:text-gray-400 ml-1">
                    {metric.timePeriod}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};





interface DataPoint {
  label: string;
  value: number;
}

interface Series {
  name: string;
  color: string;
  data: DataPoint[];
}

interface DataVizLineChartComponent1Props {
  enrollments?: any;
  className?: string;
  onDataPointClick?: (point: any) => void;
  onDataPointHover?: (point: any) => void;
  onLegendClick?: (series: string) => void;
  onZoom?: (range: any) => void;
  onExport?: () => void;
}

const DataVizLineChartComponent1: React.FC<DataVizLineChartComponent1Props> = ({
  enrollments,
  className
}) => {
  const sourceData = enrollments || {};

  const chartTitle = enrollments?.chartTitle || '';
  const dataSeries: Series[] = enrollments?.dataSeries || ([] as any[]);
  const showGrid = enrollments?.showGrid || '';
  const exportLabel = enrollments?.exportLabel || '';

  const [hoveredPoint, setHoveredPoint] = useState<{ seriesIndex: number; pointIndex: number } | null>(null);

  const series = dataSeries && dataSeries.length > 0 ? dataSeries[0] : { name: '', color: '#3b82f6', data: [] };
  const maxValue = series.data.length > 0 ? Math.max(...series.data.map(d => d.value)) : 100;
  const chartHeight = 300;
  const chartWidth = 800;
  const padding = { top: 20, right: 40, bottom: 40, left: 60 };

  const scaleY = (value: number) => {
    return chartHeight - padding.bottom - ((value / maxValue) * (chartHeight - padding.top - padding.bottom));
  };

  const scaleX = (index: number) => {
    const width = chartWidth - padding.left - padding.right;
    return padding.left + (index * (width / (series.data.length - 1)));
  };

  const pathData = series.data
    .map((point, index) => {
      const x = scaleX(index);
      const y = scaleY(point.value);
      return index === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{chartTitle}</CardTitle>
          <button className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            <Download className="h-4 w-4" />
            {exportLabel}
          </button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-full overflow-x-auto">
          <svg
            width={chartWidth}
            height={chartHeight}
            className="w-full"
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          >
            {/* Grid lines */}
            {showGrid && [0, 0.25, 0.5, 0.75, 1].map((fraction, i) => {
              const y = chartHeight - padding.bottom - (fraction * (chartHeight - padding.top - padding.bottom));
              return (
                <g key={i}>
                  <line
                    x1={padding.left}
                    y1={y}
                    x2={chartWidth - padding.right}
                    y2={y}
                    stroke="#e5e7eb"
                    strokeWidth="1"
                    strokeDasharray="4"
                  />
                  <text
                    x={padding.left - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="text-xs fill-gray-600 dark:fill-gray-400"
                  >
                    {Math.round(maxValue * fraction).toLocaleString()}
                  </text>
                </g>
              );
            })}

            {/* X-axis */}
            <line
              x1={padding.left}
              y1={chartHeight - padding.bottom}
              x2={chartWidth - padding.right}
              y2={chartHeight - padding.bottom}
              stroke="#d1d5db"
              strokeWidth="2"
            />

            {/* Y-axis */}
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={chartHeight - padding.bottom}
              stroke="#d1d5db"
              strokeWidth="2"
            />

            {/* Line path */}
            <path
              d={pathData}
              fill="none"
              stroke={series.color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Data points */}
            {series.data.map((point, index) => {
              const x = scaleX(index);
              const y = scaleY(point.value);
              const isHovered = hoveredPoint?.pointIndex === index;

              return (
                <g key={index}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered ? 6 : 4}
                    fill={series.color}
                    stroke="white"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint({ seriesIndex: 0, pointIndex: index })}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />

                  {/* X-axis labels */}
                  <text
                    x={x}
                    y={chartHeight - padding.bottom + 20}
                    textAnchor="middle"
                    className="text-xs fill-gray-600 dark:fill-gray-400"
                  >
                    {point.label}
                  </text>

                  {/* Tooltip */}
                  {isHovered && (
                    <g>
                      <rect
                        x={x - 40}
                        y={y - 40}
                        width="80"
                        height="30"
                        rx="4"
                        fill="rgb(31, 41, 55)"
                        opacity="0.9"
                      />
                      <text
                        x={x}
                        y={y - 28}
                        textAnchor="middle"
                        className="text-xs fill-white font-medium"
                      >
                        {point.label}
                      </text>
                      <text
                        x={x}
                        y={y - 16}
                        textAnchor="middle"
                        className="text-xs fill-white"
                      >
                        {point.value.toLocaleString()}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </CardContent>
    </Card>
  );
};




interface DataTableComponent2Props {
  [key: string]: any;
  className?: string;
  onView?: (item: any) => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

const DataTableComponent2: React.FC<DataTableComponent2Props> = ({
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
                  <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Title</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Enrollment Count</th>
                <th className="text-left py-4 px-6 font-medium text-gray-900 dark:text-gray-100">Rating</th>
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
                    const title = item.title;
                const enrollment_count = item.enrollment_count;
                const rating = item.rating;
                const categoryColor = item.categoryColor;
                const featured = item.featured;

                    return (
                      <tr
                        key={itemId}
                        className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                      >
                        <td className="py-4 px-6">
                      <div className="text-gray-900 dark:text-gray-100 font-medium truncate max-w-xs">
                        {title}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {enrollment_count}
                    </td>
                    <td className="py-4 px-6 text-gray-600 dark:text-gray-300">
                      {rating}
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





interface Activity {
  id: number;
  user: string;
  action: string;
  target: string;
  time: string;
  color: string;
}

interface ActivityFeedComponent3Props {
  enrollments?: any;
  className?: string;
  onActivityClick?: (activity: Activity) => void;
  [key: string]: any;
}

const ActivityFeedComponent3: React.FC<ActivityFeedComponent3Props> = ({ enrollments, className, onActivityClick }) => {
  const sourceData = enrollments || {};
  
  const title = enrollments?.compactTitle || '';
  const subtitle = enrollments?.compactSubtitle || '';
  const badgeText = enrollments?.badgeText || '';
  const activities = enrollments?.compactActivities || ([] as any[]);
  const activitiesLabel = enrollments?.activitiesLabel || ([] as any[]);
  const usersLabel = enrollments?.usersLabel || ([] as any[]);
  const actionsLabel = enrollments?.actionsLabel || '';
  const timeSpanLabel = enrollments?.timeSpanLabel || '';
  const statsActivities = enrollments?.compactStatsActivities || ([] as any[]);
  const statsUsers = enrollments?.compactStatsUsers || ([] as any[]);
  const statsActions = enrollments?.compactStatsActions || ([] as any[]);
  const statsTimeSpan = enrollments?.compactStatsTimeSpan || ([] as any[]);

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



export default function AdminDashboard() {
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

  const { data: enrollmentsData, isLoading: enrollmentsLoading, error: enrollmentsError } = useQuery({
    queryKey: ['enrollments'],
    queryFn: async () => {
      const response = await api.get<any>('/enrollments');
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

  const isLoading = coursesLoading || enrollmentsLoading;
  const hasError = coursesError || enrollmentsError;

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
          <span className="text-gray-900 font-medium">Dashboard</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-12 row-start-1">
        {/* Platform Overview */}
        <AnalyticsOverviewCardsComponent0 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-8 row-start-2">
        {/* Enrollment Trends */}
        <DataVizLineChartComponent1 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-4 row-start-2">
        {/* Top Performing Courses */}
        <DataTableComponent2 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-3">
        {/* Recent Enrollments */}
        <ActivityFeedComponent3 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}