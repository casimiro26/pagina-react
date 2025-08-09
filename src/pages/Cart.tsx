import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart: React.FC = () => {
  const { cartItems, updateQuantity, removeFromCart, getTotalPrice, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Tu carrito está vacío</h2>
          <p className="text-gray-600 mb-8">
            Agrega algunos productos increíbles a tu carrito y comienza a comprar.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Continuar Comprando
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link
          to="/products"
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors mr-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Continuar Comprando
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Carrito de Compras</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-sm border">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Productos ({cartItems.length})
              </h2>
            </div>

            <div className="divide-y divide-gray-200">
              {cartItems.map((item) => (
                <div key={item.id} className="p-6 flex items-center space-x-4">
                  {/* Product Image */}
                  <Link to={`/product/${item.id}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 min-w-0">
                    <Link
                      to={`/product/${item.id}`}
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                    >
                      {item.name}
                    </Link>
                    <p className="text-gray-600 mt-1">
                      Color: Negro | Modelo: Estándar
                    </p>
                    <p className="text-xl font-bold text-gray-900 mt-2">
                      S/{item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-lg font-semibold w-8 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-1 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Total Price */}
                  <div className="text-right min-w-0">
                    <p className="text-xl font-bold text-gray-900">
                      S/{(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            {/* Cart Actions */}
            <div className="p-6 border-t border-gray-200 flex justify-between items-center">
              <button
                onClick={clearCart}
                className="text-red-600 hover:text-red-700 font-medium transition-colors"
              >
                Vaciar Carrito
              </button>
              <Link
                to="/products"
                className="text-blue-600 hover:text-blue-700 font-medium transition-colors"
              >
                Agregar más productos
              </Link>
            </div>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border sticky top-20">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Resumen del Pedido</h2>
            </div>

            <div className="p-6 space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cartItems.length} productos)</span>
                <span>S/{getTotalPrice().toFixed(2)}</span>
              </div>

              {/* Shipping */}
              <div className="flex justify-between text-gray-600">
                <span>Envío</span>
                <span className="text-green-600">
                  {getTotalPrice() >= 200 ? 'Gratis' : 'S/15.00'}
                </span>
              </div>

              {/* Discount */}
              <div className="flex justify-between text-green-600">
                <span>Descuento</span>
                <span>-S/50.00</span>
              </div>

              <hr className="border-gray-200" />

              {/* Total */}
              <div className="flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span>
                  S/{(getTotalPrice() + (getTotalPrice() >= 200 ? 0 : 15) - 50).toFixed(2)}
                </span>
              </div>

              {/* Free Shipping Notice */}
              {getTotalPrice() < 200 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-800">
                    ¡Agrega S/{(200 - getTotalPrice()).toFixed(2)} más para obtener envío gratis!
                  </p>
                </div>
              )}

              {/* Promo Code */}
              <div className="pt-4">
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Código de descuento"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                    Aplicar
                  </button>
                </div>
              </div>

              {/* Checkout Button */}
              <Link
                to="/checkout"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 px-4 rounded-lg font-semibold text-center block transition-colors"
              >
                Proceder al Pago
              </Link>

              {/* Payment Methods */}
              <div className="pt-4">
                <p className="text-sm text-gray-600 mb-2 text-center">Métodos de pago aceptados:</p>
                <div className="flex justify-center space-x-2">
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-2 py-1 rounded text-white text-xs font-semibold">
                    Yape
                  </div>
                  <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-2 py-1 rounded text-white text-xs font-semibold">
                    Plin
                  </div>
                  <div className="bg-gradient-to-r from-blue-500 to-yellow-500 px-2 py-1 rounded text-white text-xs font-semibold">
                    Mercado Pago
                  </div>
                </div>
              </div>

              {/* AI Recommendations */}
              <div className="pt-4 border-t border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-3">
                  🤖 Recomendaciones para ti
                </h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm">
                    <img
                      src="https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=60&h=60&dpr=2"
                      alt="Producto recomendado"
                      className="w-8 h-8 rounded"
                    />
                    <div className="flex-1">
                      <span className="text-gray-700">Teclado RGB</span>
                      <div className="text-blue-600 font-semibold">S/299.99</div>
                    </div>
                    <button className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;