import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, Users, TrendingUp, Activity, Clock, Eye, ArrowUpRight, ArrowDownRight, Download, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';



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
  enrollments,
  className,
  onViewSalesData,
  onRefreshAnalytics,
  onLoadAnalytics
}) => {
  const analyticsData = enrollments || {};

  const metrics: Metric[] = enrollments?.metrics || ([] as any[]);
  const sectionTitle = enrollments?.sectionTitle || '';
  const viewDetailsLabel = enrollments?.viewDetailsLabel || '';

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





interface DataItem {
  label: string;
  value: number;
  color: string;
}

interface DataVizBarChartComponent1Props {
  enrollments?: any;
  className?: string;
  [key: string]: any;
}

const DataVizBarChartComponent1: React.FC<DataVizBarChartComponent1Props> = ({
  enrollments,
  className
}) => {
  const sourceData = enrollments || {};

  const chartTitle = enrollments?.chartTitle || '';
  const dataSeries: DataItem[] = enrollments?.dataSeries || ([] as any[]);
  const showGrid = enrollments?.showGrid || '';
  const showValueLabels = enrollments?.showValueLabels || '';
  const yAxisLabel = enrollments?.yAxisLabel || '';
  const exportLabel = enrollments?.exportLabel || '';

  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const maxValue = Math.max(...dataSeries.map(d => d.value));
  const chartHeight = 400;
  const chartWidth = 700;
  const padding = { top: 40, right: 40, bottom: 60, left: 70 };

  const barWidth = (chartWidth - padding.left - padding.right) / dataSeries.length * 0.7;
  const barSpacing = (chartWidth - padding.left - padding.right) / dataSeries.length;

  const scaleY = (value: number) => {
    return chartHeight - padding.bottom - ((value / maxValue) * (chartHeight - padding.top - padding.bottom));
  };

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

            {/* Y-axis label */}
            <text
              x={20}
              y={chartHeight / 2}
              textAnchor="middle"
              transform={`rotate(-90, 20, ${chartHeight / 2})`}
              className="text-xs fill-gray-600 dark:fill-gray-400 font-medium"
            >
              {yAxisLabel}
            </text>

            {/* Axes */}
            <line
              x1={padding.left}
              y1={chartHeight - padding.bottom}
              x2={chartWidth - padding.right}
              y2={chartHeight - padding.bottom}
              stroke="#d1d5db"
              strokeWidth="2"
            />
            <line
              x1={padding.left}
              y1={padding.top}
              x2={padding.left}
              y2={chartHeight - padding.bottom}
              stroke="#d1d5db"
              strokeWidth="2"
            />

            {/* Bars */}
            {dataSeries.map((item, index) => {
              const x = padding.left + (index * barSpacing) + (barSpacing - barWidth) / 2;
              const y = scaleY(item.value);
              const height = (chartHeight - padding.bottom) - y;
              const isHovered = hoveredBar === index;

              return (
                <g key={index}>
                  <rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={height}
                    fill={item.color}
                    opacity={isHovered ? 0.8 : 1}
                    className="cursor-pointer transition-opacity"
                    onMouseEnter={() => setHoveredBar(index)}
                    onMouseLeave={() => setHoveredBar(null)}
                    rx="4"
                  />

                  {/* Value label */}
                  {showValueLabels && (
                    <text
                      x={x + barWidth / 2}
                      y={y - 8}
                      textAnchor="middle"
                      className="text-xs fill-gray-700 dark:fill-gray-300 font-medium"
                    >
                      {item.value.toLocaleString()}
                    </text>
                  )}

                  {/* X-axis label */}
                  <text
                    x={x + barWidth / 2}
                    y={chartHeight - padding.bottom + 20}
                    textAnchor="middle"
                    className="text-xs fill-gray-600 dark:fill-gray-400"
                  >
                    {item.label.length > 10 ? item.label.substring(0, 10) + '...' : item.label}
                  </text>

                  {/* Tooltip */}
                  {isHovered && (
                    <g>
                      <rect
                        x={x + barWidth / 2 - 60}
                        y={y - 60}
                        width="120"
                        height="40"
                        rx="4"
                        fill="rgb(31, 41, 55)"
                        opacity="0.95"
                      />
                      <text
                        x={x + barWidth / 2}
                        y={y - 42}
                        textAnchor="middle"
                        className="text-xs fill-white font-medium"
                      >
                        {item.label}
                      </text>
                      <text
                        x={x + barWidth / 2}
                        y={y - 28}
                        textAnchor="middle"
                        className="text-sm fill-white font-bold"
                      >
                        {item.value.toLocaleString()}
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





interface DataSegment {
  label: string;
  value: number;
  percentage: number;
  color: string;
}

interface DataVizPieChartComponent2Props {
  enrollments?: any;
  className?: string;
  [key: string]: any;
}

const DataVizPieChartComponent2: React.FC<DataVizPieChartComponent2Props> = ({
  enrollments,
  className
}) => {
  const sourceData = enrollments || {};

  const chartTitle = enrollments?.chartTitle || '';
  const dataSegments: DataSegment[] = enrollments?.dataSegments || ([] as any[]);
  const showLegend = enrollments?.showLegend || '';
  const showPercentages = enrollments?.showPercentages || '';
  const exportLabel = enrollments?.exportLabel || '';

  const [hoveredSegment, setHoveredSegment] = useState<number | null>(null);

  const total = dataSegments.reduce((sum, segment) => sum + segment.value, 0);
  const centerX = 200;
  const centerY = 200;
  const radius = 120;

  const createArc = (startAngle: number, endAngle: number, outerRadius: number) => {
    const startX = centerX + outerRadius * Math.cos(startAngle);
    const startY = centerY + outerRadius * Math.sin(startAngle);
    const endX = centerX + outerRadius * Math.cos(endAngle);
    const endY = centerY + outerRadius * Math.sin(endAngle);

    const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;

    return [
      `M ${centerX} ${centerY}`,
      `L ${startX} ${startY}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      'Z'
    ].join(' ');
  };

  let currentAngle = -Math.PI / 2;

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
        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Pie Chart */}
          <svg width="400" height="400" viewBox="0 0 400 400" className="flex-shrink-0">
            {dataSegments.map((segment, index) => {
              const segmentAngle = (segment.value / total) * 2 * Math.PI;
              const endAngle = currentAngle + segmentAngle;
              const midAngle = currentAngle + segmentAngle / 2;

              const path = createArc(currentAngle, endAngle, radius);
              const isHovered = hoveredSegment === index;

              const labelRadius = radius * 0.7;
              const labelX = centerX + labelRadius * Math.cos(midAngle);
              const labelY = centerY + labelRadius * Math.sin(midAngle);

              const result = (
                <g key={index}>
                  <path
                    d={path}
                    fill={segment.color}
                    opacity={hoveredSegment === null || isHovered ? 1 : 0.5}
                    className="cursor-pointer transition-opacity"
                    onMouseEnter={() => setHoveredSegment(index)}
                    onMouseLeave={() => setHoveredSegment(null)}
                  />
                  {showPercentages && segment.percentage >= 5 && (
                    <text
                      x={labelX}
                      y={labelY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="text-sm fill-white font-bold pointer-events-none"
                    >
                      {segment.percentage}%
                    </text>
                  )}
                </g>
              );

              currentAngle = endAngle;
              return result;
            })}
          </svg>

          {/* Legend */}
          {showLegend && (
            <div className="space-y-3 flex-1">
              {dataSegments.map((segment, index) => {
                const isHovered = hoveredSegment === index;
                return (
                  <div
                    key={index}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all",
                      isHovered ? "bg-gray-100 dark:bg-gray-800" : "hover:bg-gray-50 dark:hover:bg-gray-900"
                    )}
                    onMouseEnter={() => setHoveredSegment(index)}
                    onMouseLeave={() => setHoveredSegment(null)}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: segment.color }}
                      />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {segment.label}
                      </span>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-bold text-gray-900 dark:text-white">
                        {segment.value}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {segment.percentage}%
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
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

interface DataVizLineChartComponent3Props {
  enrollments?: any;
  className?: string;
  onDataPointClick?: (point: any) => void;
  onDataPointHover?: (point: any) => void;
  onLegendClick?: (series: string) => void;
  onZoom?: (range: any) => void;
  onExport?: () => void;
}

const DataVizLineChartComponent3: React.FC<DataVizLineChartComponent3Props> = ({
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



export default function Analytics() {
  const navigate = useNavigate();

  // Fetch data for each entity used by components
  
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

  const isLoading = enrollmentsLoading;
  const hasError = enrollmentsError;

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
          <span className="text-gray-900 font-medium">Analytics</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-12 row-start-1">
        {/* Key Metrics */}
        <AnalyticsOverviewCardsComponent0 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-6 row-start-2">
        {/* Revenue by Month */}
        <DataVizBarChartComponent1 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-6 row-start-2">
        {/* Enrollments by Category */}
        <DataVizPieChartComponent2 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-3">
        {/* Course Completion Rate */}
        <DataVizLineChartComponent3 data={enrollmentsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}