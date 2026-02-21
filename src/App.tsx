import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Monitor, Cpu, Gamepad2, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import AntiAliasingSection from './components/AntiAliasingSection';
import CpuSchedulingSection from './components/CpuSchedulingSection';
import GamesSection from './components/GamesSection';
import AskProfessor from './components/AskProfessor';
import { Topic } from './types';

export default function App() {
  const [activeTopic, setActiveTopic] = useState<Topic>('home');

  return (
    <div className="min-h-screen bg-zinc-50 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar activeTopic={activeTopic} setActiveTopic={setActiveTopic} />
      
      <main className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTopic === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-20"
            >
              {/* Hero Section */}
              <section className="text-center py-12 space-y-8">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-2 rounded-full text-sm font-bold border border-indigo-100"
                >
                  <Sparkles size={16} />
                  <span>Welcome to the Future of Learning</span>
                </motion.div>
                <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 tracking-tight leading-tight">
                  Master the <span className="text-indigo-600">Invisible</span> <br />
                  Tech Around You
                </h1>
                <p className="text-zinc-600 text-xl max-w-2xl mx-auto leading-relaxed">
                  Ever wondered how games look so smooth or how your computer handles 100 apps at once? 
                  Let's dive into the world of <strong>Anti-Aliasing</strong> and <strong>CPU Scheduling</strong>.
                </p>
              </section>

              {/* Main Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <TopicCard 
                  title="Anti-Aliasing"
                  description="Smoothing out the digital world, one pixel at a time."
                  icon={<Monitor size={32} />}
                  color="indigo"
                  onClick={() => setActiveTopic('anti-aliasing')}
                />
                <TopicCard 
                  title="CPU Scheduling"
                  description="The art of juggling tasks to keep your computer fast and fair."
                  icon={<Cpu size={32} />}
                  color="emerald"
                  onClick={() => setActiveTopic('cpu-scheduling')}
                />
              </div>

              {/* Quick Game CTA */}
              <section className="bg-zinc-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
                <div className="relative z-10 max-w-xl space-y-6">
                  <h2 className="text-4xl font-bold">Ready for a Challenge?</h2>
                  <p className="text-zinc-400 text-lg">
                    Put your skills to the test in our interactive lab. Solve scheduling puzzles and fix graphics!
                  </p>
                  <button 
                    onClick={() => setActiveTopic('games')}
                    className="bg-white text-zinc-900 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-zinc-200 transition-all"
                  >
                    Enter the Lab <ArrowRight size={20} />
                  </button>
                </div>
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-indigo-500/20 to-transparent hidden lg:block" />
                <Gamepad2 className="absolute -right-12 -bottom-12 text-white/5 rotate-12" size={400} />
              </section>
            </motion.div>
          )}

          {activeTopic === 'anti-aliasing' && (
            <motion.div
              key="aa"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <AntiAliasingSection />
            </motion.div>
          )}

          {activeTopic === 'cpu-scheduling' && (
            <motion.div
              key="cpu"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <CpuSchedulingSection />
            </motion.div>
          )}

          {activeTopic === 'games' && (
            <motion.div
              key="games"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <GamesSection />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Ask Professor Section */}
        {activeTopic !== 'home' && (
          <motion.section 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-32"
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-zinc-900">Still Confused?</h2>
              <p className="text-zinc-500 mt-2">Ask Professor Byte anything about this topic!</p>
            </div>
            <AskProfessor />
          </motion.section>
        )}
      </main>

      <footer className="border-t border-zinc-200 py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 bg-indigo-600 rounded flex items-center justify-center text-white text-[10px] font-bold">F</div>
            <span className="font-bold text-zinc-900">Fun and Learn</span>
          </div>
          <p className="text-zinc-500 text-sm">© 2026 Fun and Learn. Built for the next generation of engineers.</p>
        </div>
      </footer>
    </div>
  );
}

interface TopicCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: 'indigo' | 'emerald';
  onClick: () => void;
}

function TopicCard({ title, description, icon, color, onClick }: TopicCardProps) {
  const colorClasses = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100 hover:border-indigo-300',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100 hover:border-emerald-300',
  };

  return (
    <motion.div
      whileHover={{ y: -8 }}
      onClick={onClick}
      className={`p-8 rounded-[2.5rem] border-2 cursor-pointer transition-all group ${colorClasses[color as keyof typeof colorClasses]}`}
    >
      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-2xl font-bold text-zinc-900 mb-2">{title}</h3>
      <p className="text-zinc-600 leading-relaxed mb-6">{description}</p>
      <div className="flex items-center gap-2 font-bold text-sm">
        Explore Topic <ArrowRight size={16} />
      </div>
    </motion.div>
  );
}
