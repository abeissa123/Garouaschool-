import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Users, Calendar, Shield, Activity, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const features = [
  {
    icon: <Users className="text-sky-500" size={24} />,
    title: "Gestion des Étudiants",
    description: "Suivez les inscriptions, les présences et les dossiers de chaque étudiant en temps réel."
  },
  {
    icon: <BookOpen className="text-sky-500" size={24} />,
    title: "Suivi Académique",
    description: "Gérez les notes, les relevés et les programmes d'enseignement de manière centralisée et sécurisée."
  },
  {
    icon: <Calendar className="text-sky-500" size={24} />,
    title: "Emplois du Temps",
    description: "Planification intelligente des cours, des examens magistraux et des séminaires avec notifications."
  },
  {
    icon: <Activity className="text-sky-500" size={24} />,
    title: "Portail Connecté",
    description: "Un espace dédié aux étudiants et au personnel pour suivre la progression académique."
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
            <div className="text-center max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-4xl md:text-6xl font-extrabold text-black tracking-tight mb-6">
                  Gérez votre établissement avec <span className="text-sky-500">Garouaschool</span>
                </h1>
                <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                  La plateforme tout-en-un révolutionnaire pour simplifier l'administration, 
                  le suivi académique et la communication des universités et instituts de formation.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Link to="/login">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-black hover:bg-slate-900 text-white px-8 py-4 rounded-full text-base font-semibold shadow-lg transition-all flex items-center gap-2"
                    >
                      Commencer maintenant <ArrowRight size={20} />
                    </motion.button>
                  </Link>
                  <a href="#features">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-sky-50 hover:bg-sky-100 text-sky-600 px-8 py-4 rounded-full text-base font-semibold transition-all"
                    >
                      Découvrir les fonctionnalités
                    </motion.button>
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
          
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 opacity-10 pointer-events-none">
            <div className="w-[600px] h-[600px] bg-sky-500 rounded-full blur-3xl"></div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-black mb-4">L'excellence académique repensée</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Tout ce dont vous avez besoin pour gérer votre institut efficacement, regroupé au sein d'une seule interface fluide et intuitive.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                >
                  <div className="w-14 h-14 bg-sky-50 rounded-2xl flex items-center justify-center mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-black mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-sky-500 py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-black/5"></div>
          <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
            <Shield className="w-16 h-16 text-white mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à digitaliser votre institut ?
            </h2>
            <p className="text-sky-100 mb-10 text-lg max-w-2xl mx-auto">
              Rejoignez les universités et écoles de formation qui font déjà confiance à Garouaschool pour leur gestion quotidienne.
            </p>
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-sky-600 px-8 py-4 rounded-full text-lg font-bold shadow-xl hover:shadow-2xl transition-all"
              >
                Accéder à la plateforme
              </motion.button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
