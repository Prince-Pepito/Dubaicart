import { Heart, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  image: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
}

export function ProductCard({ image, name, category, price, originalPrice }: ProductCardProps) {
  return (
    <div className="group relative bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
      <div className="aspect-[3/4] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          query={name}
        />
      </div>
      
      {/* Hover Actions */}
      <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors">
          <Heart className="w-5 h-5 text-gray-700" />
        </button>
        <button className="p-2 bg-black rounded-full shadow-md hover:bg-gray-800 transition-colors">
          <ShoppingCart className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Discount Badge */}
      {originalPrice && (
        <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
          SALE
        </div>
      )}

      <div className="p-4">
        <p className="text-sm text-gray-500 uppercase tracking-wide">{category}</p>
        <h3 className="mt-1 text-lg text-gray-900">{name}</h3>
        <div className="mt-2 flex items-center space-x-2">
          <span className="text-xl text-gray-900">₱{price}</span>
          {originalPrice && (
            <span className="text-sm text-gray-500 line-through">₱{originalPrice}</span>
          )}
        </div>
      </div>
    </div>
  );
}