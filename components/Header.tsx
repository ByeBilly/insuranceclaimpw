
import React from 'react';
import { Shield, BookOpen, Download, Newspaper, Info, Menu, X, Activity, ShoppingBag, Library } from 'lucide-react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  setView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navItems = [
    { id: View.Home, label: 'Home', icon: Shield },
    { id: View.Library, label: 'Library', icon: Library },
    { id: View.Marketplace, label: 'Vault', icon: ShoppingBag },
    { id: View.Blog, label: 'Insights', icon: Newspaper },
  ];

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-24">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView(View.Home)}>
            <div className="bg-slate-900 p-2.5 rounded-xl group-hover:bg-blue-600 transition-colors shadow-sm">
              <Shield className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900 hidden sm:block uppercase">
              INSURANCECLAIM<span className="text-blue-600">PAPERWORK.COM</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setView(item.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold transition-all ${
                  currentView === item.id
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
            
            <div className="h-8 w-px bg-slate-100 mx-4" />
            
            <button 
              onClick={() => setView(View.PaperworkQuiz)}
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full text-sm font-black hover:bg-slate-900 transition-all shadow-lg shadow-blue-100"
            >
              <Activity size={16} />
              Readiness Quiz
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-3 text-slate-600 hover:text-blue-600 rounded-xl bg-slate-50"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden border-t bg-white px-6 py-6 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setView(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-4 p-5 rounded-2xl text-left font-bold ${
                currentView === item.id ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'text-slate-600 bg-slate-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Header;
