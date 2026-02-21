import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Clock, Zap, ListOrdered, Star } from 'lucide-react';
import { CPU_ALGORITHMS, COLORS } from '../constants';
import { Task } from '../types';

export default function CpuSchedulingSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', name: 'P1', burstTime: 5, remainingTime: 5, priority: 3, color: COLORS[0] },
    { id: '2', name: 'P2', burstTime: 3, remainingTime: 3, priority: 1, color: COLORS[1] },
    { id: '3', name: 'P3', burstTime: 8, remainingTime: 8, priority: 2, color: COLORS[2] },
  ]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [history, setHistory] = useState<{ time: number; taskId: string }[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setTasks(prevTasks => {
          const activeTask = prevTasks.find(t => t.remainingTime > 0);
          if (activeTask) {
            setCurrentTime(prevTime => {
              const nextTime = prevTime + 1;
              setHistory(prevHistory => [...prevHistory, { time: prevTime, taskId: activeTask.id }]);
              return nextTime;
            });
            return prevTasks.map(t => t.id === activeTask.id ? { ...t, remainingTime: t.remainingTime - 1 } : t);
          }
          setIsPlaying(false);
          return prevTasks;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const resetDemo = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setHistory([]);
    setTasks([
      { id: '1', name: 'P1', burstTime: 5, remainingTime: 5, priority: 3, color: COLORS[0] },
      { id: '2', name: 'P2', burstTime: 3, remainingTime: 3, priority: 1, color: COLORS[1] },
      { id: '3', name: 'P3', burstTime: 8, remainingTime: 8, priority: 2, color: COLORS[2] },
    ]);
  };

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-zinc-900"
        >
          CPU Scheduling
        </motion.h2>
        <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
          Imagine you're a chef in a busy kitchen. You have 10 orders but only one stove! 
          How do you decide which dish to cook first? That's exactly what a CPU Scheduler does.
        </p>
      </section>

      {/* Interactive Timeline Demo */}
      <div className="bg-zinc-900 rounded-3xl p-8 shadow-2xl overflow-hidden text-white">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div>
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Clock className="text-emerald-400" />
              The Gantt Chart Live
            </h3>
            <p className="text-zinc-400 text-sm mt-1">Watch how the CPU handles tasks in order (FCFS)</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                isPlaying ? 'bg-zinc-700 text-white' : 'bg-emerald-500 text-zinc-900 hover:bg-emerald-400'
              }`}
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? 'Pause' : 'Start'}
            </button>
            <button 
              onClick={resetDemo}
              className="p-2 bg-zinc-800 rounded-xl hover:bg-zinc-700 transition-all"
            >
              <RotateCcw size={20} />
            </button>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="space-y-8">
          <div className="relative h-12 bg-zinc-800 rounded-xl overflow-hidden flex">
            {history.map((h, i) => (
              <motion.div
                key={i}
                initial={{ width: 0 }}
                animate={{ width: '20px' }}
                className="h-full border-r border-zinc-900/20"
                style={{ backgroundColor: tasks.find(t => t.id === h.taskId)?.color }}
              />
            ))}
            {history.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-500 text-xs uppercase tracking-widest font-bold">
                Waiting for tasks...
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {tasks.map(task => (
              <div key={task.id} className="bg-zinc-800/50 p-4 rounded-2xl border border-zinc-700/50">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-bold text-lg" style={{ color: task.color }}>{task.name}</span>
                  <span className="text-xs font-mono text-zinc-500">Burst: {task.burstTime}s</span>
                </div>
                <div className="h-2 bg-zinc-700 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full"
                    style={{ backgroundColor: task.color }}
                    animate={{ width: `${(task.remainingTime / task.burstTime) * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] uppercase font-bold text-zinc-500">
                  <span>Remaining</span>
                  <span>{task.remainingTime}s</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Algorithms Accordion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CPU_ALGORITHMS.map((algo) => (
          <motion.div 
            key={algo.id}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm hover:shadow-xl transition-all"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600">
                {algo.id === 'fcfs' && <ListOrdered size={24} />}
                {algo.id === 'sjf' && <Zap size={24} />}
                {algo.id === 'priority' && <Star size={24} />}
                {algo.id === 'round-robin' && <RotateCcw size={24} />}
              </div>
              <h3 className="font-bold text-xl text-zinc-800">{algo.title}</h3>
            </div>
            <p className="text-zinc-600 text-sm mb-6 leading-relaxed">{algo.description}</p>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-50/50 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-emerald-600 uppercase">Pros</span>
                <p className="text-xs text-emerald-900 mt-1">{algo.pros}</p>
              </div>
              <div className="bg-rose-50/50 p-3 rounded-xl">
                <span className="text-[10px] font-bold text-rose-600 uppercase">Cons</span>
                <p className="text-xs text-rose-900 mt-1">{algo.cons}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
