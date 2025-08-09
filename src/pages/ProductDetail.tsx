import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Heart, ShoppingCart, Truck, Shield, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('Negro');
  const [selectedModel, setSelectedModel] = useState('Estándar');

  // Mock product data
  const product = {
    id: 1,
    name: 'Laptop Gaming ASUS ROG Strix G15',
    price: 3299.99,
    originalPrice: 3799.99,
    rating: 4.8,
    reviews: 124,
    badge: 'Más Vendido',
    stock: 15,
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2',
      'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=2'
    ],
    colors: ['Negro', 'Rojo', 'Azul'],
    models: ['Estándar', 'Pro', 'Ultimate'],
    description: 'Laptop gaming de alto rendimiento con procesador AMD Ryzen 7, tarjeta gráfica NVIDIA RTX 4060, 16GB RAM DDR4 y SSD 512GB. Diseñada para gamers exigentes que buscan la mejor experiencia de juego.',
    specifications: {
      'Procesador': 'AMD Ryzen 7 6800H',
      'Memoria RAM': '16GB DDR4',
      'Almacenamiento': 'SSD 512GB NVMe',
      'Tarjeta Gráfica': 'NVIDIA GeForce RTX 4060',
      'Pantalla': '15.6" Full HD 144Hz',
      'Sistema Operativo': 'Windows 11 Home',
      'Batería': '90Wh',
      'Peso': '2.3 kg',
      'Conectividad': 'Wi-Fi 6, Bluetooth 5.2',
      'Puertos': '3x USB-A, 1x USB-C, HDMI, Audio Jack'
    },
    features: [
      'Diseño gaming con iluminación RGB personalizable',
      'Sistema de refrigeración avanzado ROG Intelligent Cooling',
      'Teclado mecánico con retroiluminación RGB por tecla',
      'Audio premium con tecnología DTS:X Ultra',
      'Panel de 144Hz para gaming competitivo'
    ],
    warranty: '2 años de garantía oficial ASUS + 6 meses extendidos'
  };

  const relatedProducts = [
    {
      id: 2,
      name: 'Teclado Mecánico RGB',
      price: 299.99,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.6
    },
    {
      id: 3,
      name: 'Auriculares Gaming Pro',
      price: 199.99,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.7
    },
    {
      id: 4,
      name: 'Monitor 4K 27 pulgadas',
      price: 899.99,
      image: 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.9
    }
  ];

  const reviews = [
    {
      id: 1,
      user: 'Carlos M.',
      rating: 5,
      date: '2025-01-15',
      comment: 'Excelente laptop gaming, muy fluida y con gran rendimiento en todos los juegos. La recomiendo 100%.',
      verified: true
    },
    {
      id: 2,
      user: 'María S.',
      rating: 4,
      date: '2025-01-10',
      comment: 'Muy buena calidad de construcción y pantalla. Solo le falta un poco más de batería para uso prolongado.',
      verified: true
    },
    {
      id: 3,
      user: 'Luis R.',
      rating: 5,
      date: '2025-01-08',
      comment: 'Perfecta para trabajo y gaming. El teclado RGB es increíble y la refrigeración funciona muy bien.',
      verified: true
    }
  ];

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity
    });
  };

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-600 mb-8">
        <button className="flex items-center hover:text-blue-600 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-1" />
          Volver
        </button>
        <span className="mx-2"></span>
        <span>Laptops</span>
        <span className="mx-2"></span>
        <span>Gaming</span>
        <span className="mx-2"></span>
        <span className="text-gray-900">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="mb-4">
            <img
              src={product.images[selectedImage]}
              alt={product.name}
              className="w-full h-96 object-cover rounded-lg"
            />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <span className="bg-green-500 text-white px-3 py-1 text-sm font-semibold rounded-full">
                  {product.badge}
                </span>
              </div>
            )}
            {discount > 0 && (
              <div className="absolute top-4 right-4">
                <span className="bg-red-500 text-white px-3 py-1 text-sm font-semibold rounded-full">
                  -{discount}%
                </span>
              </div>
            )}
          </div>
          <div className="flex space-x-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? 'border-blue-500' : 'border-gray-200'
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < Math.floor(product.rating)
                      ? 'text-yellow-400 fill-current'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-gray-600">
              {product.rating} ({product.reviews} reseñas)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center space-x-3 mb-6">
            <span className="text-3xl font-bold text-gray-900">
              S/{product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-xl text-gray-500 line-through">
                S/{product.originalPrice.toFixed(2)}
              </span>
            )}
            {discount > 0 && (
              <span className="text-green-600 font-semibold">
                Ahorras S/{(product.originalPrice - product.price).toFixed(2)}
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="mb-6">
            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
              product.stock > 10 ? 'bg-green-100 text-green-800' :
              product.stock > 0 ? 'bg-yellow-100 text-yellow-800' :
              'bg-red-100 text-red-800'
            }`}>
              {product.stock > 10 ? 'En stock' :
               product.stock > 0 ? `Últimas ${product.stock} unidades` :
               'Agotado'}
            </span>
          </div>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {/* Color */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Color:</h3>
              <div className="flex space-x-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                      selectedColor === color
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Model */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Modelo:</h3>
              <div className="flex space-x-2">
                {product.models.map((model) => (
                  <button
                    key={model}
                    onClick={() => setSelectedModel(model)}
                    className={`px-4 py-2 border rounded-lg font-medium transition-colors ${
                      selectedModel === model
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {model}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Cantidad:</h3>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col space-y-4 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white py-3 px-6 rounded-lg font-semibold text-lg transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="w-5 h-5" />
              <span>Agregar al Carrito</span>
            </button>
            <button className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold text-lg transition-colors">
              Comprar Ahora
            </button>
            <button className="w-full border border-gray-300 hover:border-gray-400 text-gray-700 py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2">
              <Heart className="w-5 h-5" />
              <span>Agregar a Favoritos</span>
            </button>
          </div>

          {/* Benefits */}
          <div className="space-y-3 border-t border-gray-200 pt-6">
            <div className="flex items-center space-x-3">
              <Truck className="w-5 h-5 text-green-600" />
              <span className="text-gray-700">Envío gratis en compras mayores a S/200</span>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700">{product.warranty}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-16">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8">
            <button className="py-4 px-1 border-b-2 border-blue-500 font-medium text-blue-600">
              Descripción
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
              Especificaciones
            </button>
            <button className="py-4 px-1 border-b-2 border-transparent font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
              Reseñas ({product.reviews})
            </button>
          </nav>
        </div>

        <div className="py-8">
          {/* Description */}
          <div>
            <p className="text-gray-700 mb-6">{product.description}</p>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Características Principales:</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Productos Relacionados</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {relatedProducts.map((relatedProduct) => (
            <div key={relatedProduct.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow border">
              <img
                src={relatedProduct.image}
                alt={relatedProduct.name}
                className="w-full h-48 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{relatedProduct.name}</h3>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">
                    S/{relatedProduct.price.toFixed(2)}
                  </span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">{relatedProduct.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;