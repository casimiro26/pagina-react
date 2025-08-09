import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, MapPin, Phone, Mail, Settings } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-orange-500 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Sr. Robot</h3>
                <p className="text-xs text-gray-300">Tech Store</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Tu tienda tecnológica de confianza con IA integrada, control de stock inteligente y soporte técnico especializado.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-orange-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-orange-400 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-semibold mb-4 text-blue-400">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-orange-400 transition-colors">Acerca de Nosotros</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-orange-400 transition-colors">Contáctanos</Link></li>
              <li><Link to="/technical-services" className="text-gray-300 hover:text-orange-400 transition-colors">Servicios Técnicos</Link></li>
              <li><Link to="/warranty" className="text-gray-300 hover:text-orange-400 transition-colors">Garantía</Link></li>
              <li><Link to="/shipping" className="text-gray-300 hover:text-orange-400 transition-colors">Envíos</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4 text-blue-400">Categorías</h4>
            <ul className="space-y-2">
              <li><Link to="/products/laptops" className="text-gray-300 hover:text-orange-400 transition-colors">Laptops</Link></li>
              <li><Link to="/products/printers" className="text-gray-300 hover:text-orange-400 transition-colors">Impresoras</Link></li>
              <li><Link to="/products/components" className="text-gray-300 hover:text-orange-400 transition-colors">Componentes</Link></li>
              <li><Link to="/products/accessories" className="text-gray-300 hover:text-orange-400 transition-colors">Accesorios</Link></li>
              <li><Link to="/products/audio" className="text-gray-300 hover:text-orange-400 transition-colors">Audio</Link></li>
              <li><Link to="/products/gadgets" className="text-gray-300 hover:text-orange-400 transition-colors">Gadgets</Link></li>
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-semibold mb-4 text-blue-400">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Av. Tecnología 123, San Isidro, Lima, Perú
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">+51 1 234-5678</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-orange-400 flex-shrink-0" />
                <span className="text-gray-300 text-sm">info@srrobot.pe</span>
              </div>
            </div>

            {/* App download */}
            <div className="mt-6">
              <h5 className="font-semibold mb-2 text-orange-400">Descarga nuestra App</h5>
              <div className="flex space-x-2">
                <button className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg text-xs transition-colors">
                  📱 Android APK
                </button>
                <button className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg text-xs transition-colors">
                  🍎 iOS App
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Payment methods */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <h4 className="font-semibold mb-4 text-center text-blue-400">Métodos de Pago</h4>
          <div className="flex flex-wrap justify-center items-center space-x-6 mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-2 rounded-lg text-white font-semibold">
              Yape
            </div>
            <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2 rounded-lg text-white font-semibold">
              Plin
            </div>
            <div className="bg-gradient-to-r from-blue-500 to-yellow-500 px-4 py-2 rounded-lg text-white font-semibold">
              Mercado Pago
            </div>
            <div className="bg-gray-600 px-4 py-2 rounded-lg text-white font-semibold">
              Transferencia
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 Sr. Robot Tech Store. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/privacy" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Política de Privacidad
              </Link>
              <Link to="/terms" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Términos de Uso
              </Link>
              <Link to="/returns" className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                Devoluciones
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;