import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CreditCard, MapPin, User, Lock } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout: React.FC = () => {
  const { cartItems, getTotalPrice } = useCart();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Shipping Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    district: '',
    postalCode: '',
    
    // Payment Info
    paymentMethod: 'yape'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Process order
      alert('¡Pedido procesado exitosamente!');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          No tienes productos en tu carrito
        </h2>
        <Link
          to="/products"
          className="inline-flex items-center bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Ir a Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-8">
        <Link
          to="/cart"
          className="flex items-center text-gray-600 hover:text-blue-600 transition-colors mr-4"
        >
          <ArrowLeft className="w-5 h-5 mr-1" />
          Volver al Carrito
        </Link>
        <h1 className="text-3xl font-bold text-gray-900">Finalizar Compra</h1>
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-4">
          {[
            { number: 1, title: 'Información de Envío', icon: <MapPin className="w-5 h-5" /> },
            { number: 2, title: 'Método de Pago', icon: <CreditCard className="w-5 h-5" /> },
            { number: 3, title: 'Confirmación', icon: <Lock className="w-5 h-5" /> }
          ].map((item) => (
            <div key={item.number} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                step >= item.number 
                  ? 'bg-blue-500 border-blue-500 text-white' 
                  : 'border-gray-300 text-gray-400'
              }`}>
                {step > item.number ? '✓' : item.icon}
              </div>
              <span className={`ml-2 font-medium ${
                step >= item.number ? 'text-blue-600' : 'text-gray-400'
              }`}>
                {item.title}
              </span>
              {item.number < 3 && (
                <div className={`w-12 h-0.5 mx-4 ${
                  step > item.number ? 'bg-blue-500' : 'bg-gray-300'
                }`}></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm border p-6">
            {/* Step 1: Shipping Information */}
            {step === 1 && (
              <div>
                <div className="flex items-center mb-6">
                  <User className="w-6 h-6 text-blue-500 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Información de Envío</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      Nombre *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Apellidos *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Teléfono *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección *
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    required
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Av. Ejemplo 123, Dpto 456"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                      Ciudad *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
                      Distrito *
                    </label>
                    <input
                      type="text"
                      id="district"
                      name="district"
                      required
                      value={formData.district}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 mb-2">
                      Código Postal
                    </label>
                    <input
                      type="text"
                      id="postalCode"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Payment Method */}
            {step === 2 && (
              <div>
                <div className="flex items-center mb-6">
                  <CreditCard className="w-6 h-6 text-blue-500 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Método de Pago</h2>
                </div>

                <div className="space-y-4 mb-6">
                  {[
                    { id: 'yape', name: 'Yape', description: 'Pago con QR de Yape', color: 'from-purple-600 to-blue-600' },
                    { id: 'plin', name: 'Plin', description: 'Pago con QR de Plin', color: 'from-blue-600 to-cyan-600' },
                    { id: 'mercadopago', name: 'Mercado Pago', description: 'Pago seguro con Mercado Pago', color: 'from-blue-500 to-yellow-500' },
                    { id: 'transfer', name: 'Transferencia Bancaria', description: 'Transferencia directa', color: 'from-gray-600 to-gray-700' }
                  ].map((method) => (
                    <div key={method.id} className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-blue-300 transition-colors">
                      <input
                        type="radio"
                        id={method.id}
                        name="paymentMethod"
                        value={method.id}
                        checked={formData.paymentMethod === method.id}
                        onChange={handleInputChange}
                        className="w-4 h-4 text-blue-600"
                      />
                      <label htmlFor={method.id} className="ml-3 flex-1 cursor-pointer">
                        <div className="flex items-center">
                          <div className={`px-3 py-1 rounded text-white text-sm font-semibold bg-gradient-to-r ${method.color} mr-3`}>
                            {method.name}
                          </div>
                          <div>
                            <div className="font-medium text-gray-900">{method.name}</div>
                            <div className="text-sm text-gray-600">{method.description}</div>
                          </div>
                        </div>
                      </label>
                    </div>
                  ))}
                </div>

                {/* Payment Details */}
                {formData.paymentMethod === 'yape' && (
                  <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                    <h3 className="font-semibold text-purple-900 mb-2">Instrucciones de Pago - Yape</h3>
                    <p className="text-purple-800 text-sm">
                      Al confirmar tu pedido, te mostraremos el código QR para que puedas pagar con Yape.
                      Luego deberás subir el comprobante de pago.
                    </p>
                  </div>
                )}

                {formData.paymentMethod === 'transfer' && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Datos para Transferencia</h3>
                    <div className="text-sm text-gray-700 space-y-1">
                      <p><strong>Banco:</strong> BCP</p>
                      <p><strong>Cuenta:</strong> 123-456789-0-12</p>
                      <p><strong>CCI:</strong> 00212312345678901234</p>
                      <p><strong>Titular:</strong> Sr. Robot Tech Store S.A.C.</p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Confirmation */}
            {step === 3 && (
              <div>
                <div className="flex items-center mb-6">
                  <Lock className="w-6 h-6 text-blue-500 mr-2" />
                  <h2 className="text-xl font-semibold text-gray-900">Confirmación del Pedido</h2>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Información de Envío</h3>
                  <div className="text-sm text-gray-700 space-y-1">
                    <p><strong>Nombre:</strong> {formData.firstName} {formData.lastName}</p>
                    <p><strong>Email:</strong> {formData.email}</p>
                    <p><strong>Teléfono:</strong> {formData.phone}</p>
                    <p><strong>Dirección:</strong> {formData.address}</p>
                    <p><strong>Ciudad:</strong> {formData.city}, {formData.district}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-6">
                  <h3 className="font-semibold text-gray-900 mb-3">Método de Pago</h3>
                  <p className="text-sm text-gray-700 capitalize">{formData.paymentMethod}</p>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <p className="text-green-800 text-sm">
                    ✅ Al confirmar tu pedido recibirás un email con los detalles y las instrucciones de pago.
                    Tu pedido será procesado una vez que recibamos la confirmación del pago.
                  </p>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Anterior
                </button>
              )}
              <button
                type="submit"
                className="ml-auto px-8 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-semibold transition-colors"
              >
                {step === 3 ? 'Confirmar Pedido' : 'Continuar'}
              </button>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow-sm border p-6 sticky top-20">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Resumen del Pedido</h2>

            {/* Products */}
            <div className="space-y-3 mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      Cantidad: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    S/{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-2 border-t border-gray-200 pt-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span>S/{getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Envío</span>
                <span>{getTotalPrice() >= 200 ? 'Gratis' : 'S/15.00'}</span>
              </div>
              <div className="flex justify-between text-lg font-bold text-gray-900 border-t border-gray-200 pt-2">
                <span>Total</span>
                <span>S/{(getTotalPrice() + (getTotalPrice() >= 200 ? 0 : 15)).toFixed(2)}</span>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-6 flex items-center text-sm text-gray-600">
              <Lock className="w-4 h-4 mr-2" />
              <span>Transacción 100% segura</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;