import React, { useState } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const AIChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: '¡Hola! Soy Sr. Robot AI, tu asistente tecnológico. ¿En qué puedo ayudarte hoy?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: getBotResponse(inputMessage),
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 1000);
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('laptop') || message.includes('portátil')) {
      return '🖥️ ¡Excelente elección! Tenemos una gran variedad de laptops. ¿Buscas algo para gaming, trabajo, o uso general? También puedo recomendarte según tu presupuesto.';
    }
    
    if (message.includes('precio') || message.includes('costo')) {
      return '💰 Nuestros precios son muy competitivos. ¿Qué producto específico te interesa? También tenemos ofertas especiales y planes de financiamiento.';
    }
    
    if (message.includes('garantía') || message.includes('garantia')) {
      return '🛡️ Todos nuestros productos incluyen garantía. Los componentes tienen 1 año, laptops 2 años, y ofrecemos garantía extendida hasta 3 años en productos seleccionados.';
    }
    
    if (message.includes('envío') || message.includes('envio') || message.includes('delivery')) {
      return '🚚 ¡Envío gratis en compras mayores a S/200! Para Lima entregamos en 24-48 horas, y para provincias 3-5 días hábiles.';
    }
    
    if (message.includes('reparación') || message.includes('reparacion') || message.includes('técnico')) {
      return '🔧 Nuestro servicio técnico es especializado. Ofrecemos diagnóstico gratuito, reparación con garantía de 6 meses y seguimiento en tiempo real. ¿Qué equipo necesitas reparar?';
    }
    
    if (message.includes('pago') || message.includes('payment')) {
      return '💳 Aceptamos Yape, Plin, Mercado Pago y transferencias bancarias. También manejamos cuotas sin interés con algunas tarjetas de crédito.';
    }
    
    return '🤖 Gracias por tu consulta. Puedo ayudarte con información sobre productos, precios, garantías, envíos, servicios técnicos y más. ¿Hay algo específico que te interese?';
  };

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-50 ${
          isOpen ? 'hidden' : 'block'
        }`}
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-white rounded-lg shadow-xl z-50 flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="w-5 h-5" />
              <div>
                <h3 className="font-semibold">Sr. Robot AI</h3>
                <p className="text-xs opacity-90">Asistente Tecnológico</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white hover:bg-opacity-20 p-1 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    message.isBot
                      ? 'bg-gray-100 text-gray-800'
                      : 'bg-blue-500 text-white'
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-4">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <button
                type="submit"
                disabled={!inputMessage.trim()}
                className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white p-2 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default AIChat;