import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, 
  Bell, 
  Plus, 
  Filter, 
  Search, 
  MapPin, 
  Clock, 
  User,
  Phone,
  MessageCircle,
  Eye,
  CheckCircle,
  XCircle,
  Settings,
  RefreshCw,
  Volume2,
  VolumeX,
  Wifi,
  Signal,
  Battery,
  Shield,
  Heart,
  Truck,
  Users,
  Package
} from 'lucide-react';

const Alerts = () => {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'emergency',
      priority: 'high',
      title: 'Building Collapse',
      description: 'Multi-story building collapse reported in downtown area. Multiple casualties suspected.',
      location: 'Downtown District',
      coordinates: { lat: 40.7128, lng: -74.0060 },
      reporter: 'John Smith',
      phone: '+1-555-0123',
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      status: 'active',
      assignedTeam: 'Rescue Team Alpha',
      casualties: 12,
      severity: 'critical'
    },
    {
      id: 2,
      type: 'medical',
      priority: 'medium',
      title: 'Medical Emergency',
      description: 'Multiple people requiring immediate medical attention at Central Park.',
      location: 'Central Park',
      coordinates: { lat: 40.7829, lng: -73.9654 },
      reporter: 'Sarah Johnson',
      phone: '+1-555-0456',
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      status: 'in-progress',
      assignedTeam: 'Medical Team Beta',
      casualties: 5,
      severity: 'moderate'
    },
    {
      id: 3,
      type: 'supply',
      priority: 'low',
      title: 'Food Shortage',
      description: 'Emergency food and water supplies needed in West District.',
      location: 'West District',
      coordinates: { lat: 40.7505, lng: -74.0066 },
      reporter: 'Mike Chen',
      phone: '+1-555-0789',
      timestamp: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      status: 'resolved',
      assignedTeam: 'Supply Team Gamma',
      casualties: 0,
      severity: 'low'
    },
    {
      id: 4,
      type: 'rescue',
      priority: 'high',
      title: 'Water Rescue',
      description: 'Boat capsized in harbor area. Multiple people in water.',
      location: 'Harbor Area',
      coordinates: { lat: 40.7021, lng: -74.0173 },
      reporter: 'Emma Davis',
      phone: '+1-555-0321',
      timestamp: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
      status: 'active',
      assignedTeam: 'Water Rescue Delta',
      casualties: 8,
      severity: 'critical'
    }
  ]);

  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const alertTypes = [
    { id: 'all', name: 'All Alerts', icon: Bell, color: 'text-slate-600' },
    { id: 'emergency', name: 'Emergency', icon: AlertTriangle, color: 'text-crimson-600' },
    { id: 'medical', name: 'Medical', icon: Heart, color: 'text-teal-600' },
    { id: 'supply', name: 'Supply', icon: Package, color: 'text-teal-600' },
    { id: 'rescue', name: 'Rescue', icon: Truck, color: 'text-teal-600' }
  ];

  const statusOptions = [
    { id: 'all', name: 'All Status', color: 'text-slate-600' },
    { id: 'active', name: 'Active', color: 'text-crimson-600' },
    { id: 'in-progress', name: 'In Progress', color: 'text-teal-700' },
    { id: 'resolved', name: 'Resolved', color: 'text-slate-700' }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-crimson-700 bg-crimson-100';
      case 'medium': return 'text-teal-700 bg-teal-100';
      case 'low': return 'text-slate-700 bg-slate-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-crimson-700 bg-crimson-100';
      case 'in-progress': return 'text-teal-700 bg-teal-100';
      case 'resolved': return 'text-slate-700 bg-slate-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'emergency': return AlertTriangle;
      case 'medical': return Heart;
      case 'supply': return Package;
      case 'rescue': return Truck;
      default: return Bell;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesType = filterType === 'all' || alert.type === filterType;
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus;
    const matchesSearch = alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         alert.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesStatus && matchesSearch;
  });

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 1000);
  };

  const handleStatusChange = (alertId, newStatus) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, status: newStatus } : alert
    ));
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 pt-20">
      {/* Header (moves with page; only navbar is fixed) */}
      <div className="bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">Emergency Alerts</h1>
              <p className="text-slate-600 mt-1">Real-time emergency notifications and response tracking</p>
            </div>
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleRefresh}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg hover:from-teal-700 hover:to-teal-800 shadow-teal transition-colors"
              >
                <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMuted(!isMuted)}
                className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-crimson-600 to-crimson-700 text-white rounded-lg hover:from-crimson-700 hover:to-crimson-800 shadow-crimson transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>New Alert</span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="rounded-2xl p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-transparent"
                />
              </div>
            </div>

            {/* Type Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-slate-700">Type:</span>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-transparent"
              >
                {alertTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-slate-700">Status:</span>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-transparent"
              >
                {statusOptions.map(status => (
                  <option key={status.id} value={status.id}>{status.name}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Alerts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredAlerts.map((alert) => {
            const TypeIcon = getTypeIcon(alert.type);
            return (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-slate-200 p-6 cursor-pointer hover:bg-teal-50/40 transition-colors"
                onClick={() => setSelectedAlert(alert)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      alert.type === 'emergency' ? 'bg-crimson-100' : 'bg-teal-100'
                    }`}>
                      <TypeIcon className={`w-5 h-5 ${
                        alert.type === 'emergency' ? 'text-crimson-600' : 'text-teal-600'
                      }`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{alert.title}</h3>
                      <p className="text-sm text-slate-600">{alert.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(alert.priority)}`}>
                      {alert.priority}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
                      {alert.status}
                    </span>
                  </div>
                </div>

                <p className="text-slate-700 mb-4">{alert.description}</p>

                <div className="flex items-center justify-between text-sm text-slate-600 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-4 h-4" />
                      <span>{alert.reporter}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTimeAgo(alert.timestamp)}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{alert.casualties} affected</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium text-slate-700">Team:</span>
                    <span className="text-sm text-slate-600">{alert.assignedTeam}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-slate-400 hover:text-teal-700 rounded-lg hover:bg-teal-50"
                    >
                      <Phone className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-slate-400 hover:text-teal-700 rounded-lg hover:bg-teal-50"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 text-slate-400 hover:text-teal-700 rounded-lg hover:bg-teal-50"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredAlerts.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Bell className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900 mb-2">No alerts found</h3>
            <p className="text-slate-600">Try adjusting your filters or search terms.</p>
          </motion.div>
        )}
      </div>

      {/* Alert Detail Modal */}
      <AnimatePresence>
        {selectedAlert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedAlert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl shadow-xl border border-slate-200 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                      selectedAlert.type === 'emergency' ? 'bg-crimson-100' : 'bg-teal-100'
                    }`}>
                      {(() => {
                        const Icon = getTypeIcon(selectedAlert.type);
                        return <Icon className={`w-6 h-6 ${
                          selectedAlert.type === 'emergency' ? 'text-crimson-600' : 'text-teal-600'
                        }`} />;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">{selectedAlert.title}</h2>
                      <p className="text-slate-600">{selectedAlert.location}</p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedAlert(null)}
                    className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100"
                  >
                    <XCircle className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
                    <p className="text-slate-700">{selectedAlert.description}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Details</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Reporter:</span>
                          <span className="font-medium">{selectedAlert.reporter}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Phone:</span>
                          <span className="font-medium">{selectedAlert.phone}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Casualties:</span>
                          <span className="font-medium">{selectedAlert.casualties}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Assigned Team:</span>
                          <span className="font-medium">{selectedAlert.assignedTeam}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900 mb-2">Status</h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-slate-600">Priority:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(selectedAlert.priority)}`}>
                            {selectedAlert.priority}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-slate-600">Status:</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedAlert.status)}`}>
                            {selectedAlert.status}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-slate-600">Reported:</span>
                          <span className="text-sm font-medium">{formatTimeAgo(selectedAlert.timestamp)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-center space-x-4 pt-4 border-t">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg hover:from-teal-700 hover:to-teal-800 transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Reporter</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-crimson-600 to-crimson-700 text-white rounded-lg hover:from-crimson-700 hover:to-crimson-800 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Mark Resolved</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Alerts; 