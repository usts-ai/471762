import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  faim: number;
  colere: number;
  inconfort: number;
  fatigue: number;
}

interface ChartCardProps {
  data: ChartData;
}

const ChartCard: React.FC<ChartCardProps> = ({ data }) => {
  const total = data.faim + data.colere + data.inconfort + data.fatigue;
  
  const chartItems = [
    { key: 'faim', label: 'Faim', color: 'from-orange-500 to-red-500', bg: 'bg-orange-500/20', icon: '🍼' },
    { key: 'colere', label: 'Colère', color: 'from-red-500 to-pink-500', bg: 'bg-red-500/20', icon: '😠' },
    { key: 'inconfort', label: 'Inconfort', color: 'from-yellow-500 to-orange-500', bg: 'bg-yellow-500/20', icon: '😣' },
    { key: 'fatigue', label: 'Fatigue', color: 'from-blue-500 to-indigo-500', bg: 'bg-blue-500/20', icon: '😴' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
    >
      <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
        <span className="text-2xl">📊</span>
        Répartition des Détections
      </h3>

      <div className="space-y-4">
        {chartItems.map((item, index) => {
          const value = data[item.key as keyof ChartData];
          const percentage = total > 0 ? (value / total) * 100 : 0;

          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white font-semibold">{item.label}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-purple-200 text-sm">{value}</span>
                  <span className="text-purple-300 text-sm font-semibold w-16 text-right">
                    {percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              <div className="w-full bg-slate-700/50 rounded-full h-4 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full relative`}
                >
                  <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute inset-0 bg-white/20"
                  />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 pt-6 border-t border-white/10"
      >
        <div className="flex items-center justify-between">
          <span className="text-purple-200">Total des détections</span>
          <span className="text-white font-bold text-xl">{total}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ChartCard;
