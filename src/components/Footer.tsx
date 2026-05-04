import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <img src="/logo.png" alt="Garouaschool" className="h-10 object-contain bg-white rounded-lg p-1" />
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Garouaschool. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors text-sm">Mentions légales</a>
            <a href="#" className="text-gray-400 hover:text-sky-500 transition-colors text-sm">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
