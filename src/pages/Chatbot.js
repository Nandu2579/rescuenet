import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Mic, 
  MapPin, 
  Phone, 
  Heart, 
  AlertTriangle, 
  User,
  Bot,
  Camera,
  Shield,
  Clock,
  CheckCircle,
  Zap
} from 'lucide-react';

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hello! I\'m RescueNet AI Assistant. I\'m here to provide immediate crisis support. How can I help you today?',
      timestamp: new Date(),
      status: 'read'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickResponses = [
    'I need medical help',
    'I\'m trapped',
    'I need food and water',
    'I lost my family',
    'I need shelter',
    'Report an emergency'
  ];

  const emergencyActions = [
    { icon: Phone, label: 'Call 911', color: 'from-red-500 to-red-700' },
    { icon: MapPin, label: 'Share Location', color: 'from-orange-500 to-orange-600' },
    { icon: AlertTriangle, label: 'Send Alert', color: 'from-gray-600 to-gray-800' },
    { icon: Heart, label: 'Medical Help', color: 'from-red-600 to-red-800' }
  ];

  const handleSendMessage = async (message) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateBotResponse(message);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse,
        timestamp: new Date(),
        status: 'read'
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1500);
  };

  const generateBotResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('medical') || lowerMessage.includes('help') || lowerMessage.includes('hurt')) {
      setEmergencyMode(true);
      return '🚨 MEDICAL EMERGENCY DETECTED. Connecting you with emergency medical services immediately. Please stay calm and share your exact location. Help is dispatched!';
    } else if (lowerMessage.includes('trapped') || lowerMessage.includes('stuck')) {
      setEmergencyMode(true);
      return '🆘 RESCUE NEEDED. Alerting rescue teams to your location right now. Try to make noise to help rescuers find you. Stay strong!';
    } else if (lowerMessage.includes('food') || lowerMessage.includes('water')) {
      return '📦 RELIEF SUPPLIES. Coordinating with relief teams for food and water delivery. Nearest distribution point will be shared shortly.';
    } else if (lowerMessage.includes('family') || lowerMessage.includes('lost')) {
      return '👥 FAMILY SEARCH. Connecting you with family reunification services. Please provide names and last known locations.';
    } else if (lowerMessage.includes('shelter')) {
      return '🏠 SHELTER ASSISTANCE. Finding nearest emergency shelter with availability. Location details incoming.';
    } else if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      setEmergencyMode(true);
      return '🚨 EMERGENCY PROTOCOL ACTIVATED. All relevant services are being notified. Stay on the line for further assistance.';
    } else {
      return '✅ I understand your situation. Could you provide more details so I can assist you better? I\'m here to help 24/7.';
    }
  };

  const handleQuickResponse = (response) => {
    handleSendMessage(response);
  };

  const handleEmergencyAction = (action) => {
    const actionMessage = {
      id: Date.now(),
      type: 'system',
      content: `🚨 ${action.label} activated. Emergency services notified.`,
      timestamp: new Date(),
      status: 'read',
      isEmergency: true
    };
    setMessages(prev => [...prev, actionMessage]);
  };

  const formatTime = (timestamp) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      {/* Header moves with page (only navbar fixed) */}
      <div className="bg-transparent">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 bg-gradient-to-br from-teal-600 to-teal-700 rounded-xl flex items-center justify-center shadow">
                <Bot className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold text-slate-800">RescueNet AI Assistant</h1>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-slate-600">Online • 24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-semibold">Emergency Ready</div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Container */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-200">
          {/* Emergency Mode Banner */}
          <AnimatePresence>
            {emergencyMode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gradient-to-r from-crimson-600 to-crimson-700 p-4"
              >
                <div className="flex items-center justify-between text-white">
                  <div className="flex items-center space-x-3">
                    <AlertTriangle className="w-6 h-6" />
                    <span className="font-bold">Emergency Mode Active</span>
                  </div>
                  <div className="flex space-x-2">
                    {emergencyActions.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <motion.button
                          key={action.label}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEmergencyAction(action)}
                          className="bg-white/20 p-2 rounded-lg hover:bg-white/30 transition-colors"
                        >
                          <Icon className="w-5 h-5" />
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Chat Messages */}
          <div className="h-96 overflow-y-auto p-6 space-y-4 bg-slate-50">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                    message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                  }`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                      message.type === 'user' 
                        ? 'bg-gradient-to-br from-teal-600 to-teal-700' 
                        : message.type === 'system'
                          ? 'bg-gradient-to-br from-crimson-600 to-crimson-700' 
                          : 'bg-gradient-to-br from-slate-600 to-slate-800'
                    }`}>
                      {message.type === 'user' ? (
                        <User className="w-4 h-4 text-white" />
                      ) : message.type === 'system' ? (
                        <Shield className="w-4 h-4 text-white" />
                      ) : (
                        <Bot className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`rounded-2xl px-4 py-3 ${
                      message.type === 'user'
                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white'
                        : message.isEmergency || message.type === 'system'
                          ? 'bg-crimson-50 text-crimson-700 border border-crimson-200'
                          : 'bg-white text-slate-900 shadow-sm border'
                    }`}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <p className={`text-xs ${
                          message.type === 'user' ? 'text-teal-100' : 'text-slate-500'
                        }`}>
                          {formatTime(message.timestamp)}
                        </p>
                        {message.type === 'user' && (
                          <CheckCircle className="w-3 h-3 text-teal-200" />
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            <AnimatePresence>
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex justify-start"
                >
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-slate-600 to-slate-800 rounded-xl flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white rounded-2xl px-4 py-3 shadow-sm border">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Responses */}
          <div className="p-4 pt-2">
            <div className="mb-4">
              <p className="text-sm text-slate-600 mb-3 font-medium">Quick Actions:</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {quickResponses.map((response) => (
                  <motion.button
                    key={response}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleQuickResponse(response)}
                    className="px-3 py-2 bg-teal-50 text-teal-700 text-sm rounded-xl hover:bg-teal-100 transition-colors font-medium"
                  >
                    {response}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 text-slate-600 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-colors"
              >
                <Camera className="w-5 h-5" />
              </motion.button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputMessage)}
                  placeholder="Type your emergency message..."
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsRecording(!isRecording)}
                className={`p-3 rounded-xl transition-colors ${
                  isRecording 
                    ? 'bg-crimson-600 text-white hover:bg-crimson-700' 
                    : 'bg-slate-600 text-white hover:bg-slate-700'
                }`}
              >
                <Mic className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendMessage(inputMessage)}
                disabled={!inputMessage.trim()}
                className="p-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-xl hover:from-teal-700 hover:to-teal-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white rounded-xl shadow-sm p-4 border">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-teal-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Response Time</p>
                <p className="text-xs text-gray-600">Average 30 seconds</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border">
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-teal-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">Secure Chat</p>
                <p className="text-xs text-gray-600">End-to-end encrypted</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border">
            <div className="flex items-center space-x-3">
              <Zap className="w-5 h-5 text-teal-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">AI Powered</p>
                <p className="text-xs text-gray-600">Smart assistance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;