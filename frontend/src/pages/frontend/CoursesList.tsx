import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Star, StarHalf, ShoppingCart, Heart, Filter, X, ChevronDown, ChevronUp, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';



interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  backgroundColor: string;
}

interface ProductGridProps_0 {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
  gap?: string;
  showFilters?: boolean;
}

const ProductGridComponent0: React.FC<ProductGridProps_0> = ({
  data,
  featuredProducts,
  arrayOfProducts,
  onProductClick,
  onAddToCart,
  className
}) => {
  // Use whichever prop is provided (data has priority)
  const productsData = data || featuredProducts || arrayOfProducts;

  // Normalize data structure - handle both array and object with products property
  let productsList = [];

  if (Array.isArray(productsData)) {
    productsList = productsData;
  } else if (productsData?.data?.data && Array.isArray(productsData.data.data)) {
    // Double nested data: {data: {success, message, data: [...]}}
    productsList = productsData.data.data;
  } else if (productsData?.data && Array.isArray(productsData.data)) {
    productsList = productsData.data;
  } else if (productsData?.products && Array.isArray(productsData.products)) {
    productsList = productsData.products;
  } else if (productsData?.items && Array.isArray(productsData.items)) {
    productsList = productsData.items;
  }

  // Smart default button text based on data type or explicit prop
  const hasEnrollmentData = productsList.length > 0 && productsList[0]?.progress_percentage !== undefined;
  const defaultButtonText = hasEnrollmentData ? 'Continue Learning' : 'Add to Cart';
  const addToCartText = productsData?.addToCartText || defaultButtonText;

  const handleProductClick = (product: Product) => {
    // Navigate to product detail page
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation(); // Prevent card click
    if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const ProductImage = ({ image, bg }: { image: string; bg: string }) => {
    return (
      <div className="w-full h-48 overflow-hidden rounded-t-lg">
        <img
          src={image}
          alt="Product"
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        />
      </div>
    );
  };

  return (
    <div className={cn("min-h-screen bg-white dark:bg-gray-900 transition-colors", className)}>
      <div className="p-4 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.isArray(productsList) && productsList.map((product: any) => {
              // Intelligently extract display fields - support multiple data structures
              const name = product.course?.title || product.title || product.name || 'Untitled';
              const image = product.course?.thumbnail_url || product.thumbnail_url || product.image_url || product.imageUrl || product.image;
              const price = product.course?.price || product.price;
              const originalPrice = product.course?.original_price || product.original_price || product.originalPrice;
              const hasProgress = product.progress_percentage !== undefined;

              return (
                <div
                  key={product.id}
                  className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden group hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleProductClick(product)}
                >
                  <ProductImage image={image} bg={product.backgroundColor} />

                  <div className="p-4 text-center">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                      {name}
                    </h3>

                    {hasProgress ? (
                      <div className="mb-4">
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-2">
                          <div
                            className="bg-blue-600 dark:bg-blue-500 h-2 rounded-full transition-all"
                            style={{ width: `${product.progress_percentage || 0}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          {Math.round(product.progress_percentage || 0)}% Complete
                        </span>
                      </div>
                    ) : price !== undefined ? (
                      <div className="flex items-center justify-center space-x-2 mb-4">
                        {originalPrice && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                            ${parseFloat(originalPrice).toFixed(2)}
                          </span>
                        )}
                        <span className="text-xl font-bold text-gray-900 dark:text-white">
                          ${parseFloat(price).toFixed(2)}
                        </span>
                      </div>
                    ) : (
                      <div className="mb-4"></div>
                    )}

                    <Button
                      className="w-full bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
                      onClick={(e) => handleAddToCart(e, product)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {addToCartText}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};





interface ProductFilterSidebarComponent1Props {
  filterData?: any;
  productFilters?: any;
  categories?: any;
  onFilterChange?: (filters: any) => void;
  onClearFilters?: (data?: any) => void;
  className?: string;
  [key: string]: any;
}

const ProductFilterSidebarComponent1: React.FC<ProductFilterSidebarComponent1Props> = ({ filterData: filterDataProp, categories: categoriesProp, onFilterChange, className }) => {
  const filterData = filterDataProp || (categoriesProp ? { filters: { categories: categoriesProp } } : {});
  const filters = filterData.filters || {};

  const [categories, setCategories] = useState(filters.categories || categoriesProp || []);
  const [brands, setBrands] = useState(filters.brands || []);
  const [priceRange, setPriceRange] = useState(filters.priceRange || { min: 0, max: 500, currentMin: 0, currentMax: 500 });
  const [ratings, setRatings] = useState(filters.ratings || []);
  const [colors, setColors] = useState(filters.colors || []);
  const [sizes, setSizes] = useState(filters.sizes || []);
  const [availability, setAvailability] = useState(filters.availability || { inStockOnly: false, onSale: false });
  const [activeFilters, setActiveFilters] = useState<any[]>([]);

  const clearAllText = filterData.clearAllText || 'Clear All';
  const categoriesLabel = filterData.categoriesLabel || 'Categories';
  const brandsLabel = filterData.brandsLabel || 'Brands';
  const priceRangeLabel = filterData.priceRangeLabel || 'Price Range';
  const ratingsLabel = filterData.ratingsLabel || 'Ratings';
  const colorsLabel = filterData.colorsLabel || 'Colors';
  const sizesLabel = filterData.sizesLabel || 'Sizes';
  const availabilityLabel = filterData.availabilityLabel || 'Availability';
  const inStockOnlyText = filterData.inStockOnlyText || 'In Stock Only';
  const onSaleText = filterData.onSaleText || 'On Sale';
  const resultsFoundText = filterData.resultsFoundText || 'results found';
  const resultCount = filterData.resultCount || 0;

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(numPrice);
  };

  const toggleCategory = (categoryId: number) => {
    const updated = categories.map((cat: any) =>
      cat.id === categoryId ? { ...cat, selected: !cat.selected } : cat
    );
    setCategories(updated);
    updateActiveFilters();
    onFilterChange?.({ categories: updated, brands, priceRange, ratings, colors, sizes, availability });
  };

  const toggleBrand = (brandId: number) => {
    const updated = brands.map((brand: any) =>
      brand.id === brandId ? { ...brand, selected: !brand.selected } : brand
    );
    setBrands(updated);
    updateActiveFilters();
    onFilterChange?.({ categories, brands: updated, priceRange, ratings, colors, sizes, availability });
  };

  const toggleRating = (stars: number) => {
    const updated = ratings.map((rating: any) =>
      rating.stars === stars ? { ...rating, selected: !rating.selected } : rating
    );
    setRatings(updated);
    updateActiveFilters();
    onFilterChange?.({ categories, brands, priceRange, ratings: updated, colors, sizes, availability });
  };

  const toggleColor = (colorName: string) => {
    const updated = colors.map((color: any) =>
      color.name === colorName ? { ...color, selected: !color.selected } : color
    );
    setColors(updated);
    updateActiveFilters();
    onFilterChange?.({ categories, brands, priceRange, ratings, colors: updated, sizes, availability });
  };

  const toggleSize = (sizeName: string) => {
    const updated = sizes.map((size: any) =>
      size.name === sizeName ? { ...size, selected: !size.selected } : size
    );
    setSizes(updated);
    updateActiveFilters();
    onFilterChange?.({ categories, brands, priceRange, ratings, colors, sizes: updated, availability });
  };

  const handlePriceChange = (values: number[]) => {
    setPriceRange({ ...priceRange, currentMin: values[0], currentMax: values[1] });
    onFilterChange?.({ categories, brands, priceRange: { ...priceRange, currentMin: values[0], currentMax: values[1] }, ratings, colors, sizes, availability });
  };

  const toggleAvailability = (key: 'inStockOnly' | 'onSale') => {
    const updated = { ...availability, [key]: !availability[key] };
    setAvailability(updated);
    updateActiveFilters();
    onFilterChange?.({ categories, brands, priceRange, ratings, colors, sizes, availability: updated });
  };

  const updateActiveFilters = () => {
    const active: any[] = [];
    categories.forEach((cat: any) => cat.selected && active.push({ type: 'category', value: cat.name, id: cat.id }));
    brands.forEach((brand: any) => brand.selected && active.push({ type: 'brand', value: brand.name, id: brand.id }));
    ratings.forEach((rating: any) => rating.selected && active.push({ type: 'rating', value: `${rating.stars}+ stars`, id: rating.stars }));
    colors.forEach((color: any) => color.selected && active.push({ type: 'color', value: color.name, id: color.name }));
    sizes.forEach((size: any) => size.selected && active.push({ type: 'size', value: size.name, id: size.name }));
    if (availability.inStockOnly) active.push({ type: 'availability', value: inStockOnlyText, id: 'inStock' });
    if (availability.onSale) active.push({ type: 'availability', value: onSaleText, id: 'onSale' });
    setActiveFilters(active);
  };

  const removeFilter = (filter: any) => {
    if (filter.type === 'category') toggleCategory(filter.id);
    if (filter.type === 'brand') toggleBrand(filter.id);
    if (filter.type === 'rating') toggleRating(filter.id);
    if (filter.type === 'color') toggleColor(filter.id);
    if (filter.type === 'size') toggleSize(filter.id);
    if (filter.type === 'availability') toggleAvailability(filter.id);
  };

  const clearAllFilters = () => {
    setCategories(categories.map((cat: any) => ({ ...cat, selected: false })));
    setBrands(brands.map((brand: any) => ({ ...brand, selected: false })));
    setRatings(ratings.map((rating: any) => ({ ...rating, selected: false })));
    setColors(colors.map((color: any) => ({ ...color, selected: false })));
    setSizes(sizes.map((size: any) => ({ ...size, selected: false })));
    setAvailability({ inStockOnly: false, onSale: false });
    setPriceRange({ ...priceRange, currentMin: priceRange.min, currentMax: priceRange.max });
    setActiveFilters([]);
    onFilterChange?.({
      categories: categories.map((cat: any) => ({ ...cat, selected: false })),
      brands: brands.map((brand: any) => ({ ...brand, selected: false })),
      priceRange: { ...priceRange, currentMin: priceRange.min, currentMax: priceRange.max },
      ratings: ratings.map((rating: any) => ({ ...rating, selected: false })),
      colors: colors.map((color: any) => ({ ...color, selected: false })),
      sizes: sizes.map((size: any) => ({ ...size, selected: false })),
      availability: { inStockOnly: false, onSale: false }
    });
  };

  return (
    <>
<div className="filter-sidebar">
        <Card>
          <CardHeader className="pb-4">
            <div className="filter-header">
              <CardTitle className="text-lg">Filters</CardTitle>
              {activeFilters.length > 0 && (
                <Button variant="ghost" size="sm" onClick={clearAllFilters} className="font-bold">
                  {clearAllText}
                </Button>
              )}
            </div>
            <p className="result-count">{resultCount} {resultsFoundText}</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Active Filters */}
            {activeFilters.length > 0 && (
              <div>
                <div className="active-filters-container">
                  {activeFilters.map((filter: any, idx: number) => (
                    <div key={idx} className="active-filter-badge">
                      {filter.value}
                      <X
                        className="w-3 h-3 cursor-pointer"
                        onClick={() => removeFilter(filter)}
                      />
                    </div>
                  ))}
                </div>
                <Separator />
              </div>
            )}

            {/* Categories */}
            {categories && categories.length > 0 && (
              <div className="filter-section">
                <label className="filter-label">{categoriesLabel}</label>
                <div className="space-y-1">
                  {categories.map((category: any) => (
                    <div
                      key={category.id}
                      className="filter-option"
                      onClick={() => toggleCategory(category.id)}
                    >
                      <div className="filter-option-label">
                        <Checkbox checked={category.selected} />
                        <span className="text-sm">{category.name}</span>
                      </div>
                      <span className="filter-count">({category.count})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Price Range */}
            <div className="filter-section">
              <label className="filter-label">{priceRangeLabel}</label>
              <div className="price-range-display">
                <span>{formatPrice(priceRange.currentMin)}</span>
                <span>{formatPrice(priceRange.currentMax)}</span>
              </div>
              <Slider
                min={priceRange.min}
                max={priceRange.max}
                step={10}
                value={[priceRange.currentMin, priceRange.currentMax]}
                onValueChange={handlePriceChange}
                className="mt-2"
              />
            </div>

            <Separator />

            {/* Brands */}
            {brands && brands.length > 0 && (
              <div className="filter-section">
                <label className="filter-label">{brandsLabel}</label>
                <div className="space-y-1">
                  {brands.map((brand: any) => (
                    <div
                      key={brand.id}
                      className="filter-option"
                      onClick={() => toggleBrand(brand.id)}
                    >
                      <div className="filter-option-label">
                        <Checkbox checked={brand.selected} />
                        <span className="text-sm">{brand.name}</span>
                      </div>
                      <span className="filter-count">({brand.count})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Ratings */}
            {ratings && ratings.length > 0 && (
              <div className="filter-section">
                <label className="filter-label">{ratingsLabel}</label>
                <div className="space-y-1">
                  {ratings.map((rating: any) => (
                    <div
                      key={rating.stars}
                      className="filter-option"
                      onClick={() => toggleRating(rating.stars)}
                    >
                      <div className="filter-option-label">
                        <Checkbox checked={rating.selected} />
                        <div className="flex items-center gap-1">
                          {Array(rating.stars).fill(0).map((_, i) => (
                            <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          ))}
                          <span className="text-sm ml-1">& up</span>
                        </div>
                      </div>
                      <span className="filter-count">({rating.count})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Colors */}
            {colors && colors.length > 0 && (
              <div className="filter-section">
                <label className="filter-label">{colorsLabel}</label>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color: any) => (
                    <div
                      key={color.name}
                      className={`color-swatch ${color.selected ? 'selected' : ''}`}
                      style={{ backgroundColor: color.hex, borderColor: color.hex === '#FFFFFF' ? '#e5e7eb' : color.hex }}
                      onClick={() => toggleColor(color.name)}
                      title={`${color.name} (${color.count})`}
                    />
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Sizes */}
            {sizes && sizes.length > 0 && (
              <div className="filter-section">
                <label className="filter-label">{sizesLabel}</label>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size: any) => (
                    <Badge
                      key={size.name}
                      variant={size.selected ? 'default' : 'outline'}
                      className="cursor-pointer"
                      onClick={() => toggleSize(size.name)}
                    >
                      {size.name} ({size.count})
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            {/* Availability */}
            <div className="filter-section">
              <label className="filter-label">{availabilityLabel}</label>
              <div className="space-y-2">
                <div
                  className="filter-option"
                  onClick={() => toggleAvailability('inStockOnly')}
                >
                  <div className="filter-option-label">
                    <Checkbox checked={availability.inStockOnly} />
                    <span className="text-sm">{inStockOnlyText}</span>
                  </div>
                </div>
                <div
                  className="filter-option"
                  onClick={() => toggleAvailability('onSale')}
                >
                  <div className="filter-option-label">
                    <Checkbox checked={availability.onSale} />
                    <span className="text-sm">{onSaleText}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
};



export default function CoursesList() {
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
          <span className="text-gray-900 font-medium">Courses</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-9 row-start-1">
        {/* All Courses */}
        <ProductGridComponent0 title="All Courses" entity="courses" data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-3 row-start-1">
        {/* Filters */}
        <ProductFilterSidebarComponent1 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}