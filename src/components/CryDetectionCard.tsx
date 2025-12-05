import React from 'react';
import { motion } from 'framer-motion';

interface CryData {
  id: string;
  type: 'faim' | 'colere' | 'inconfort' | 'fatigue';
  confidence: number;
  timestamp: Date;
  recommendation: string;
}

interface CryDetectionCardProps {
  cryData: CryData | null;
}

const CryDetectionCard: React.FC<CryDetectionCardProps> = ({ cryData }) => {
  const typeConfig = {
    faim: { label: 'Faim', color: 'from-orange-500 to-red-500', icon: '🍼', bg: 'bg-orange-500/20' },
    colere: { label: 'Colère', color: 'from-red-500 to-pink-500', icon: '😠', bg: 'bg-red-500/20' },
    inconfort: { label: 'Inconfort', color: 'from-yellow-500 to-orange-500', icon: '😣', bg: 'bg-yellow-500/20' },
    fatigue: { label: 'Fatigue', color: 'from-blue-500 to-indigo-500', icon: '😴', bg: 'bg-blue-500/20' }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 h-full"
    >
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="text-2xl">🎤</span>
        Détection en Temps Réel
      </h3>

      {cryData ? (
        <motion.div
          key={cryData.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className={`${typeConfig[cryData.type].bg} rounded-xl p-4 border border-white/10`}
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className={`w-12 h-12 bg-gradient-to-br ${typeConfig[cryData.type].color} rounded-full flex items-center justify-center text-2xl`}
              >
                {typeConfig[cryData.type].icon}
              </motion.div>
              <div>
                <h4 className="text-white font-semibold text-lg">
                  {typeConfig[cryData.type].label}
                </h4>
                <p className="text-purple-200 text-sm">
                  {cryData.timestamp.toLocaleTimeString('fr-FR')}
                </p>
              </div>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-purple-200 text-sm">Confiance</span>
              <span className="text-white font-semibold">{cryData.confidence}%</span>
            </div>
            <div className="w-full bg-slate-700/50 rounded-full h-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${cryData.confidence}%` }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`h-full bg-gradient-to-r ${typeConfig[cryData.type].color} rounded-full`}
              />
            </div>
          </div>

          <div className="bg-white/5 rounded-lg p-3 border border-white/10">
            <p className="text-purple-100 text-sm">{cryData.recommendation}</p>
          </div>
        </motion.div>
      ) : (
        <div className="text-center py-8">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full mx-auto mb-4"
          />
          <p className="text-purple-200">En attente de détection...</p>
        </div>
      )}
    </motion.div>
  );
};

export default CryDetectionCard;
