import React from 'react';
import { Monitor, Cpu, Gamepad2, Home } from 'lucide-react';
import { Topic } from '../types';

interface NavbarProps {
  activeTopic: Topic;
  setActiveTopic: (topic: Topic) => void;
}

export default function Navbar({ activeTopic, setActiveTopic }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'anti-aliasing', label: 'Anti-Aliasing', icon: Monitor },
    { id: 'cpu-scheduling', label: 'CPU Scheduling', icon: Cpu },
    { id: 'games', label: 'Games', icon: Gamepad2 },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-zinc-200 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setActiveTopic('home')}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              F
            </div>
            <span className="font-bold text-xl tracking-tight text-zinc-900 hidden sm:block">Fun and Learn</span>
          </div>
          
          <div className="flex gap-1 sm:gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTopic(item.id as Topic)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTopic === item.id
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                <item.icon size={18} />
                <span className="hidden md:block">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
