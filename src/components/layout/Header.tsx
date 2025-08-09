import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Heart, Settings } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { cartItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const categories = [
    { name: 'Laptops', path: '/products/laptops' },
    { name: 'Impresoras', path: '/products/printers' },
    { name: 'Componentes', path: '/products/components' },
    { name: 'Accesorios', path: '/products/accessories' },
    { name: 'Audio', path: '/products/audio' },
    { name: 'Gadgets', path: '/products/gadgets' }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${searchQuery}`);
    }
  };

  return (
    <header className="fixed top-0 w-full bg-black text-white shadow-lg z-50">
      {/* Top bar */}
      <div className="bg-gray-900 text-sm">
        <div className="container mx-auto px-4 py-2 flex justify-between items-center">
          <span>Envío gratis en compras mayores a S/200</span>
          <div className="flex space-x-4">
            <Link to="/technical-services" className="hover:text-orange-400 transition-colors">
              Soporte Técnico
            </Link>
            <span>|</span>
            <span>📱 Descarga nuestra App</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">Sr. Robot</h1>
              <p className="text-xs text-gray-300">Tech Store</p>
            </div>
          </Link>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex-1 max-w-2xl mx-8 hidden md:block">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar productos tecnológicos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white text-black border-2 border-transparent focus:border-blue-500 outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 px-4 py-1 rounded-lg transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>

          {/* Action buttons */}
          <div className="flex items-center space-x-4">
            <Link
              to="/favorites"
              className="hidden md:flex items-center space-x-1 hover:text-orange-400 transition-colors"
            >
              <Heart className="w-5 h-5" />
              <span className="hidden lg:block">Favoritos</span>
            </Link>

            <Link
              to="/cart"
              className="flex items-center space-x-1 hover:text-orange-400 transition-colors relative"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="hidden lg:block">Carrito</span>
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative group">
                <button className="flex items-center space-x-1 hover:text-orange-400 transition-colors">
                  <User className="w-5 h-5" />
                  <span className="hidden lg:block">{user.name}</span>
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white text-black rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Mi Perfil</Link>
                  <Link to="/orders" className="block px-4 py-2 hover:bg-gray-100">Mis Pedidos</Link>
                  <Link to="/repairs" className="block px-4 py-2 hover:bg-gray-100">Reparaciones</Link>
                  <button onClick={logout} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center space-x-1 hover:text-orange-400 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="hidden lg:block">Ingresar</span>
              </Link>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile search */}
        <form onSubmit={handleSearch} className="mt-3 md:hidden">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white text-black border-2 border-transparent focus:border-blue-500 outline-none transition-colors"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 px-4 py-1 rounded-lg transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>

      {/* Categories navigation */}
      <nav className="bg-gray-900 border-t border-gray-700">
        <div className="container mx-auto px-4 py-2">
          <div className="hidden md:flex space-x-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                className="hover:text-orange-400 transition-colors py-1"
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900 border-t border-gray-700">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={category.path}
                onClick={() => setIsMenuOpen(false)}
                className="block hover:text-orange-400 transition-colors py-2"
              >
                {category.name}
              </Link>
            ))}
            <div className="border-t border-gray-700 pt-2 mt-4">
              <Link
                to="/technical-services"
                onClick={() => setIsMenuOpen(false)}
                className="block hover:text-orange-400 transition-colors py-2"
              >
                Soporte Técnico
              </Link>
              <Link
                to="/favorites"
                onClick={() => setIsMenuOpen(false)}
                className="block hover:text-orange-400 transition-colors py-2"
              >
                Favoritos
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;