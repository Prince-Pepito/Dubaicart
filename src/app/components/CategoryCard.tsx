import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  name: string;
  price: number;
}

interface CategoryCardProps {
  image: string;
  title: string;
  description: string;
  products?: Product[];
}

export function CategoryCard({ image, title, description, products }: CategoryCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg cursor-pointer bg-white shadow-lg">
      <div className="aspect-[4/5] overflow-hidden bg-gray-100">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          query={title}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent flex flex-col justify-end p-6">
        <h3 className="text-white text-2xl mb-2">{title}</h3>
        <p className="text-white/90 text-sm mb-4">{description}</p>
        
        {products && products.length > 0 && (
          <div className="mb-4 space-y-1">
            {products.map((product, index) => (
              <div key={index} className="flex justify-between items-center text-white/80 text-sm">
                <span>{product.name}</span>
                <span className="text-white">₱{product.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
        
        <button className="mt-2 px-6 py-2 bg-white text-black rounded-full hover:bg-gray-100 transition-colors w-fit">
          Explore
        </button>
      </div>
    </div>
  );
}