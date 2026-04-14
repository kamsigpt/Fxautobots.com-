import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Trophy, Calendar, Award } from 'lucide-react';

const Community = () => {
  const [activeTab, setActiveTab] = useState('forums');

  const tabs = [
    { id: 'forums', label: 'Forums', icon: MessageSquare },
    { id: 'traders', label: 'Top Traders', icon: Trophy },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'leaderboard', label: 'Leaderboard', icon: Award },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Community</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Connect with fellow traders, share strategies, and learn from best in our active trading community
          </p>
        </motion.div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-primary text-black'
                  : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white'
              }`}
            >
              <tab.icon size={18} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Empty State */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-center py-20"
        >
          <div className="max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-dark-700 rounded-full flex items-center justify-center mx-auto mb-6">
              {activeTab === 'forums' && <MessageSquare size={40} className="text-gray-400" />}
              {activeTab === 'traders' && <Trophy size={40} className="text-gray-400" />}
              {activeTab === 'events' && <Calendar size={40} className="text-gray-400" />}
              {activeTab === 'leaderboard' && <Award size={40} className="text-gray-400" />}
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">
              {activeTab === 'forums' && 'Forums Coming Soon'}
              {activeTab === 'traders' && 'Leaderboard Coming Soon'}
              {activeTab === 'events' && 'Events Coming Soon'}
              {activeTab === 'leaderboard' && 'Leaderboard Coming Soon'}
            </h2>
            <p className="text-gray-400 mb-8">
              We're working hard to bring you the best community experience. Stay tuned for updates!
            </p>
            <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
              <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
              <span>Feature in development</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Community;