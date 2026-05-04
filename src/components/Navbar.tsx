import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="Garouaschool" className="h-12 object-contain" />
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            <Link to="/" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Accueil</Link>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Fonctionnalités</a>
            <a href="#about" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">À propos</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">Contact</a>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-black hover:bg-slate-800 text-white px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm"
              >
                Se connecter
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
