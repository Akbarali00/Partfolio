
import React from 'react';
import { User, Target, Zap, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-800 bg-slate-900">
            <img 
              src="https://images.unsplash.com/photo-1544256718-3bcf237f3974?auto=format&fit=crop&q=80&w=800" 
              alt="Profil rasmi" 
              className="w-full h-full object-cover transition-all duration-500"
            />
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
            <User className="text-blue-500" /> Men haqimda
          </h2>
          
          <p className="text-lg text-slate-400 mb-8 leading-relaxed">
            Men Frontend dasturlashni mustaqil va kurslar orqali o‘rganib kelmoqdaman. 
            Asosiy e’tiborim HTML, CSS va JavaScript’ga qaratilgan. 
            Hozirda React, TypeScript, Node.js va Next.js texnologiyalarini o‘rganib, bilimlarimni amaliy loyihalar orqali oshirib borayotgan junior dasturchiman.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="bg-blue-500/10 p-3 rounded-lg text-blue-500 shrink-0">
                <Target size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Doimiy o'rganish</h3>
                <p className="text-sm text-slate-400">Yangi texnologiyalarni tez o'zlashtirishga va ularni amaliyotda qo'llashga harakat qilaman.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="bg-indigo-500/10 p-3 rounded-lg text-indigo-500 shrink-0">
                <Zap size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Amaliy yondashuv</h3>
                <p className="text-sm text-slate-400">Har bir nazariy bilimlarni albatta amaliy loyiha orqali tekshirib ko'raman.</p>
              </div>
            </div>

            <div className="flex gap-4 p-4 rounded-xl bg-slate-800/30 border border-slate-800 hover:border-slate-700 transition-colors">
              <div className="bg-emerald-500/10 p-3 rounded-lg text-emerald-500 shrink-0">
                <Shield size={24} />
              </div>
              <div>
                <h3 className="text-white font-semibold mb-1">Sifatli interfeys</h3>
                <p className="text-sm text-slate-400">Foydalanuvchi uchun qulay va vizual jihatdan chiroyli web-sahifalar yaratish asosiy maqsadim.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
