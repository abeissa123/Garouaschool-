import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { GraduationCap, ArrowLeft, Mail, Lock } from 'lucide-react';

export default function Login() {
  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Column: Form */}
      <div className="w-full lg:w-1/2 flex flex-col relative z-10">
        <div className="p-6 sm:p-8 flex items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors text-sm font-medium">
            <ArrowLeft size={16} /> Retour à l'accueil
          </Link>
        </div>
        
        <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md mx-auto"
          >
            <div className="flex items-center gap-2 mb-8">
              <img src="/logo.png" alt="Garouaschool" className="h-16 object-contain" />
            </div>

            <h1 className="text-3xl font-bold text-black mb-2">Bienvenue</h1>
            <p className="text-gray-500 mb-8">Connectez-vous à votre espace personnel.</p>

            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Adresse Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="jean@garouaschool.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-gray-700">Mot de passe</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock size={18} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-sky-500 focus:ring-sky-500 w-4 h-4" />
                  <span className="text-sm text-gray-600 select-none">Se souvenir de moi</span>
                </label>
                <a href="#" className="text-sm font-medium text-sky-500 hover:text-sky-600">
                  Mot de passe oublié ?
                </a>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="w-full bg-black hover:bg-slate-900 text-white font-medium py-3.5 rounded-xl shadow-md transition-all mt-4"
              >
                Se connecter
              </motion.button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-8">
              En vous connectant, vous acceptez nos <a href="#" className="text-black underline underline-offset-2">Conditions d'utilisation</a>.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Right Column: Decorative Graphic */}
      <div className="hidden lg:flex lg:w-1/2 bg-black relative items-center justify-center overflow-hidden">
        {/* Background gradient effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-slate-900 to-black"></div>
        <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-sky-500/20 rounded-full blur-[120px]"></div>
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-sky-400/10 rounded-full blur-[100px]"></div>
        
        {/* Graphic Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 max-w-lg p-12"
        >
          <div className="bg-white/10 backdrop-blur-xl border border-white/10 p-10 rounded-3xl text-center">
            <div className="bg-sky-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-sky-500/20">
              <GraduationCap className="text-white" size={40} />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Gérez l'excellence académique</h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Une interface moderne et intuitive conçue pour unifier l'administration, les professeurs et les étudiants sur une seule plateforme.
            </p>
          </div>
          
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold">18</div>
            <div>
              <div className="text-sm text-white font-medium">Programmes gérés</div>
              <div className="text-xs text-sky-400">+2 ajouts récents</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
