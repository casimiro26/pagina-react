import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, Shield, Headphones, Zap, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from '../components/products/ProductCard';

const Home: React.FC = () => {
  const banners = [
    {
      id: 1,
      title: 'Laptops Gaming',
      subtitle: 'Hasta 40% de descuento',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      cta: 'Ver Ofertas',
      link: '/products/laptops'
    },
    {
      id: 2,
      title: 'Componentes PC',
      subtitle: 'Arma tu setup ideal',
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      cta: 'Explorar',
      link: '/products/components'
    },
    {
      id: 3,
      title: 'Audio Profesional',
      subtitle: 'Sonido de alta calidad',
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      cta: 'Descubrir',
      link: '/products/audio'
    }
  ];

  const categories = [
    { name: 'Laptops', icon: '💻', link: '/products/laptops', count: '250+ productos' },
    { name: 'Impresoras', icon: '🖨️', link: '/products/printers', count: '80+ productos' },
    { name: 'Componentes', icon: '🔧', link: '/products/components', count: '500+ productos' },
    { name: 'Accesorios', icon: '⌨️', link: '/products/accessories', count: '300+ productos' },
    { name: 'Audio', icon: '🎧', link: '/products/audio', count: '150+ productos' },
    { name: 'Gadgets', icon: '📱', link: '/products/gadgets', count: '200+ productos' }
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'Laptop Gaming ASUS ROG Strix',
      price: 3299.99,
      originalPrice: 3799.99,
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.8,
      reviews: 124,
      badge: 'Más Vendido'
    },
    {
      id: 2,
      name: 'Teclado Mecánico RGB',
      price: 299.99,
      originalPrice: 399.99,
      image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.6,
      reviews: 89,
      badge: 'Oferta'
    },
    {
      id: 3,
      name: 'Auriculares Gaming Pro',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.7,
      reviews: 156,
      badge: 'Nuevo'
    },
    {
      id: 4,
      name: 'Monitor 4K 27 pulgadas',
      price: 899.99,
      originalPrice: 1099.99,
      image: 'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&dpr=2',
      rating: 4.9,
      reviews: 67,
      badge: 'Recomendado'
    }
  ];

  const benefits = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Envío Gratis',
      description: 'En compras mayores a S/200'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Garantía Extendida',
      description: 'Hasta 3 años en productos seleccionados'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Soporte 24/7',
      description: 'Atención técnica especializada'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'IA Personalizada',
      description: 'Recomendaciones inteligentes'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Carousel */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div className="flex transition-transform duration-500 h-full">
          {banners.map((banner, index) => (
            <div key={banner.id} className="min-w-full relative">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center">
                <div className="container mx-auto px-4">
                  <div className="max-w-2xl text-white">
                    <h1 className="text-4xl md:text-6xl font-bold mb-4">
                      {banner.title}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-orange-400">
                      {banner.subtitle}
                    </p>
                    <Link
                      to={banner.link}
                      className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors group"
                    >
                      {banner.cta}
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <button className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-75 text-white p-2 rounded-full transition-all">
          <ChevronRight className="w-6 h-6" />
        </button>
      </section>

      {/* Benefits */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="text-blue-500 flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Categorías Destacadas
            </h2>
            <p className="text-xl text-gray-600">
              Encuentra todo lo que necesitas en tecnología
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={category.link}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 group"
              >
                <div className="text-center">
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                    {category.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                  <p className="text-gray-500 text-sm">{category.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Productos Destacados
              </h2>
              <p className="text-xl text-gray-600">
                Los más vendidos y recomendados por nuestra IA
              </p>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center text-blue-500 hover:text-blue-600 font-semibold transition-colors group"
            >
              Ver todos
              <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center md:hidden">
            <Link
              to="/products"
              className="inline-flex items-center text-blue-500 hover:text-blue-600 font-semibold transition-colors group"
            >
              Ver todos los productos
              <ArrowRight className="ml-1 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* AI Assistant CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              🤖 Asistente IA Personalizado
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Nuestro asistente inteligente te ayuda a encontrar el producto perfecto,
              resolver dudas técnicas y seguir tus pedidos en tiempo real.
            </p>
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg transition-colors inline-flex items-center">
              Chatear con Sr. Robot AI
              <Zap className="ml-2 w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Technical Services */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                🔧 Servicios Técnicos Especializados
              </h2>
              <p className="text-xl mb-8 text-gray-300">
                Reparación y mantenimiento de laptops, impresoras y equipos electrónicos
                con seguimiento en tiempo real y garantía extendida.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  Diagnóstico gratuito y presupuesto sin compromiso
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  Seguimiento por WhatsApp, email o nuestra app
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  Técnicos certificados y repuestos originales
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mr-3"></div>
                  Garantía de 6 meses en todas las reparaciones
                </li>
              </ul>
              <Link
                to="/technical-services"
                className="inline-flex items-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-colors group"
              >
                Solicitar Servicio
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Servicios Técnicos"
                className="rounded-lg shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              📧 Mantente Actualizado
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Recibe ofertas exclusivas, nuevos productos y consejos técnicos directamente en tu email
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                placeholder="Tu correo electrónico"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
              >
                Suscribirse
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;