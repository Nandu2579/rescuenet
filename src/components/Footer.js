import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Mail, 
  Heart,
  Zap,
  Phone,
  MapPin,
  Clock
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Dashboard', to: '/dashboard' },
    { name: 'AI Chat', to: '/chatbot' },
    { name: 'Alerts', to: '/alerts' },
    { name: 'About', to: '/about' },
  ];

  const handleEmergencyClick = () => {
    alert('Emergency button clicked! This would trigger emergency protocols.');
  };

  const contactInfo = [
    { icon: Phone, text: '24/7 Emergency: 911', href: 'tel:911' },
    { icon: Mail, text: 'support@rescuenet.ai', href: 'mailto:support@rescuenet.ai' },
    { icon: MapPin, text: 'Global Response Network', href: '#' }
  ];

  return (
    <footer className="bg-white text-slate-800 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-teal-500 to-teal-700 bg-clip-text text-transparent">
                  RescueNet
                </span>
              </div>
              <p className="text-slate-600 mb-6 max-w-md leading-relaxed">
                AI-powered disaster response platform connecting victims, volunteers, and authorities for faster emergency response and better coordination.
              </p>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <Clock className="w-4 h-4" />
                <span>24/7 Emergency Response</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-6 text-slate-900">Platform</h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Link
                      to={link.to}
                      className="text-slate-600 hover:text-teal-600 transition-colors duration-200 flex items-center space-x-2"
                    >
                      <span>{link.name}</span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-lg font-semibold mb-6 text-slate-900">Emergency Contact</h3>
              <ul className="space-y-4">
                {contactInfo.map((contact, index) => {
                  const Icon = contact.icon;
                  return (
                    <motion.li
                      key={contact.text}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <a
                        href={contact.href}
                        className="text-slate-600 hover:text-teal-600 transition-colors duration-200 flex items-center space-x-3"
                      >
                        <Icon className="w-4 h-4 text-teal-600" />
                        <span className="text-sm">{contact.text}</span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-2 text-slate-500 text-sm"
            >
              <span>© {currentYear} RescueNet.</span>
              <span>Built with</span>
              <Heart className="w-4 h-4 text-crimson-500" />
              <span>for safer communities</span>
            </motion.div>
            {/* Spacer (social links removed) */}
            <div className="mt-4 md:mt-0" />
          </div>
        </div>

        {/* Emergency Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 rounded-xl p-4 bg-white border border-crimson-200 shadow-sm"
        >
          <div className="flex items-center justify-between flex-col sm:flex-row gap-3">
            <Zap className="w-5 h-5 text-crimson-600" />
            <span className="text-slate-700 font-semibold text-center">Emergency? Call 911 or use our AI Chat for instant assistance</span>
            <button onClick={handleEmergencyClick} className="btn-emergency px-4 py-2 rounded-lg font-semibold">Get Help</button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;