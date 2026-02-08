
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-white">IT<span className="text-blue-500">PRO</span></span>
          </div>
          
          <div className="text-slate-500 text-sm">
            © 2026 My IT Portfolio. Barcha huquqlar himoyalangan.
          </div>
          
          <div className="flex gap-8">
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Maxfiylik siyosati</a>
            <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm">Shartlar</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
