import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, ChevronUp, ZoomIn, Layers, Grid3X3 } from 'lucide-react';
import { AA_TECHNIQUES } from '../constants';

export default function AntiAliasingSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  return (
    <div className="space-y-12">
      <section className="text-center space-y-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-zinc-900"
        >
          What is Anti-Aliasing?
        </motion.h2>
        <p className="text-zinc-600 max-w-2xl mx-auto text-lg">
          Ever noticed "jagged" edges in your favorite video games? Those are called <strong>jaggies</strong>! 
          Anti-aliasing is the magic that smooths them out.
        </p>
      </section>

      {/* Interactive Zoom Demo */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-zinc-100 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <ZoomIn className="text-indigo-600" />
              The "Jaggies" Experiment
            </h3>
            <p className="text-zinc-600">
              Computers draw everything using squares called <strong>pixels</strong>. 
              When we try to draw a diagonal line with square blocks, it looks like a staircase!
            </p>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-zinc-500">Zoom Level:</span>
              <input 
                type="range" 
                min="1" 
                max="8" 
                step="0.1"
                value={zoomLevel}
                onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <span className="text-sm font-bold text-indigo-600">{zoomLevel.toFixed(1)}x</span>
            </div>
          </div>

          <div className="relative aspect-square bg-zinc-50 rounded-2xl border-2 border-dashed border-zinc-200 flex items-center justify-center overflow-hidden">
            <div 
              className="grid grid-cols-10 grid-rows-10 w-full h-full p-4 transition-transform duration-200"
              style={{ transform: `scale(${zoomLevel})` }}
            >
              {[...Array(100)].map((_, i) => {
                const row = Math.floor(i / 10);
                const col = i % 10;
                // Create a diagonal line pattern
                const isLine = Math.abs(row - col) <= 0.5;
                const isAA = Math.abs(row - col) <= 1.5 && !isLine;
                
                return (
                  <div 
                    key={i}
                    className={`border-[0.5px] border-zinc-200/30 transition-colors duration-500 ${
                      isLine ? 'bg-zinc-900' : isAA ? 'bg-zinc-400' : 'bg-white'
                    }`}
                  />
                );
              })}
            </div>
            <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-zinc-100">
              Pixel Grid View
            </div>
          </div>
        </div>
      </div>

      {/* Techniques Accordion */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold text-center mb-8">How do we fix it?</h3>
        {AA_TECHNIQUES.map((tech) => (
          <div 
            key={tech.id}
            className="bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all hover:shadow-md"
          >
            <button
              onClick={() => setExpandedId(expandedId === tech.id ? null : tech.id)}
              className="w-full px-6 py-4 flex items-center justify-between text-left"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  {tech.id === 'high-res' && <Grid3X3 size={20} />}
                  {tech.id === 'area-sampling' && <Layers size={20} />}
                  {tech.id === 'supersampling' && <ZoomIn size={20} />}
                </div>
                <span className="font-bold text-lg text-zinc-800">{tech.title}</span>
              </div>
              {expandedId === tech.id ? <ChevronUp /> : <ChevronDown />}
            </button>
            <AnimatePresence>
              {expandedId === tech.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6"
                >
                  <div className="pt-2 space-y-4 border-t border-zinc-100">
                    <p className="text-zinc-600 leading-relaxed">{tech.description}</p>
                    <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                      <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">Example</span>
                      <p className="text-indigo-900 font-medium mt-1">{tech.example}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
