
import React from 'react';
import { Cpu, Star, Rocket } from 'lucide-react';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  const mainSkills = SKILLS.filter(s => s.status === 'Asosiy');
  const learningSkills = SKILLS.filter(s => s.status === 'O\'rganilmoqda');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
          <Cpu className="text-blue-500" /> Texnologiyalar
        </h2>
        <p className="text-slate-400">Mening bilimlarim va o'rganayotgan vositalarim</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Main Skills */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Star className="text-yellow-500" size={20} /> Asosiy bilimlar
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {mainSkills.map((skill, index) => (
              <div 
                key={index}
                className="group p-5 bg-slate-900 border border-slate-800 rounded-2xl hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-slate-800 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {skill.icon}
                  </div>
                  <h4 className="text-white font-semibold">{skill.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Skills */}
        <div>
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Rocket className="text-indigo-500" size={20} /> Hozirda o'rganilmoqda
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {learningSkills.map((skill, index) => (
              <div 
                key={index}
                className="group p-5 bg-slate-900 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-slate-800 text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-300">
                    {skill.icon}
                  </div>
                  <h4 className="text-white font-semibold">{skill.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
