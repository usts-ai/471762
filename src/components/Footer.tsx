import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'GitHub', icon: '🔗' },
    { name: 'LinkedIn', icon: '💼' },
    { name: 'Twitter', icon: '🐦' }
  ];

  const footerLinks = {
    'Ressources': ['Documentation', 'API', 'Support'],
    'Légal': ['Mentions légales', 'Confidentialité', 'CGU']
  };

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-slate-900/90 backdrop-blur-lg border-t border-purple-500/20 mt-16"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">ML</span>
              </div>
              <div>
                <h3 className="text-white font-bold">Raspberry Pi ML</h3>
                <p className="text-purple-300 text-xs">Machine Learning</p>
              </div>
            </motion.div>
            <p className="text-purple-200 text-sm">
              Système de reconnaissance des cris de bébés utilisant TensorFlow sur Raspberry Pi.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4">{category}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#a78bfa' }}
                      className="text-purple-200 hover:text-purple-300 text-sm transition-colors block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-white font-semibold mb-4">Réseaux sociaux</h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-purple-600/30 hover:bg-purple-600/50 rounded-lg flex items-center justify-center text-xl transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-purple-500/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-purple-200 text-sm mb-4 md:mb-0">
              © 2024 Raspberry Pi ML. Tous droits réservés.
            </p>
            <div className="flex gap-6 text-purple-200 text-sm">
              <motion.a
                href="#"
                whileHover={{ color: '#a78bfa' }}
                className="transition-colors"
              >
                Politique de confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#a78bfa' }}
                className="transition-colors"
              >
                Conditions d'utilisation
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
