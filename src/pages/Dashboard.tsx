import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CryDetectionCard from '../components/CryDetectionCard';
import StatsCard from '../components/StatsCard';
import ChartCard from '../components/ChartCard';
import NotificationBanner from '../components/NotificationBanner';

interface CryData {
  id: string;
  type: 'faim' | 'colere' | 'inconfort' | 'fatigue';
  confidence: number;
  timestamp: Date;
  recommendation: string;
}

const Dashboard: React.FC = () => {
  const [currentCry, setCurrentCry] = useState<CryData | null>(null);
  const [stats, setStats] = useState({
    totalDetections: 1247,
    accuracy: 94.2,
    todayDetections: 23,
    avgResponseTime: 1.2
  });
  const [chartData, setChartData] = useState({
    faim: 35,
    colere: 28,
    inconfort: 22,
    fatigue: 15
  });
  const [notifications, setNotifications] = useState<CryData[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const types: ('faim' | 'colere' | 'inconfort' | 'fatigue')[] = ['faim', 'colere', 'inconfort', 'fatigue'];
      const randomType = types[Math.floor(Math.random() * types.length)];
      const confidence = 75 + Math.random() * 20;
      
      const recommendations: Record<string, string> = {
        faim: 'Vérifier si le bébé a besoin d\'être nourri',
        colere: 'Essayer de calmer avec des bercements doux',
        inconfort: 'Vérifier la couche et la température',
        fatigue: 'Créer un environnement calme pour le sommeil'
      };

      const newCry: CryData = {
        id: Date.now().toString(),
        type: randomType,
        confidence: Math.round(confidence),
        timestamp: new Date(),
        recommendation: recommendations[randomType]
      };

      setCurrentCry(newCry);
      setNotifications(prev => [newCry, ...prev.slice(0, 2)]);
      
      setChartData(prev => ({
        ...prev,
        [randomType]: prev[randomType as keyof typeof prev] + 1
      }));

      setStats(prev => ({
        ...prev,
        todayDetections: prev.todayDetections + 1,
        totalDetections: prev.totalDetections + 1
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 py-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Dashboard de Reconnaissance des Cris
          </h1>
          <p className="text-purple-200 text-lg">
            Système de machine learning en temps réel sur Raspberry Pi
          </p>
        </motion.div>

        <AnimatePresence>
          {notifications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="mb-6 space-y-3"
            >
              {notifications.map((notification) => (
                <NotificationBanner key={notification.id} data={notification} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Détections Total"
            value={stats.totalDetections}
            icon="📊"
            color="from-blue-500 to-cyan-500"
            delay={0.1}
          />
          <StatsCard
            title="Précision"
            value={`${stats.accuracy}%`}
            icon="🎯"
            color="from-purple-500 to-pink-500"
            delay={0.2}
          />
          <StatsCard
            title="Aujourd'hui"
            value={stats.todayDetections}
            icon="📅"
            color="from-green-500 to-emerald-500"
            delay={0.3}
          />
          <StatsCard
            title="Temps Réponse"
            value={`${stats.avgResponseTime}s`}
            icon="⚡"
            color="from-orange-500 to-red-500"
            delay={0.4}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="lg:col-span-2"
          >
            <ChartCard data={chartData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <CryDetectionCard cryData={currentCry} />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Recommandations en Temps Réel</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentCry && (
              <motion.div
                key={currentCry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 p-4 rounded-xl border border-purple-400/30"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold">Dernière détection</span>
                  <span className="text-purple-300 text-sm">
                    {currentCry.timestamp.toLocaleTimeString('fr-FR')}
                  </span>
                </div>
                <p className="text-purple-100">{currentCry.recommendation}</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="px-3 py-1 bg-purple-500/30 rounded-full text-white text-sm">
                    {currentCry.type}
                  </span>
                  <span className="text-purple-200 text-sm">
                    Confiance: {currentCry.confidence}%
                  </span>
                </div>
              </motion.div>
            )}
            <div className="bg-gradient-to-r from-blue-600/20 to-cyan-600/20 p-4 rounded-xl border border-blue-400/30">
              <h3 className="text-white font-semibold mb-2">État du système</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Microphone</span>
                  <span className="text-green-400">● Actif</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Modèle ML</span>
                  <span className="text-green-400">● Opérationnel</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Raspberry Pi</span>
                  <span className="text-green-400">● Connecté</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
