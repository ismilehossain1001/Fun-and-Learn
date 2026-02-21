import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Trophy, Play, RotateCcw, AlertCircle, CheckCircle2 } from 'lucide-react';
import { COLORS } from '../constants';

interface GameTask {
  id: string;
  name: string;
  burstTime: number;
  color: string;
}

export default function GamesSection() {
  const [activeGame, setActiveGame] = useState<'cpu' | 'aa' | null>(null);

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-zinc-900">Interactive Lab</h2>
        <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
          Ready to put your knowledge to the test? Choose a challenge and see if you can master the machine!
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CPU Game Card */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-emerald-500 to-teal-600 p-8 rounded-3xl text-white shadow-xl cursor-pointer overflow-hidden relative group"
          onClick={() => setActiveGame('cpu')}
        >
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-2">The Scheduler Challenge</h3>
            <p className="text-emerald-50 opacity-90 mb-6">Can you finish all tasks in the shortest time possible?</p>
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full font-bold text-sm">
              <Play size={16} /> Play Now
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform">
            <Trophy size={160} />
          </div>
        </motion.div>

        {/* AA Game Card */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-3xl text-white shadow-xl cursor-pointer overflow-hidden relative group"
          onClick={() => setActiveGame('aa')}
        >
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-2">Smooth Operator</h3>
            <p className="text-indigo-50 opacity-90 mb-6">Fix the jagged edges and make the graphics beautiful!</p>
            <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full font-bold text-sm">
              <Play size={16} /> Play Now
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 opacity-20 group-hover:scale-110 transition-transform">
            <Trophy size={160} />
          </div>
        </motion.div>
      </div>

      {activeGame === 'cpu' && <CpuGame onClose={() => setActiveGame(null)} />}
      {activeGame === 'aa' && <AaGame onClose={() => setActiveGame(null)} />}
    </div>
  );
}

const CPU_GAME_INITIAL_TASKS: GameTask[] = [
  { id: '1', name: 'Email', burstTime: 3, color: COLORS[0] },
  { id: '2', name: 'Game', burstTime: 8, color: COLORS[1] },
  { id: '3', name: 'Browser', burstTime: 5, color: COLORS[2] },
];

function CpuGame({ onClose }: { onClose: () => void }) {
  const [queue, setQueue] = useState<GameTask[]>(CPU_GAME_INITIAL_TASKS);
  const [scheduled, setScheduled] = useState<GameTask[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const scheduleTask = (task: GameTask) => {
    setQueue(prev => prev.filter(t => t.id !== task.id));
    setScheduled(prev => [...prev, task]);
  };

  useEffect(() => {
    if (queue.length === 0 && scheduled.length > 0) {
      setIsFinished(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [queue, scheduled]);

  const reset = () => {
    setQueue(CPU_GAME_INITIAL_TASKS);
    setScheduled([]);
    setIsFinished(false);
  };

  const totalWaitTime = scheduled.reduce((acc, task, idx) => {
    const wait = scheduled.slice(0, idx).reduce((sum, t) => sum + t.burstTime, 0);
    return acc + wait;
  }, 0);
  const avgWaitTime = (totalWaitTime / scheduled.length).toFixed(1);

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-8"
      >
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold">CPU Scheduler Challenge</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">✕</button>
        </div>

        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200">
          <p className="text-sm text-zinc-600 mb-4">
            <strong>Goal:</strong> Drag tasks to the CPU. Try to minimize the <strong>Average Waiting Time</strong>!
            (Hint: Shortest Job First is usually best!)
          </p>
          
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Available Tasks</span>
              <div className="flex gap-4 mt-2">
                {queue.map(task => (
                  <button
                    key={task.id}
                    onClick={() => scheduleTask(task)}
                    className="p-4 rounded-xl text-white font-bold shadow-md hover:scale-105 transition-transform"
                    style={{ backgroundColor: task.color }}
                  >
                    {task.name} ({task.burstTime}s)
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">CPU Timeline</span>
              <div className="flex h-16 bg-zinc-200 rounded-xl mt-2 overflow-hidden">
                {scheduled.map((task, i) => (
                  <motion.div
                    key={i}
                    initial={{ width: 0 }}
                    animate={{ width: `${(task.burstTime / 16) * 100}%` }}
                    className="h-full border-r border-white/20 flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: task.color }}
                  >
                    {task.name}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {isFinished && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-emerald-50 border border-emerald-200 p-6 rounded-2xl text-center"
          >
            <CheckCircle2 className="mx-auto text-emerald-500 mb-2" size={32} />
            <h4 className="text-xl font-bold text-emerald-900">Great Job!</h4>
            <p className="text-emerald-700">Average Waiting Time: <strong>{avgWaitTime}s</strong></p>
            <button 
              onClick={reset}
              className="mt-4 inline-flex items-center gap-2 bg-emerald-500 text-white px-6 py-2 rounded-full font-bold hover:bg-emerald-600 transition-all"
            >
              <RotateCcw size={18} /> Try Again
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

function AaGame({ onClose }: { onClose: () => void }) {
  const [isSmoothed, setIsSmoothed] = useState(false);

  const handleSmooth = () => {
    setIsSmoothed(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-900/90 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl space-y-8"
      >
        <div className="flex justify-between items-center">
          <h3 className="text-2xl font-bold">Smooth Operator</h3>
          <button onClick={onClose} className="text-zinc-400 hover:text-zinc-600">✕</button>
        </div>

        <div className="bg-zinc-50 p-6 rounded-2xl border border-zinc-200 text-center">
          <p className="text-sm text-zinc-600 mb-8">
            This diagonal line looks like a staircase! Apply <strong>Area Sampling</strong> to smooth it out.
          </p>
          
          <div className="flex justify-center mb-8">
            <div className="grid grid-cols-5 grid-rows-5 w-40 h-40 border-2 border-zinc-300">
              {[...Array(25)].map((_, i) => {
                const row = Math.floor(i / 5);
                const col = i % 5;
                const isLine = row === col;
                const isEdge = Math.abs(row - col) === 1;
                
                return (
                  <div 
                    key={i}
                    className={`border border-zinc-200 transition-all duration-700 ${
                      isLine ? 'bg-zinc-900' : (isSmoothed && isEdge) ? 'bg-zinc-300' : 'bg-white'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {!isSmoothed ? (
            <button 
              onClick={handleSmooth}
              className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 shadow-lg transition-all"
            >
              Apply Anti-Aliasing
            </button>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-emerald-600 font-bold">
                <CheckCircle2 size={20} /> Much better!
              </div>
              <p className="text-xs text-zinc-500">Notice how adding gray pixels at the edges tricks your eyes into seeing a smooth line.</p>
              <button 
                onClick={() => setIsSmoothed(false)}
                className="text-indigo-600 font-bold text-sm hover:underline"
              >
                Reset
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
