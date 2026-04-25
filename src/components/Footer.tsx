import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white tracking-tighter">Coopstar</span>
            <span className="text-xl font-light text-slate-300 tracking-tighter">Express</span>
          </div>

          <p className="text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Coopstar Express. Todos os direitos reservados.
          </p>

          <button 
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white transition-colors"
            aria-label="Voltar ao topo"
          >
            <ArrowUp size={20} />
          </button>
          
        </div>
      </div>
    </footer>
  );
}
