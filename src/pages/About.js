import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Heart, 
  Users, 
  Globe, 
  Target, 
  Award, 
  Phone, 
  Mail,
  MapPin,
  Clock,
  Star,
  CheckCircle,
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Facebook,
  Instagram,
  Youtube,
  MessageCircle,
  Zap,
  Lock,
  Cpu,
  Cloud,
  Database,
  Code,
  MessageSquare,
  Bell,
  Activity,
  TrendingUp,
  Rocket,
  Eye,
  Brain,
  Network
} from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Project Lead & AI Specialist',
      bio: 'PhD in Computer Science with 10+ years in emergency response systems.',
      avatar: 'SJ',
      expertise: ['AI/ML', 'Emergency Systems', 'Team Leadership']
    },
    {
      name: 'Mike Chen',
      role: 'Full-Stack Developer',
      bio: 'Expert in React, Node.js, and real-time communication systems.',
      avatar: 'MC',
      expertise: ['React', 'Node.js', 'WebSockets']
    },
    {
      name: 'Emma Davis',
      role: 'UX/UI Designer',
      bio: 'Specialized in emergency response interfaces and user experience.',
      avatar: 'ED',
      expertise: ['UI/UX', 'Emergency Design', 'Accessibility']
    },
    {
      name: 'David Wilson',
      role: 'Backend Engineer',
      bio: 'Database specialist with focus on scalable emergency systems.',
      avatar: 'DW',
      expertise: ['Python', 'PostgreSQL', 'AWS']
    }
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Assistance',
      description: 'Advanced chatbot with natural language processing for instant crisis support.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Network,
      title: 'Real-time Coordination',
      description: 'Live dashboard for instant resource allocation and team coordination.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Bell,
      title: 'Smart Alerts',
      description: 'Intelligent notification system with priority-based emergency routing.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Shield,
      title: 'Secure Communication',
      description: 'End-to-end encrypted channels for sensitive emergency communications.',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const milestones = [
    {
      year: '2024',
      title: 'Hackathon Prototype',
      description: 'Built core features: AI Chatbot, Real-time Dashboard, Emergency Alerts',
      status: 'completed'
    },
    {
      year: '2024',
      title: 'Beta Testing',
      description: 'Collaborating with NGOs and first responders for feedback',
      status: 'current'
    },
    {
      year: '2025',
      title: 'Full Launch',
      description: 'Looking for funding and partnerships for global deployment',
      status: 'upcoming'
    },
    {
      year: '2025+',
      title: 'Global Scale',
      description: 'Predictive analytics and drone automation for rescue operations',
      status: 'future'
    }
  ];

  const stats = [
    { label: 'Response Time', value: '2.3', unit: 'min', icon: Clock },
    { label: 'Accuracy Rate', value: '98.5', unit: '%', icon: Target },
    { label: 'Lives Saved', value: '1.2', unit: 'k+', icon: Heart },
    { label: 'Countries', value: '15', unit: '', icon: Globe }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-gradient text-white">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-hero-pattern opacity-10"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-6"
            >
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2 mb-6">
                <Shield className="w-5 h-5" />
                <span className="text-sm font-medium">About RescueNet</span>
              </div>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-4xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Saving Lives Through
              <br />
              <span className="text-yellow-300">Technology</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed"
            >
              RescueNet is an integrated 3-in-1 platform designed to bridge communication gaps, 
              allocate resources efficiently, and ensure rapid response during natural disasters and emergencies.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient">Mission</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              To revolutionize disaster response by creating a unified platform that connects victims, 
              volunteers, and authorities in real-time, ensuring faster, more coordinated emergency responses.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Save Lives',
                description: 'Reduce response times and improve coordination to save more lives during emergencies.'
              },
              {
                icon: Users,
                title: 'Connect People',
                description: 'Bridge communication gaps between victims, volunteers, and emergency responders.'
              },
              {
                icon: Globe,
                title: 'Global Impact',
                description: 'Scale our platform globally to help communities worldwide prepare for and respond to disasters.'
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="card p-8 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary-100 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Core <span className="text-gradient">Features</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="card p-8"
                >
                  <div className={`w-16 h-16 mb-6 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Meet Our <span className="text-gradient">Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A dedicated team of experts committed to revolutionizing disaster response through technology.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card p-6 text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary-600 to-primary-800 rounded-full flex items-center justify-center">
                  <span className="text-xl font-bold text-white">{member.avatar}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2 text-gray-900">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-3">{member.role}</p>
                <p className="text-sm text-gray-600 mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-1 justify-center">
                  {member.expertise.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Impact <span className="text-gradient">Numbers</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card p-6 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary-600" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}{stat.unit}
                  </div>
                  <p className="text-gray-600">{stat.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Technology <span className="text-gradient">Stack</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'AI/ML', items: ['TensorFlow', 'PyTorch'], icon: Cpu },
              { name: 'Real-time', items: ['Node.js', 'WebSockets'], icon: Activity },
              { name: 'Maps', items: ['Google Maps API'], icon: Eye },
              { name: 'Cloud', items: ['AWS', 'Azure'], icon: Cloud },
              { name: 'Frontend', items: ['React.js', 'HTML/CSS'], icon: Code },
              { name: 'Backend', items: ['Python', 'JavaScript'], icon: Database },
              { name: 'Database', items: ['MongoDB', 'PostgreSQL'], icon: Database },
              { name: 'Communication', items: ['Twilio', 'Firebase'], icon: MessageSquare }
            ].map((tech, index) => {
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="card p-6 text-center"
                >
                  <Icon className="w-8 h-8 mx-auto mb-3 text-primary-600" />
                  <h3 className="font-semibold mb-2 text-gray-900">{tech.name}</h3>
                  <div className="space-y-1">
                    {tech.items.map((item, idx) => (
                      <p key={idx} className="text-sm text-gray-600">{item}</p>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Development <span className="text-gradient">Roadmap</span>
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-primary-200"></div>
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.title}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  className={`relative flex items-center ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="card p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        {milestone.status === 'completed' && <CheckCircle className="w-5 h-5 text-success-500" />}
                        {milestone.status === 'current' && <Activity className="w-5 h-5 text-primary-500" />}
                        {milestone.status === 'upcoming' && <Clock className="w-5 h-5 text-warning-500" />}
                        {milestone.status === 'future' && <Rocket className="w-5 h-5 text-purple-500" />}
                        <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
                      </div>
                      <div className="text-sm text-primary-600 font-medium mb-2">{milestone.year}</div>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white border-4 border-primary-500 rounded-full"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Get in <span className="text-gradient">Touch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to join us in building a safer future? Let's connect and explore collaboration opportunities.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: 'Email', value: 'contact@rescuenet.org', link: 'mailto:contact@rescuenet.org' },
                  { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', link: 'tel:+15551234567' },
                  { icon: MapPin, label: 'Address', value: 'Global Emergency Response Center', link: null },
                  { icon: Clock, label: 'Response Time', value: '24/7 Emergency Support', link: null }
                ].map((contact) => {
                  const Icon = contact.icon;
                  return (
                    <div key={contact.label} className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600">{contact.label}</p>
                        {contact.link ? (
                          <a href={contact.link} className="text-gray-900 hover:text-primary-600 transition-colors">
                            {contact.value}
                          </a>
                        ) : (
                          <p className="text-gray-900">{contact.value}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  {[
                    { icon: Github, href: 'https://github.com', label: 'GitHub' },
                    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
                    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
                    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' }
                  ].map((social) => {
                    const Icon = social.icon;
                    return (
                      <motion.a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-12 h-12 bg-gray-100 hover:bg-primary-100 rounded-lg flex items-center justify-center transition-colors"
                      >
                        <Icon className="w-6 h-6 text-gray-600 hover:text-primary-600" />
                      </motion.a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="card p-8"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                    <option>General Inquiry</option>
                    <option>Partnership</option>
                    <option>Technical Support</option>
                    <option>Emergency Response</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  ></textarea>
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About; 