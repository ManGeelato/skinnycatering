import { useState } from 'react';
import { Plus } from 'lucide-react';
import { menuItems as staticMenuItems } from '../data/menuItems';
import { MenuItem } from '../types/menu';
import { useCart } from '../contexts/CartContext';

export default function MenuPage() {
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const { addToCart } = useCart();

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    setAddedToCart(item.id);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const categories = Array.from(new Set(staticMenuItems.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-black text-white py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">Our Menu</h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto px-4">
            Discover our delicious selection of platters, perfect for any occasion
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {categories.map(category => {
            const categoryItems = staticMenuItems.filter(item => item.category === category);

            return (
              <div key={category} className="mb-12 sm:mb-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-black mb-6 sm:mb-8 capitalize">
                  {category} Platters
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {categoryItems.map(item => (
                    <div
                      key={item.id}
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                    >
                      <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                        />
                      </div>

                      <div className="p-4 sm:p-6">
                        <h3 className="text-xl sm:text-2xl font-bold text-black mb-2">
                          {item.name}
                        </h3>
                        <p className="text-sm sm:text-base text-gray-600 mb-4 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-2">
                          {/* <span className="text-xl sm:text-2xl font-bold text-red-600">
                            R {item.price.toFixed(2)}
                          </span> */}

                          <button
                            onClick={() => handleAddToCart(item)}
                            className={`w-full sm:w-auto px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg text-sm sm:text-base font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                              addedToCart === item.id
                                ? 'bg-green-600 text-white'
                                : 'bg-red-600 text-white hover:bg-red-700 transform hover:-translate-y-0.5'
                            }`}
                          >
                            <Plus size={18} className="sm:w-5 sm:h-5" />
                            <span>{addedToCart === item.id ? 'Added!' : 'Add to Cart'}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {staticMenuItems.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-600 text-xl">
            No menu items available at the moment. Please check back later.
          </p>
        </div>
      )}
    </div>
  );
}
