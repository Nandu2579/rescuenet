import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Package, 
  Truck, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Phone,
  MessageCircle,
  Activity,
  TrendingUp,
  Eye,
  Plus,
  Search,
  RefreshCw,
  Bell,
  Settings,
  Zap,
  Shield,
  Heart,
  Navigation,
  Layers,
  Target,
  Gauge,
  Menu,
  X,
  Home,
  BarChart3
} from 'lucide-react';

const RescueNetApp = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Enhanced data for RescueNet
  const stats = [
    { 
      title: 'Active Rescues', 
      value: 12, 
      change: '+3 new', 
      icon: Shield, 
      color: 'text-red-600', 
      bg: 'bg-red-50',
      bgGradient: 'from-red-500 to-red-600' 
    },
    { 
      title: 'Victims Assisted', 
      value: 247, 
      change: '+23 today', 
      icon: Heart, 
      color: 'text-teal-600', 
      bg: 'bg-teal-50',
      bgGradient: 'from-teal-500 to-teal-600' 
    },
    { 
      title: 'Active Volunteers', 
      value: 89, 
      change: '+12 online', 
      icon: Users, 
      color: 'text-blue-600', 
      bg: 'bg-blue-50',
      bgGradient: 'from-blue-500 to-blue-600' 
    },
    { 
      title: 'Response Time', 
      value: '8.5', 
      unit: 'min', 
      change: '-2.3 min', 
      icon: Zap, 
      color: 'text-green-600', 
      bg: 'bg-green-50',
      bgGradient: 'from-green-500 to-green-600' 
    }
  ];

  const criticalAlerts = [
    { 
      id: 1, 
      severity: 'critical', 
      location: 'Downtown Area - Building 247', 
      description: 'Building collapse - 15 people trapped', 
      time: '2 min ago', 
      status: 'active',
      responders: 8,
      victims: 15
    },
    { 
      id: 2, 
      severity: 'high', 
      location: 'Central Park Medical Center', 
      description: 'Mass casualty - Medical teams needed', 
      time: '5 min ago', 
      status: 'active',
      responders: 12,
      victims: 8
    },
    { 
      id: 3, 
      severity: 'medium', 
      location: 'West District - Flood Zone', 
      description: 'Water rescue operations ongoing', 
      time: '8 min ago', 
      status: 'responding',
      responders: 6,
      victims: 12
    }
  ];

  const activeVolunteers = [
    { 
      id: 1, 
      name: 'Sarah Johnson', 
      specialty: 'Medical Response', 
      location: 'Downtown Area', 
      status: 'active', 
      rating: 4.9,
      missions: 23,
      availability: 'immediate'
    },
    { 
      id: 2, 
      name: 'Mike Chen', 
      specialty: 'Search & Rescue', 
      location: 'Central Park', 
      status: 'active', 
      rating: 4.8,
      missions: 31,
      availability: 'immediate'
    },
    { 
      id: 3, 
      name: 'Emma Davis', 
      specialty: 'Communication', 
      location: 'Command Center', 
      status: 'coordinating', 
      rating: 4.7,
      missions: 18,
      availability: 'busy'
    }
  ];

  const resourceStatus = [
    { item: 'Medical Kits', available: 156, critical: 50, status: 'good', trend: 'up' },
    { item: 'Rescue Vehicles', available: 23, critical: 5, status: 'good', trend: 'stable' },
    { item: 'Communication Devices', available: 89, critical: 20, status: 'low', trend: 'down' },
    { item: 'Emergency Supplies', available: 67, critical: 30, status: 'critical', trend: 'down' }
  ];

  const dashboardTabs = [
    { id: 'overview', name: 'Command Center', icon: Gauge },
    { id: 'alerts', name: 'Active Alerts', icon: AlertTriangle },
    { id: 'volunteers', name: 'Response Teams', icon: Users },
    { id: 'resources', name: 'Resources', icon: Package },
    { id: 'communication', name: 'Communications', icon: MessageCircle }
  ];

  const navItems = [
    { name: 'Home', id: 'home', icon: Home },
    { name: 'Dashboard', id: 'dashboard', icon: BarChart3 },
    { name: 'AI Chat', id: 'chatbot', icon: MessageCircle },
    { name: 'Alerts', id: 'alerts', icon: AlertTriangle },
  ];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleEmergencyClick = () => {
    alert('Emergency protocol activated! All units will be notified immediately.');
  };

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
  };

  // Navbar Component
  const Navbar = () => (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-lg' 
        : 'bg-white/90 backdrop-blur-md shadow-md'
    }`}>
      <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-teal-600 to-teal-700 bg-clip-text text-transparent">
              RescueNet
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-teal-500 text-white shadow-lg'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Emergency Button */}
          <div className="hidden md:block">
            <button 
              onClick={handleEmergencyClick}
              className="px-6 py-2 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold flex items-center space-x-2 hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Zap className="w-4 h-4" />
              <span>Emergency</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 w-full ${
                    isActive
                      ? 'bg-teal-500 text-white'
                      : 'text-slate-700 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </button>
              );
            })}
            
            <div className="pt-2">
              <button 
                onClick={handleEmergencyClick}
                className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-semibold flex items-center justify-center space-x-2 hover:from-red-600 hover:to-red-700 transition-all duration-300"
              >
                <Zap className="w-4 h-4" />
                <span>Emergency</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );

  // Home Page Component
  const HomePage = () => (
    <div className="min-h-screen bg-gradient-to-br from-teal-600 via-teal-700 to-slate-800 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="inline-flex items-center space-x-2 bg-white/10 rounded-full px-4 py-2 mb-8">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">3-in-1 Disaster Response Platform</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold mb-6">
              Chaos in Crisis?
              <br />
              <span className="text-teal-300">RescueNet</span>
              <br />
              Saves Lives
            </h1>
            
            <p className="text-xl text-teal-100 mb-8 leading-relaxed">
              AI-powered platform bridging victims, volunteers, and authorities during disasters. 
              Faster response. Better coordination. More lives saved.
            </p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => handleNavClick('dashboard')}
                className="px-8 py-4 bg-teal-500 text-white rounded-xl font-semibold hover:bg-teal-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center space-x-2"
              >
                <span>Get Started</span>
                <Navigation className="w-4 h-4" />
              </button>
              <button className="px-8 py-4 border border-white/30 text-white rounded-xl font-semibold hover:bg-white/10 transition-all duration-300">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="space-y-6">
            {[
              {
                icon: MessageCircle,
                title: 'AI Chatbot',
                description: 'Instant crisis support with real-time data collection and empathetic assistance.'
              },
              {
                icon: BarChart3,
                title: 'Live Dashboard',
                description: 'Real-time tracking of volunteers, supplies, and resource allocation.'
              },
              {
                icon: Bell,
                title: 'Smart Alerts',
                description: 'Automated emergency alerts with secure two-way communication.'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                      <p className="text-teal-100">{feature.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // Dashboard Component
  const Dashboard = () => (
    <div className="min-h-screen bg-slate-50 pt-16">
      <div className="flex h-screen pt-16">
        {/* FIXED SIDEBAR */}
        <div className="w-20 bg-white border-r border-slate-200 fixed left-0 top-16 h-full z-40 shadow-sm">
          <div className="p-4">
            <nav className="space-y-2">
              {dashboardTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full p-3 rounded-xl transition-all duration-300 group relative ${
                      isActive
                        ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white shadow-lg scale-105'
                        : 'text-slate-600 hover:text-teal-600 hover:bg-slate-100 hover:scale-105'
                    }`}
                    title={tab.name}
                  >
                    <Icon className="w-5 h-5" />
                    <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
                      {tab.name}
                    </div>
                  </button>
                );
              })}
            </nav>
            
            {/* Action Buttons */}
            <div className="flex flex-col items-center space-y-2 mt-6 pt-6 border-t border-slate-200">
              <button
                onClick={handleRefresh}
                className={`p-2 text-slate-600 hover:text-teal-600 rounded-lg hover:bg-slate-100 transition-all group relative ${isLoading ? 'animate-spin' : ''}`}
                title="Refresh"
              >
                <RefreshCw className="w-4 h-4" />
                <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                  Refresh
                </div>
              </button>
              <button className="p-2 text-slate-600 hover:text-teal-600 rounded-lg hover:bg-slate-100 transition-colors relative group" title="Notifications">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                  Notifications
                </div>
              </button>
              <button className="p-2 text-slate-600 hover:text-teal-600 rounded-lg hover:bg-slate-100 transition-colors group relative" title="Settings">
                <Settings className="w-4 h-4" />
                <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                  Settings
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT AREA */}
        <div className="flex-1 ml-20 overflow-auto">
          <div className="p-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.title}
                    className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-200 hover:border-slate-300 transform hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-slate-600 font-medium text-sm uppercase tracking-wider">{stat.title}</p>
                        <div className="flex items-baseline space-x-1 mt-3">
                          <span className="text-3xl font-bold text-slate-800">{stat.value}</span>
                          {stat.unit && <span className="text-lg text-slate-500">{stat.unit}</span>}
                        </div>
                        <div className="flex items-center mt-3">
                          <span className={`text-sm font-semibold ${
                            stat.change.startsWith('+') ? 'text-green-600' : 
                            stat.change.startsWith('-') ? 'text-red-600' : 'text-blue-600'
                          }`}>
                            {stat.change}
                          </span>
                        </div>
                      </div>
                      <div className={`w-14 h-14 rounded-2xl ${stat.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`w-7 h-7 ${stat.color}`} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Main Content Based on Active Tab */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Critical Operations */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-2xl font-bold text-slate-800">Critical Operations</h3>
                      <button className="text-teal-600 hover:text-teal-700 font-medium text-sm bg-teal-50 px-4 py-2 rounded-lg hover:bg-teal-100 transition-colors">
                        View All
                      </button>
                    </div>
                    <div className="space-y-6">
                      {criticalAlerts.map((alert) => (
                        <div
                          key={alert.id}
                          className="group bg-gradient-to-r from-white to-slate-50 border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:from-slate-50 hover:to-white"
                        >
                          <div className="flex items-start space-x-4">
                            <div className={`w-4 h-4 rounded-full mt-2 ${
                              alert.severity === 'critical' ? 'bg-red-500 animate-pulse shadow-lg shadow-red-500/50' :
                              alert.severity === 'high' ? 'bg-orange-500 shadow-lg shadow-orange-500/50' : 'bg-yellow-500 shadow-lg shadow-yellow-500/50'
                            }`}></div>
                            <div className="flex-1">
                              <div className="flex items-center flex-wrap gap-3 mb-3">
                                <h4 className="font-bold text-slate-800 text-lg">{alert.location}</h4>
                                <span className="text-sm text-slate-500">• {alert.time}</span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                  alert.status === 'active' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                }`}>
                                  {alert.status}
                                </span>
                              </div>
                              <p className="text-slate-600 mb-6 text-lg leading-relaxed">{alert.description}</p>
                              <div className="flex items-center space-x-6">
                                <div className="flex items-center space-x-2">
                                  <Users className="w-5 h-5 text-slate-400" />
                                  <span className="text-sm font-medium text-slate-600">{alert.responders} responders</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Heart className="w-5 h-5 text-slate-400" />
                                  <span className="text-sm font-medium text-slate-600">{alert.victims} victims</span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3 mt-4">
                            <button className="px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                              Respond
                            </button>
                            <button className="px-6 py-3 border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-colors font-semibold">
                              View Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Column - AI Assistant & Quick Actions */}
                  <div className="space-y-8">
                    {/* AI Assistant */}
                    <div className="bg-gradient-to-br from-teal-600 to-teal-700 rounded-2xl p-6 text-white">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                          <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-xl">AI Assistant</h3>
                      </div>
                      <p className="text-teal-100 mb-6 leading-relaxed">
                        AI is analyzing current situations and optimizing resource allocation for maximum efficiency.
                      </p>
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                        <p className="text-sm text-teal-100 leading-relaxed">
                          💡 <strong className="text-white">Recommendation:</strong> Deploy additional medical teams to Downtown Area based on severity analysis and current resource distribution.
                        </p>
                      </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
                      <h3 className="font-bold text-slate-800 mb-6 text-xl">Emergency Actions</h3>
                      <div className="space-y-3">
                        {[
                          { icon: Bell, title: 'Broadcast Alert', color: 'text-red-600', bg: 'bg-red-50', hoverBg: 'hover:bg-red-100' },
                          { icon: Users, title: 'Deploy Team', color: 'text-teal-600', bg: 'bg-teal-50', hoverBg: 'hover:bg-teal-100' },
                          { icon: Package, title: 'Request Resources', color: 'text-blue-600', bg: 'bg-blue-50', hoverBg: 'hover:bg-blue-100' },
                          { icon: Navigation, title: 'Update Location', color: 'text-purple-600', bg: 'bg-purple-50', hoverBg: 'hover:bg-purple-100' }
                        ].map((action) => {
                          const Icon = action.icon;
                          return (
                            <button
                              key={action.title}
                              className={`w-full flex items-center space-x-4 p-4 text-left ${action.hoverBg} rounded-xl transition-all duration-300 group border border-transparent hover:border-slate-200`}
                            >
                              <div className={`w-12 h-12 ${action.bg} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                                <Icon className={`w-6 h-6 ${action.color}`} />
                              </div>
                              <span className="font-semibold text-slate-700 group-hover:text-slate-900">{action.title}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'volunteers' && (
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
                    <h3 className="text-2xl font-bold text-slate-800">Active Response Teams</h3>
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 w-full sm:w-auto">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search teams..."
                          className="pl-11 pr-4 py-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent w-full sm:w-auto text-sm font-medium"
                        />
                      </div>
                      <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                        <Plus className="w-5 h-5" />
                        <span>Add Team</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {activeVolunteers.map((volunteer) => (
                      <div
                        key={volunteer.id}
                        className="bg-white border border-slate-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:border-slate-300"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <h4 className="font-bold text-slate-800 text-lg">{volunteer.name}</h4>
                          <div className={`px-3 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${
                            volunteer.availability === 'immediate' 
                              ? 'bg-green-100 text-green-700' 
                              : volunteer.availability === 'busy'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {volunteer.availability}
                          </div>
                        </div>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-slate-500 mb-2 font-medium uppercase tracking-wide">Specialty</p>
                            <span className="px-4 py-2 bg-blue-50 text-blue-700 text-sm rounded-xl font-semibold border border-blue-200">
                              {volunteer.specialty}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-slate-400" />
                              <span className="text-sm text-slate-600 font-medium">{volunteer.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <span className="text-sm text-yellow-500">★</span>
                              <span className="text-sm font-bold text-slate-700">{volunteer.rating}</span>
                            </div>
                          </div>
                          <div className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">
                            <span className="font-bold text-slate-800">{volunteer.missions}</span> missions completed
                          </div>
                          <div className="flex space-x-3 pt-4">
                            <button className="flex-1 py-3 px-4 bg-teal-600 text-white text-sm rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                              Contact
                            </button>
                            <button className="py-3 px-4 border border-slate-300 text-slate-700 text-sm rounded-xl hover:bg-slate-50 transition-colors font-semibold">
                              Deploy
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'resources' && (
                <div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 space-y-4 sm:space-y-0">
                    <h3 className="text-2xl font-bold text-slate-800">Resource Status</h3>
                    <button className="flex items-center space-x-2 px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                      <Plus className="w-5 h-5" />
                      <span>Request Resources</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {resourceStatus.map((resource) => (
                      <div
                        key={resource.item}
                        className="bg-white border border-slate-200 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <h4 className="font-bold text-slate-800 text-xl">{resource.item}</h4>
                          <div className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
                            resource.status === 'critical' ? 'bg-red-100 text-red-700' :
                            resource.status === 'low' ? 'bg-yellow-100 text-yellow-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {resource.status}
                          </div>
                        </div>
                        <div className="space-y-6">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-medium uppercase tracking-wide">Available</span>
                            <span className="font-bold text-3xl text-slate-800">{resource.available}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-slate-600 font-medium uppercase tracking-wide">Critical Level</span>
                            <span className="font-bold text-lg text-slate-600">{resource.critical}</span>
                          </div>
                          <div className="w-full bg-slate-200 rounded-full h-3">
                            <div 
                              className={`h-3 rounded-full transition-all duration-500 ${
                                resource.status === 'critical' ? 'bg-red-500' :
                                resource.status === 'low' ? 'bg-yellow-500' :
                                'bg-green-500'
                              }`}
                              style={{
                                width: `${Math.min(100, (resource.available / (resource.critical * 2)) * 100)}%`
                              }}
                            ></div>
                          </div>
                          <div className="flex items-center justify-between pt-4">
                            <div className="flex items-center space-x-2">
                              <TrendingUp className={`w-5 h-5 ${
                                resource.trend === 'up' ? 'text-green-500' :
                                resource.trend === 'down' ? 'text-red-500' :
                                'text-slate-400'
                              }`} />
                              <span className="text-sm text-slate-600 capitalize font-semibold">{resource.trend}</span>
                            </div>
                            <button className="px-6 py-3 bg-teal-600 text-white text-sm rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                              Request
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'alerts' && (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-slate-800">Emergency Alerts</h3>
                    <button className="flex items-center space-x-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-colors font-semibold shadow-lg">
                      <Plus className="w-5 h-5" />
                      <span>Create Alert</span>
                    </button>
                  </div>
                  <div className="space-y-6">
                    {criticalAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="bg-white border-l-4 border-red-500 rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-4 mb-4">
                              <span className={`px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider ${
                                alert.severity === 'critical' ? 'bg-red-100 text-red-700' :
                                alert.severity === 'high' ? 'bg-orange-100 text-orange-700' :
                                'bg-yellow-100 text-yellow-700'
                              }`}>
                                {alert.severity}
                              </span>
                              <span className="text-sm text-slate-500 font-medium">{alert.time}</span>
                            </div>
                            <h4 className="font-bold text-slate-800 mb-3 text-xl">{alert.location}</h4>
                            <p className="text-slate-600 mb-4">{alert.description}</p>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center space-x-1">
                                <Users className="w-4 h-4 text-slate-400" />
                                <span className="text-sm text-slate-600">{alert.responders} responders</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Heart className="w-4 h-4 text-slate-400" />
                                <span className="text-sm text-slate-600">{alert.victims} victims</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors">
                              Respond
                            </button>
                            <button className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors">
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'communication' && (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-bold text-slate-800">Communication Center</h3>
                    <button className="flex items-center space-x-2 px-6 py-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors font-semibold">
                      <MessageCircle className="w-5 h-5" />
                      <span>New Message</span>
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Active Channels */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-8">
                      <h4 className="font-bold text-slate-800 mb-6 text-xl">Active Channels</h4>
                      <div className="space-y-4">
                        {[
                          { name: 'Emergency Command', status: 'active', participants: 12, lastMessage: '2 min ago' },
                          { name: 'Medical Teams', status: 'active', participants: 8, lastMessage: '5 min ago' },
                          { name: 'Search & Rescue', status: 'busy', participants: 15, lastMessage: '1 min ago' },
                          { name: 'Logistics', status: 'quiet', participants: 6, lastMessage: '10 min ago' }
                        ].map((channel, index) => (
                          <div key={channel.name} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer border border-slate-200 hover:border-slate-300">
                            <div className="flex items-center space-x-4">
                              <div className={`w-4 h-4 rounded-full ${
                                channel.status === 'active' ? 'bg-green-500 animate-pulse' :
                                channel.status === 'busy' ? 'bg-yellow-500' : 'bg-gray-400'
                              }`}></div>
                              <div>
                                <p className="font-bold text-slate-800">{channel.name}</p>
                                <p className="text-sm text-slate-500">{channel.participants} participants</p>
                              </div>
                            </div>
                            <span className="text-sm text-slate-500 font-medium">{channel.lastMessage}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Messages */}
                    <div className="bg-white border border-slate-200 rounded-2xl p-8">
                      <h4 className="font-bold text-slate-800 mb-6 text-xl">Recent Messages</h4>
                      <div className="space-y-6">
                        {[
                          { sender: 'Command Center', message: 'All teams report status immediately', time: '1 min ago', priority: 'high' },
                          { sender: 'Medical Team Alpha', message: 'Need additional supplies at Building 247', time: '3 min ago', priority: 'medium' },
                          { sender: 'Search Team 1', message: 'Located 3 survivors in sector B', time: '5 min ago', priority: 'low' }
                        ].map((msg, index) => (
                          <div key={index} className="border-l-4 border-slate-200 pl-6 py-3 bg-slate-50 rounded-r-xl">
                            <div className="flex items-center justify-between mb-2">
                              <span className="font-bold text-slate-800">{msg.sender}</span>
                              <span className="text-sm text-slate-500 font-medium">{msg.time}</span>
                            </div>
                            <p className="text-slate-600 mb-3 leading-relaxed">{msg.message}</p>
                            <span className={`inline-block px-3 py-1 text-xs rounded-full font-bold uppercase tracking-wider ${
                              msg.priority === 'high' ? 'bg-red-100 text-red-700' :
                              msg.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {msg.priority} priority
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Render the appropriate page based on currentPage state
  return (
    <div className="min-h-screen">
      <Navbar />
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'dashboard' && <Dashboard />}
      {currentPage === 'chatbot' && (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 flex items-center justify-center">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 text-teal-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">AI Chatbot</h2>
            <p className="text-slate-600">Coming soon - AI-powered crisis support</p>
          </div>
        </div>
      )}
      {currentPage === 'alerts' && (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="w-16 h-16 text-orange-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Alert System</h2>
            <p className="text-slate-600">Emergency alert management system</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default RescueNetApp;