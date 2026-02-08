
import React from 'react';
import { GraduationCap } from 'lucide-react';
import { JOURNEY } from '../constants';

const LearningJourney: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <GraduationCap className="text-blue-500" /> O'rganish yo'li
        </h2>
        <p className="text-slate-400">Frontend yo'nalishidagi rivojlanish jarayonim</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        {JOURNEY.map((item, index) => (
          <div 
            key={index} 
            className="flex flex-col md:flex-row gap-6 p-8 rounded-2xl border border-slate-800 bg-slate-900/50 hover:bg-slate-800/80 transition-all duration-300"
          >
            <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-500/10 text-blue-500 shrink-0 shadow-lg">
              {item.icon}
            </div>
            
            <div>
              <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
              <p className="text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 text-center p-8 rounded-3xl bg-blue-600/5 border border-blue-500/10">
        <p className="text-slate-300 italic">
          "Men doimiy ravishda yangi texnologiyalarni o‘rganaman, amaliy loyihalar orqali bilimlarimni mustahkamlayman va Frontend yo‘nalishida professional bo‘lishni maqsad qilganman."
        </p>
      </div>
    </div>
  );
};

export default LearningJourney;
