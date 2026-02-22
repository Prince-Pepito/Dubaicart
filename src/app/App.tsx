import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { CategoryCard } from './components/CategoryCard';
import { Newsletter } from './components/Newsletter';
import { Footer } from './components/Footer';
import { ArrowRight, Gift, Truck, Shield, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const featuredProducts = [
    {
      id: 1,
      image: 'https://fimgs.net/mdimg/perfume-thumbs/dark-375x500.28711.avif',
      name: 'Chanel No. 5',
      category: "Women's Fragrance",
      price: 7500,
      originalPrice: 9200,
    },
    {
      id: 2,
      image: 'https://cf.shopee.ph/file/ph-11134207-81ztl-miew5u76gbgm8f',
      name: 'Dior J\'adore',
      category: "Women's Fragrance",
      price: 8100,
    },
    {
      id: 3,
      image: 'https://sdcdn.io/tf/tf_sku_TAJK01_2000x2000_1.png?height=700px&width=700px',
      name: 'Tom Ford Oud Wood',
      category: "Men's Cologne",
      price: 12500,
    },
    {
      id: 4,
      image: 'https://buynowpakistan.com/cdn/shop/files/Gucci-BloomEauDeParfum100ml_60a81f9c-f6ef-49db-b3c4-075c55985fd0.webp?v=1754568369',
      name: 'Gucci Bloom',
      category: "Women's Fragrance",
      price: 7200,
      originalPrice: 8600,
    },
    {
      id: 5,
      image: 'https://static.beautytocare.com/cdn-cgi/image/f=auto/media/catalog/product/v/e/versace-eros-parfum-for-men-100ml.jpg',
      name: 'Versace Eros',
      category: 'Unisex',
      price: 6400,
    },
    {
      id: 6,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxp9HblufQmYBkxaTvJv8-cn15bMwA9mZ8mA&s',
      name: 'YSL Libre',
      category: 'Unisex',
      price: 7800,
    },
  ];

  const categories = [
    {
      image: 'https://images.unsplash.com/photo-1760113559708-84e7a148ec68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB3b21lbnMlMjBwZXJmdW1lJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzE2NDMxOTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: "Women's Collection",
      description: 'Elegant and sophisticated fragrances for her',
      products: [
        { name: 'Chanel No. 5', price: 7500 },
        { name: 'Dior J\'adore', price: 8100 },
        { name: 'Gucci Bloom', price: 7200 },
        { name: 'Miss Dior', price: 7900 },
        { name: 'La Vie Est Belle', price: 7300 },
      ]
    },
    {
      image: 'https://images.unsplash.com/photo-1758871992965-836e1fb0f9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwY29sb2duZSUyMG1hc2N1bGluZSUyMGJvdHRsZXxlbnwxfHx8fDE3NzE2NDMxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: "Men's Collection",
      description: 'Bold and timeless scents for him',
      products: [
        { name: 'Tom Ford Oud Wood', price: 12500 },
        { name: 'Dior Sauvage', price: 8500 },
        { name: 'Bleu de Chanel', price: 9200 },
        { name: 'Acqua di Gio', price: 7800 },
        { name: 'One Million', price: 6900 },
      ]
    },
    {
      image: 'https://images.unsplash.com/photo-1768025719875-48ed072f3084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmlzZXglMjBwZXJmdW1lJTIwbW9kZXJuJTIwbWluaW1hbGlzdHxlbnwxfHx8fDE3NzE2NDMxOTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      title: 'Unisex Collection',
      description: 'Unique fragrances for everyone',
      products: [
        { name: 'Versace Eros', price: 6400 },
        { name: 'YSL Libre', price: 7800 },
        { name: 'CK One', price: 5500 },
        { name: 'Le Labo Santal 33', price: 11500 },
        { name: 'Byredo Gypsy Water', price: 10200 },
      ]
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section id="home" className="relative h-[600px] md:h-[700px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1770301410072-f6ef6dad65b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBwZXJmdW1lJTIwYm90dGxlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NzE1OTc0ODN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Luxury perfume collection"
          className="w-full h-full object-cover"
          query="luxury perfume collection"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-5xl md:text-6xl lg:text-7xl mb-6 font-serif">
              Find Your Scent
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto">
              Explore our curated collection of luxury fragrances from the world's finest perfumers
            </p>
            <button className="px-8 py-4 bg-white text-black rounded-full hover:bg-gray-100 transition-colors inline-flex items-center space-x-2 text-lg">
              <span>Shop Now</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
                <Truck className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">Free Shipping</h3>
              <p className="text-sm text-gray-600">On orders over $50</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">100% Authentic</h3>
              <p className="text-sm text-gray-600">Guaranteed genuine products</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">Gift Wrapping</h3>
              <p className="text-sm text-gray-600">Complimentary gift packaging</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">Free Samples</h3>
              <p className="text-sm text-gray-600">With every purchase</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="shop" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Featured Fragrances</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our handpicked selection of the finest perfumes and colognes
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button className="px-8 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors">
              View All Products
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="collections" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Shop by Collection</h2>
            <p className="text-gray-600 text-lg">
              Find the perfect fragrance for every occasion
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <CategoryCard key={index} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer Banner */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-4">Spring Sale</h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90">
            Get up to 30% off on selected fragrances
          </p>
          <button className="px-8 py-4 bg-white text-purple-600 rounded-full hover:bg-gray-100 transition-colors inline-flex items-center space-x-2 text-lg">
            <span>Shop Sale Items</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="aspect-square rounded-lg overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1659450013573-b2d6b39f916a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwY29sbGVjdGlvbiUyMGRpc3BsYXl8ZW58MXx8fHwxNzcxNTc0NDkwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Perfume collection display"
                className="w-full h-full object-cover"
                query="perfume collection display"
              />
            </div>
            <div>
              <h2 className="text-4xl mb-6">About DubaiCartPH</h2>
              <p className="text-gray-600 text-lg mb-4">
                Since 1990, DubaiCartPH has been dedicated to bringing you the finest selection of
                perfumes and fragrances from around the world. Our carefully curated collection
                features both timeless classics and contemporary masterpieces.
              </p>
              <p className="text-gray-600 text-lg mb-6">
                We believe that a great fragrance is more than just a scent – it's an expression
                of your personality, a memory in the making, and a work of art you wear every day.
              </p>
              <button className="px-8 py-3 border-2 border-black rounded-full hover:bg-black hover:text-white transition-colors">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </div>
  );
}