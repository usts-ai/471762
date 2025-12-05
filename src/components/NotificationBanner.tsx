import React from 'react';
import { motion } from 'framer-motion';

interface CryData {
  id: string;
  type: 'faim' | 'colere' | 'inconfort' | 'fatigue';
  confidence: number;
  timestamp: Date;
  recommendation: string;
}

interface NotificationBannerProps {
  data: CryData;
}

const NotificationBanner: React.FC<NotificationBannerProps> = ({ data }) => {
  const typeConfig = {
    faim: { label: 'Faim', color: 'from-orange-500 to-red-500', icon: '🍼' },
    colere: { label: 'Colère', color: 'from-red-500 to-pink-500', icon: '😠' },
    inconfort: { label: 'Inconfort', color: 'from-yellow-500 to-orange-500', icon: '😣' },
    fatigue: { label: 'Fatigue', color: 'from-blue-500 to-indigo-500', icon: '😴' }
  };

  const config = typeConfig[data.type];

  return (
    <motion.div
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className={`bg-gradient-to-r ${config.color} rounded-xl p-4 shadow-lg border border-white/20`}
    >
      <div className="flex items-center gap-4">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-3xl"
        >
          {config.icon}
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-white font-bold text-lg">Nouvelle détection: {config.label}</h4>
            <span className="text-white/80 text-sm">
              {data.timestamp.toLocaleTimeString('fr-FR')}
            </span>
          </div>
          <p className="text-white/90 text-sm mb-2">{data.recommendation}</p>
          <div className="flex items-center gap-2">
            <span className="text-white/80 text-xs">Confiance:</span>
            <span className="text-white font-semibold text-sm">{data.confidence}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationBanner;
