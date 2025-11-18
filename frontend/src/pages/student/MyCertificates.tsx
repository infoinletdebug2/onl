import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Star, StarHalf, ShoppingCart, Heart, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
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

interface ProductGridProps {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
  gap?: string;
  showFilters?: boolean;
}

const ProductGridComponentContent: React.FC<ProductGridProps>  = ({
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



export default function MyCertificates() {
  const navigate = useNavigate();
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['certificates'],
    queryFn: async () => {
      const response = await api.get<any>(`/certificates`);
      return response.data || response;
    },
    retry: false,
    
  });

  // Use fetched data or empty fallback
  const certificatesData = error ? [] : (data || []);

  // Navigation handlers for interactive components
  const handleItemClick = (item: any) => {
    const itemId = item.id || item._id;
    if (itemId) {
      navigate(`/certificates/${itemId}`);
    }
  };

  const handleReadMore = (itemId: number | string, item: any) => {
    navigate(`/certificates/${itemId}`);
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
          <span className="text-gray-900 font-medium">My Certificates</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">My Certificates</h1>
        {error && (
          <p className="text-sm text-amber-600">Unable to load data from server</p>
        )}
      </div>

      {/* Page Content */}
      <ProductGridComponentContent
        certificates={certificatesData}
        data={certificatesData}
        entity="certificates"
        onPostClick={handleItemClick}
        onReadMore={handleReadMore}
        onCategoryClick={handleCategoryClick}
        onAuthorClick={handleAuthorClick}
        onReadArticle={handleReadMore}
      />
    </div>
  );
}