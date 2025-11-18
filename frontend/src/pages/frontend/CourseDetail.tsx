import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Heart, ShoppingCart, Share2, Star, Truck, RefreshCw, Shield, ZoomIn, Check, ChevronLeft, ChevronRight, Lock, Info, ThumbsUp, ThumbsDown, ShieldCheck, Image as ImageIcon, Play, ChevronDown, ChevronUp } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/lib/api/api-client';



interface ProductDetailPageComponent0Props {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const ProductDetailPageComponent0: React.FC<ProductDetailPageComponent0Props> = ({ courses, className, onAddToCart, onAddToWishlist, onShare, onSubmitReview }) => {
  // Default demo product data
  const defaultProduct = {
    id: '1',
    name: 'Premium Product',
    price: 99.99,
    originalPrice: 149.99,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800'],
    description: 'High-quality product with amazing features',
    longDescription: 'This is a detailed description of our premium product. It features top-notch quality and exceptional craftsmanship.',
    brand: 'Premium Brand',
    category: 'Electronics',
    sku: 'PROD-001',
    rating: 4.5,
    reviewCount: 128,
    discount: 33,
    badge: 'Bestseller',
    inStock: true,
    stockCount: 50,
    variants: { colors: ['Black', 'White', 'Blue'], sizes: ['S', 'M', 'L', 'XL'] },
    features: ['Feature 1', 'Feature 2', 'Feature 3'],
    specifications: { Weight: '1.5 kg', Dimensions: '30x20x10 cm', Material: 'Premium Quality' },
    shipping: { freeShipping: true, estimatedDays: '3-5', returnPolicy: '30 days' }
  };

  const sourceData = courses || {};
  const product = sourceData.product || courses?.product || '' || defaultProduct;

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');

  const addToCartText = courses?.addToCartText || '' || 'Add to Cart';
  const addToWishlistText = courses?.addToWishlistText || ([] as any[]) || 'Add to Wishlist';
  const shareText = courses?.shareText || '' || 'Share';
  const quantityLabel = courses?.quantityLabel || '' || 'Quantity';
  const sizeLabel = courses?.sizeLabel || '' || 'Size';
  const colorLabel = courses?.colorLabel || '' || 'Color';
  const inStockText = courses?.inStockText || '' || 'In Stock';
  const outOfStockText = courses?.outOfStockText || '' || 'Out of Stock';
  const onlyLeftText = courses?.onlyLeftText || '' || 'Only';
  const leftInStockText = courses?.leftInStockText || '' || 'left in stock';
  const freeShippingText = courses?.freeShippingText || '' || 'Free Shipping';
  const returnsText = courses?.returnsText || '' || 'Easy Returns';
  const warrantyText = courses?.warrantyText || '' || '1 Year Warranty';
  const descriptionTab = courses?.descriptionTab || '' || 'Description';
  const specificationsTab = courses?.specificationsTab || '' || 'Specifications';
  const shippingTab = courses?.shippingTab || '' || 'Shipping';

  const formatPrice = (price: number | string) => {
    const numPrice = typeof price === 'string' ? parseFloat(price) : price;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(numPrice);
  };
  const getRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    return (
      <>
        {Array(fullStars).fill(0).map((_, i) => (
          <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalf && <Star key="half" className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />}
        {Array(emptyStars).fill(0).map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
      </>
    );
  };

  const productId = product.id || courses?.id || '1';
  const name = product.name || courses?.name || '' || 'Product Name';
  const price = product.price || courses?.price || 99.99;
  const originalPrice = product.originalPrice || courses?.originalPrice || '' || null;
  const images = product.images || courses?.images || ([] as any[]) || ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800'];
  const description = product.description || courses?.description || 'Product description';
  const longDescription = product.longDescription || courses?.longDescription || '' || description;
  const brand = product.brand || courses?.brand || '' || 'Brand Name';
  const category = product.category || courses?.category || '' || 'Category';
  const sku = product.sku || courses?.sku || '' || 'SKU-001';
  const productRating = product.rating || courses?.rating || 4.5;
  const reviewCount = product.reviewCount || courses?.reviewCount || '' || 0;
  const discount = product.discount || courses?.discount || '' || 0;
  const badge = product.badge || courses?.badge || '' || '';
  const inStock = product.inStock !== undefined ? product.inStock : (courses?.inStock || '' || true);
  const stockCount = product.stockCount || courses?.stockCount || '' || 10;
  const variants = product.variants || courses?.variants || ([] as any[]) || { colors: [], sizes: [] };
  const features = product.features || courses?.features || ([] as any[]) || [];
  const specifications = product.specifications || courses?.specifications || '' || {};
  const shipping = product.shipping || courses?.shipping || '' || {};

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart({
        productId,
        quantity,
        color: variants.colors[selectedColor],
        size: variants.sizes[selectedSize]
      });
    }
  };

  const handleAddToWishlist = () => {
    setIsWishlisted(!isWishlisted);
    if (onAddToWishlist) {
      onAddToWishlist({ productId, wishlisted: !isWishlisted });
    }
  };

  const handleShare = () => {
    if (onShare) {
      onShare({ productId, name, image: images[selectedImage] });
    }
  };

  const handleImageNavigation = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setSelectedImage((prev) => (prev > 0 ? prev - 1 : images.length - 1));
    } else {
      setSelectedImage((prev) => (prev < images.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <>
<div className="product-detail-container p-6 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 min-h-screen">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="image-gallery-container h-96 md:h-[500px] group shadow-xl rounded-xl">
              <img
                src={images[selectedImage] || '/api/placeholder/800/800'}
                alt={name}
                className="main-image"
              />
              <div className="zoom-indicator opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                <ZoomIn className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </div>
              {images.length > 1 && (
                <>
                  <button
                    onClick={() => handleImageNavigation('prev')}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleImageNavigation('next')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 p-2 rounded-full hover:bg-white transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="thumbnail-grid">
                {images.map((img: any, idx: number) => (
                  <div
                    key={idx}
                    className={`thumbnail ${selectedImage === idx ? 'active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img
                      src={img || '/api/placeholder/200/200'}
                      alt={`${name} ${idx + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              {badge && <Badge className="mb-2 bg-blue-600 dark:bg-blue-500 text-white font-semibold shadow-sm">{badge}</Badge>}
              <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900 dark:text-white">{name}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                {brand && <span className="font-medium text-gray-900 dark:text-gray-100">{brand}</span>}
                {category && <span>• {category}</span>}
                {sku && <span>• SKU: {sku}</span>}
              </div>
            </div>

            {productRating && (
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {getRatingStars(productRating)}
                </div>
                <span className="font-semibold">{productRating}</span>
                {reviewCount && (
                  <span className="text-gray-500">({reviewCount} reviews)</span>
                )}
              </div>
            )}

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">{formatPrice(price)}</span>
                {originalPrice && originalPrice > price && (
                  <>
                    <span className="text-xl line-through text-gray-400 dark:text-gray-500">{formatPrice(originalPrice)}</span>
                    <Badge variant="outline" className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 border-green-200 dark:border-green-700 font-semibold">
                      Save {discount}%
                    </Badge>
                  </>
                )}
              </div>
              <div className="flex items-center gap-2">
                {inStock ? (
                  <Badge variant="outline" className="text-green-600 dark:text-green-400 border-green-200 dark:border-green-700 bg-green-50 dark:bg-green-900/20">
                    <Check className="w-3 h-3 mr-1" />
                    {inStockText}
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-red-600 dark:text-red-400 border-red-200 dark:border-red-700 bg-red-50 dark:bg-red-900/20">
                    {outOfStockText}
                  </Badge>
                )}
                {stockCount && stockCount < 10 && (
                  <span className="text-sm text-orange-600 dark:text-orange-400 font-medium">
                    {onlyLeftText} {stockCount} {leftInStockText}
                  </span>
                )}
              </div>
            </div>

            <Separator />

            {/* Variant Selection */}
            {variants.colors && variants.colors.length > 0 && (
              <div>
                <label className="font-medium mb-2 block">{colorLabel}</label>
                <div className="flex gap-2">
                  {variants.colors.map((color: any, idx: number) => (
                    <div
                      key={idx}
                      className={`color-swatch ${selectedColor === idx ? 'selected' : ''} ${!color.available ? 'opacity-50 cursor-not-allowed' : ''}`}
                      style={{ backgroundColor: color.hex }}
                      onClick={() => color.available && setSelectedColor(idx)}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            )}

            {variants.sizes && variants.sizes.length > 0 && (
              <div>
                <label className="font-medium mb-2 block">{sizeLabel}</label>
                <div className="flex gap-2">
                  {variants.sizes.map((size: any, idx: number) => (
                    <div
                      key={idx}
                      className={`variant-option ${selectedSize === idx ? 'selected' : ''} ${!size.available ? 'unavailable' : ''}`}
                      onClick={() => size.available && setSelectedSize(idx)}
                    >
                      {size.name}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <label className="font-medium mb-2 block text-gray-900 dark:text-white">{quantityLabel}</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="h-10 w-10 p-0 flex items-center justify-center border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <span className="text-lg font-bold">-</span>
                </Button>
                <span className="w-16 text-center font-bold text-lg text-gray-900 dark:text-white">{quantity}</span>
                <Button
                  variant="outline"
                  className="h-10 w-10 p-0 flex items-center justify-center border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <span className="text-lg font-bold">+</span>
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                className="flex-1 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold shadow-md hover:shadow-xl transition-all focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                size="lg"
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                {addToCartText}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm hover:shadow-md transition-all focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                onClick={handleAddToWishlist}
              >
                <Heart className={`w-5 h-5 transition-all ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-gray-600 dark:text-gray-400'}`} />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 shadow-sm hover:shadow-md transition-all focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
                onClick={handleShare}
              >
                <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              </Button>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-3 gap-4 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <Truck className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{freeShippingText}</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <RefreshCw className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{returnsText}</span>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-white dark:bg-gray-700 rounded-lg flex items-center justify-center mb-3 shadow-sm">
                  <Shield className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <span className="text-sm font-medium text-gray-900 dark:text-white">{warrantyText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <Card className="shadow-xl border-gray-200 dark:border-gray-800">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full grid grid-cols-3 bg-gray-100 dark:bg-gray-800">
              <TabsTrigger value="description" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{descriptionTab}</TabsTrigger>
              <TabsTrigger value="specifications" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{specificationsTab}</TabsTrigger>
              <TabsTrigger value="shipping" className="data-[state=active]:bg-white dark:data-[state=active]:bg-gray-700 data-[state=active]:text-blue-600 dark:data-[state=active]:text-blue-400 font-semibold">{shippingTab}</TabsTrigger>
            </TabsList>
            <CardContent className="mt-6">
              <TabsContent value="description" className="space-y-6">
                <div>
                  <h3 className="font-bold text-xl mb-3 text-gray-900 dark:text-white">About this product</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{longDescription || description}</p>
                </div>
                {features && features.length > 0 && (
                  <div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">Key Features</h3>
                    <ul className="space-y-3">
                      {features.map((feature: any, idx: number) => (
                        <li key={idx} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <div className="flex-shrink-0 w-6 h-6 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mt-0.5">
                            <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                          </div>
                          <span className="text-gray-700 dark:text-gray-300 flex-1">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="specifications" className="space-y-4">
                {Object.keys(specifications).length > 0 ? (
                  <div>
                    <h3 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">Technical Specifications</h3>
                    <div className="grid gap-1">
                      {Object.entries(specifications).map(([key, value]: [string, any], idx: number) => (
                        <div
                          key={key}
                          className={`flex justify-between py-4 px-4 ${idx % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : 'bg-white dark:bg-gray-900'} rounded-lg`}
                        >
                          <span className="font-semibold text-gray-900 dark:text-white">{key}</span>
                          <span className="text-gray-600 dark:text-gray-400 text-right ml-4">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-gray-500 dark:text-gray-400">No specifications available for this product.</p>
                  </div>
                )}
              </TabsContent>
              <TabsContent value="shipping" className="space-y-6">
                <div>
                  <h3 className="font-bold text-xl mb-4 text-gray-900 dark:text-white">Shipping & Returns</h3>
                  <div className="space-y-4">
                    {shipping.freeShipping !== false && (
                      <div className="flex items-start gap-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                        <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Free Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {shipping.standard || 'Free standard shipping on all orders. Estimated delivery in 3-5 business days.'}
                          </p>
                        </div>
                      </div>
                    )}
                    {shipping.express && (
                      <div className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                        <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Truck className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Express Shipping</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{shipping.express}</p>
                        </div>
                      </div>
                    )}
                    {(shipping.returns || shipping.returnPolicy !== false) && (
                      <div className="flex items-start gap-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                        <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center flex-shrink-0">
                          <RefreshCw className="w-5 h-5 text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Easy Returns</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {shipping.returns || '30-day money-back guarantee. Return any item within 30 days for a full refund.'}
                          </p>
                        </div>
                      </div>
                    )}
                    {shipping.warranty && (
                      <div className="flex items-start gap-4 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
                        <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Warranty</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{shipping.warranty}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </>
  );
};





interface CartSummarySidebarProps_1 {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const CartSummarySidebarComponent1: React.FC<CartSummarySidebarProps_1> = ({
  courses: dataProp,
  className,
  onCheckout
}) => {
  const summaryData = dataProp || {};

  const summaryTitle = summaryData.summaryTitle || '';
  const checkoutButton = summaryData.checkoutButton || '';
  const subtotalLabel = summaryData.subtotalLabel || '';
  const shippingLabel = summaryData.shippingLabel || '';
  const taxLabel = summaryData.taxLabel || '';
  const discountLabel = summaryData.discountLabel || '';
  const totalLabel = summaryData.totalLabel || '';
  const subtotal = Number(summaryData.subtotal) || 0;
  const shipping = Number(summaryData.shipping) || 0;
  const tax = Number(summaryData.tax) || 0;
  const discount = Number(summaryData.discount) || 0;
  const itemCount = Number(summaryData.itemCount) || 0;
  const itemsLabel = summaryData.itemsLabel || '';
  const shippingMessage = summaryData.shippingMessage || '';
  const taxMessage = summaryData.taxMessage || '';
  const secureCheckoutMessage = summaryData.secureCheckoutMessage || '';

  const total = subtotal + shipping + tax - discount;

  // Event handlers
  const handleCheckout = () => {
    console.log('Checkout clicked', { subtotal, shipping, tax, discount, total });
    if (onCheckout) {
      onCheckout();
    }
    alert(`Proceeding to checkout\nTotal: $${total.toFixed(2)}`);
  };

  return (
    <div className={cn("sticky top-8", className)}>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        {/* Header */}
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
          {summaryTitle}
        </h2>

        {/* Item Count */}
        <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <ShoppingCart className="w-4 h-4" />
            <span>{itemCount} {itemsLabel}</span>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-4 mb-6">
          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">{subtotalLabel}</span>
            <span className="font-medium text-gray-900 dark:text-white">${subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">{shippingLabel}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {shipping === 0 ? shippingMessage : `$${shipping.toFixed(2)}`}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-600 dark:text-gray-400">{taxLabel}</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {tax === 0 ? taxMessage : `$${tax.toFixed(2)}`}
            </span>
          </div>

          {discount > 0 && (
            <div className="flex justify-between text-green-600 dark:text-green-400">
              <span>{discountLabel}</span>
              <span className="font-medium">-${discount.toFixed(2)}</span>
            </div>
          )}
        </div>

        {/* Total */}
        <div className="pt-6 border-t border-gray-200 dark:border-gray-700 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">{totalLabel}</span>
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Button */}
        <Button
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-base font-semibold"
          onClick={handleCheckout}
        >
          {checkoutButton}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>

        {/* Security Message */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <Lock className="w-3 h-3" />
          <span>{secureCheckoutMessage}</span>
        </div>
      </div>
    </div>
  );
};





interface ProductReviewsListComponent2Props {
  [key: string]: any; // Accept any prop for flexibility
  className?: string;
}

const ProductReviewsListComponent2: React.FC<ProductReviewsListComponent2Props> = ({ reviews, className }) => {
  const reviewsData = reviews || {};
  const reviewsList = reviewsData.reviews || reviews?.reviews || ([] as any[]);
  const reviewsArray = Array.isArray(reviewsList) ? reviewsList : [];

  const [sortBy, setSortBy] = useState('newest');
  const [helpfulVotes, setHelpfulVotes] = useState<Record<number, { helpful: boolean; notHelpful: boolean }>>({});
  const [expandedReviews, setExpandedReviews] = useState<Set<number>>(new Set());

  const sortByNewest = reviews?.sortByNewest || '';
  const sortByHighestRated = reviews?.sortByHighestRated || '';
  const sortByMostHelpful = reviews?.sortByMostHelpful || '';
  const sortByLowestRated = reviews?.sortByLowestRated || '';
  const verifiedPurchaseText = reviews?.verifiedPurchaseText || '';
  const helpfulText = reviews?.helpfulText || '';
  const notHelpfulText = reviews?.notHelpfulText || '';
  const wasThisHelpfulText = reviews?.wasThisHelpfulText || '';
  const sellerResponseText = reviews?.sellerResponseText || '';
  const reviewsHeaderText = reviews?.reviewsHeaderText || ([] as any[]);
  const showMoreText = reviews?.showMoreText || '';
  const showLessText = reviews?.showLessText || '';

  const getRatingStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

    return (
      <>
        {Array(fullStars).fill(0).map((_, i) => (
          <Star key={`full-${i}`} className="w-5 h-5 fill-yellow-400 text-yellow-400 drop-shadow-lg hover:scale-110 transition-transform" />
        ))}
        {hasHalf && <Star key="half" className="w-5 h-5 fill-yellow-400/50 text-yellow-400 drop-shadow-md hover:scale-110 transition-transform" />}
        {Array(emptyStars).fill(0).map((_, i) => (
          <Star key={`empty-${i}`} className="w-5 h-5 text-gray-300 hover:scale-110 transition-transform" />
        ))}
      </>
    );
  };
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  const handleHelpful = (reviewId: number) => {
    setHelpfulVotes(prev => ({
      ...prev,
      [reviewId]: {
        helpful: !prev[reviewId]?.helpful,
        notHelpful: false
      }
    }));
    console.log('Marked as helpful:', reviewId);
  };

  const handleNotHelpful = (reviewId: number) => {
    setHelpfulVotes(prev => ({
      ...prev,
      [reviewId]: {
        helpful: false,
        notHelpful: !prev[reviewId]?.notHelpful
      }
    }));
    console.log('Marked as not helpful:', reviewId);
  };

  const toggleExpand = (reviewId: number) => {
    setExpandedReviews(prev => {
      const newSet = new Set(prev);
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId);
      } else {
        newSet.add(reviewId);
      }
      return newSet;
    });
  };

  const getSortedReviews = () => {
    const sorted = [...reviewsArray];
    switch (sortBy) {
      case 'highest':
        return sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
      case 'lowest':
        return sorted.sort((a, b) => (a.rating || 0) - (b.rating || 0));
      case 'helpful':
        return sorted.sort((a, b) => (b.helpfulVotes || 0) - (a.helpfulVotes || 0));
      case 'newest':
      default:
        return sorted.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
    }
  };

  return (
    <>
<div className="reviews-container p-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{reviewsHeaderText}</h2>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">{sortByNewest}</SelectItem>
              <SelectItem value="highest">{sortByHighestRated}</SelectItem>
              <SelectItem value="lowest">{sortByLowestRated}</SelectItem>
              <SelectItem value="helpful">{sortByMostHelpful}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-4">
          {getSortedReviews().map((review: any) => {
            const reviewId = reviews?.id;
            const reviewerName = reviews?.reviewerName || '';
            const reviewerAvatar = reviews?.reviewerAvatar || '';
            const rating = reviews?.rating;
            const date = reviews?.date || '';
            const verifiedPurchase = reviews?.verifiedPurchase || '';
            const title = reviews?.title || '';
            const reviewText = reviews?.reviewText || '';
            const currentHelpfulVotes = reviews?.helpfulVotes || '';
            const images = reviews?.images || ([] as any[]);
            const sellerReply = reviews?.sellerReply || '';
            const isExpanded = expandedReviews.has(reviewId);
            const shouldTruncate = reviewText && reviewText.length > 300;

            return (
              <Card key={reviewId} className="review-card rounded-2xl shadow-xl border border-gray-200/50 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-purple-50/50 hover:shadow-2xl hover:scale-[1.01] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="review-header mb-4">
                    <Avatar className="reviewer-avatar ring-4 ring-blue-200 dark:ring-blue-800">
                      <AvatarImage src={reviewerAvatar || '/api/placeholder/40/40'} alt={reviewerName} />
                      <AvatarFallback>{reviewerName?.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-base">{reviewerName}</h4>
                        <span className="text-sm text-gray-500">{formatDate(date)}</span>
                      </div>
                      <div className="review-rating mb-1">
                        {getRatingStars(rating)}
                      </div>
                      {verifiedPurchase && (
                        <div className="verified-badge bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full">
                          <ShieldCheck className="w-3 h-3" />
                          <span>{verifiedPurchaseText}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {title && (
                    <h5 className="font-bold text-lg mb-2">{title}</h5>
                  )}

                  <p className="review-text">
                    {shouldTruncate && !isExpanded
                      ? `${reviewText.substring(0, 300)}...`
                      : reviewText}
                  </p>

                  {shouldTruncate && (
                    <Button
                      variant="link"
                      className="p-0 h-auto text-blue-600 mt-2"
                      onClick={() => toggleExpand(reviewId)}
                    >
                      {isExpanded ? (
                        <>
                          {showLessText} <ChevronUp className="w-4 h-4 ml-1" />
                        </>
                      ) : (
                        <>
                          {showMoreText} <ChevronDown className="w-4 h-4 ml-1" />
                        </>
                      )}
                    </Button>
                  )}

                  {images && images.length > 0 && (
                    <div className="review-media-grid mt-4">
                      {images.map((img: string, idx: number) => (
                        <div key={idx} className="review-media-item aspect-square">
                          <img
                            src={img || '/api/placeholder/100/100'}
                            alt={`Review image ${idx + 1}`}
                            className="w-full h-full object-cover rounded-lg"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <Separator className="my-4" />

                  <div className="helpful-section">
                    <span className="text-sm text-gray-600">{wasThisHelpfulText}</span>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`helpful-button rounded-xl hover:scale-105 transition-transform ${helpfulVotes[reviewId]?.helpful ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white border-0' : ''}`}
                      onClick={() => handleHelpful(reviewId)}
                    >
                      <ThumbsUp className="w-4 h-4" />
                      {helpfulText} ({currentHelpfulVotes + (helpfulVotes[reviewId]?.helpful ? 1 : 0)})
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={`helpful-button rounded-xl hover:scale-105 transition-transform ${helpfulVotes[reviewId]?.notHelpful ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white border-0' : ''}`}
                      onClick={() => handleNotHelpful(reviewId)}
                    >
                      <ThumbsDown className="w-4 h-4" />
                      {notHelpfulText}
                    </Button>
                  </div>

                  {sellerReply && (
                    <div className="seller-reply">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                          {sellerResponseText}
                        </Badge>
                        <span className="text-sm text-gray-500">{formatDate(sellerReply.date)}</span>
                      </div>
                      <p className="text-sm text-gray-700 dark:text-gray-300">{sellerReply.text}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
};



export default function CourseDetail() {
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

  const { data: reviewsData, isLoading: reviewsLoading, error: reviewsError } = useQuery({
    queryKey: ['reviews'],
    queryFn: async () => {
      const response = await api.get<any>('/reviews');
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

  const isLoading = coursesLoading || reviewsLoading;
  const hasError = coursesError || reviewsError;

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
          <span className="text-gray-900 font-medium">Course Detail</span>
        </nav>
        <h1 className="text-3xl font-bold text-gray-900">Course Detail</h1>
        {hasError && (
          <p className="text-sm text-amber-600">Some data may be unavailable</p>
        )}
      </div>

      {/* Page Content */}
      
      <div className="col-span-8 row-start-1">
        {/* Course Overview */}
        <ProductDetailPageComponent0 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-4 row-start-1">
        {/* Course Info */}
        <CartSummarySidebarComponent1 data={coursesData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>

      <div className="col-span-12 row-start-2">
        {/* Student Reviews */}
        <ProductReviewsListComponent2 data={reviewsData || []} onPostClick={handleItemClick} onReadMore={handleReadMore} onCategoryClick={handleCategoryClick} onAuthorClick={handleAuthorClick} onReadArticle={handleReadMore} />
      </div>
    </div>
  );
}