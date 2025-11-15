import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { Product } from '../utils/csvParser';

interface ProductModalProps {
  product: Product;
  allProducts: Product[];
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export default function ProductModal({ product, allProducts, onClose, onNavigate }: ProductModalProps) {
  const { isDark } = useTheme();
  const [selectedImage, setSelectedImage] = useState(0);

  const thumbnails = [product.imageUrl];

  const handleAddToCart = () => {
    console.log('Add to cart:', product.name);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn"
      onClick={handleBackdropClick}
    >
      <div className="relative w-full max-w-6xl bg-white dark:bg-[#2a2a2a] rounded-2xl shadow-2xl max-h-[90vh] overflow-hidden animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-sm rounded-full hover:bg-amber-900 hover:text-white dark:hover:bg-amber-900 transition-all duration-300 shadow-lg"
        >
          <X size={20} />
        </button>

        {allProducts.length > 1 && (
          <>
            <button
              onClick={() => onNavigate('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-sm rounded-full hover:bg-amber-900 hover:text-white dark:hover:bg-amber-900 transition-all duration-300 shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={() => onNavigate('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/90 dark:bg-[#1a1a1a]/90 backdrop-blur-sm rounded-full hover:bg-amber-900 hover:text-white dark:hover:bg-amber-900 transition-all duration-300 shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </>
        )}

        <div className="grid lg:grid-cols-2 gap-0 max-h-[90vh] overflow-y-auto">
          <div className="p-8 bg-gradient-to-br from-stone-50 to-amber-50 dark:from-[#1a1a1a] dark:to-[#1a1a1a]">
            <div className="aspect-[4/3] relative overflow-hidden rounded-2xl bg-white dark:bg-[#2a2a2a] shadow-lg mb-4">
              <img
                src={thumbnails[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {thumbnails.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {thumbnails.map((thumb, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-amber-900 scale-105'
                        : 'border-transparent hover:border-amber-300'
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="p-8 flex flex-col">
            <div className="flex-1 overflow-y-auto">
              <div className="mb-3">
                <span className="inline-block px-4 py-1.5 bg-amber-900/10 dark:bg-amber-900/20 text-amber-900 dark:text-amber-400 rounded-full text-sm font-medium">
                  {product.category}
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl text-amber-900 dark:text-white mb-6"
                style={{ fontFamily: "'DM Serif Text', serif" }}
              >
                {product.name}
              </h2>

              <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                  {product.description || 'This handcrafted piece showcases traditional Jepara woodworking artistry, combining timeless design with exceptional quality. Each piece is carefully crafted by skilled artisans using premium materials.'}
                </p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-[#3a3a3a]">
              <button
                onClick={handleAddToCart}
                className="w-full bg-amber-900 text-white px-8 py-4 rounded-xl hover:bg-amber-800 transition-all duration-300 shadow-md hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-3 text-lg font-medium"
              >
                <ShoppingCart size={22} />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
