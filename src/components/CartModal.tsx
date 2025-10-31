import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = 'Hi SkinnyChefs! I would like to order:%0A%0A';

    cart.forEach(item => {
      message += `${item.quantity}x ${item.name}%0A`;
    });

    message += `%0APlease confirm pricing and availability. Thank you!`;

    const whatsappNumber = '27630668806';
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, '_blank');

    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />

      <div className="absolute right-0 top-0 h-full w-full sm:max-w-md bg-white shadow-2xl flex flex-col">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-xl sm:text-2xl font-bold text-black flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 sm:w-7 sm:h-7" />
            Your Cart
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-black transition-colors p-1"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-4">
              <ShoppingBag className="w-16 h-16 sm:w-20 sm:h-20 text-gray-300 mb-4" />
              <p className="text-gray-500 text-base sm:text-lg">Your cart is empty</p>
              <p className="text-gray-400 text-xs sm:text-sm mt-2">Add some delicious items from our menu!</p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {cart.map(item => (
                <div key={item.id} className="bg-gray-50 rounded-lg p-3 sm:p-4">
                  <div className="flex gap-3 sm:gap-4">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-black mb-1 text-sm sm:text-base truncate">{item.name}</h3>

                      <div className="flex items-center gap-2 sm:gap-3 mt-2 sm:mt-3">
                        <div className="flex items-center gap-1 sm:gap-2 bg-white rounded-lg border border-gray-300">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-l-lg transition-colors"
                          >
                            <Minus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                          <span className="px-2 sm:px-3 font-semibold text-sm sm:text-base">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-r-lg transition-colors"
                          >
                            <Plus className="w-3 h-3 sm:w-4 sm:h-4" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50">
            <button
              onClick={handleCheckout}
              className="w-full py-3 sm:py-4 text-sm sm:text-base bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>Checkout via WhatsApp</span>
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-2 sm:mt-3 py-2.5 sm:py-3 text-sm sm:text-base text-gray-600 hover:text-red-600 font-medium transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
