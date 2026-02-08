
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    setTimeout(() => setIsSent(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">Bog'lanish uchun</h2>
          <p className="text-lg text-slate-400 mb-10 leading-relaxed">
            Sizda biror taklif bor yoki loyiha bo'yicha maslahat kerakmi? 
            Menga xabar qoldiring, albatta javob beraman.
          </p>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-slate-800 text-blue-500">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Email</p>
                <p className="text-white font-semibold">akbarmominjonov810@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-slate-800 text-blue-500">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Telefon</p>
                <p className="text-white font-semibold">+998 97 043 43 71</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-4 rounded-xl bg-slate-800 text-blue-500">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase tracking-wider">Manzil</p>
                <p className="text-white font-semibold">Toshkent, O'zbekiston</p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Ismingiz</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Alisher"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Emailingiz</label>
                  <input 
                    type="email" 
                    required
                    placeholder="mail@example.uz"
                    className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Mavzu</label>
                <input 
                  type="text" 
                  placeholder="Loyiha haqida..."
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Xabaringiz</label>
                <textarea 
                  rows={4} 
                  required
                  placeholder="Xabaringizni bu yerga yozing..."
                  className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSent}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${
                  isSent 
                    ? 'bg-emerald-600 text-white cursor-default' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white transform hover:scale-[1.02] active:scale-[0.98]'
                }`}
              >
                {isSent ? (
                  <>Xabar yuborildi! <CheckCircle2 size={20} /></>
                ) : (
                  <>Xabar yuborish <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
