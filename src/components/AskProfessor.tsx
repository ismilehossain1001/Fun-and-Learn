import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';
import { Send, User, GraduationCap, Loader2 } from 'lucide-react';
import { Question } from '../types';

export default function AskProfessor() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [questions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userQuestion: Question = {
      id: Date.now().toString(),
      text: input,
      timestamp: Date.now(),
    };

    setQuestions(prev => [...prev, userQuestion]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: input,
        config: {
          systemInstruction: "You are a friendly, encouraging computer science professor explaining topics to a 14-year-old student. Use simple analogies, avoid heavy jargon, and keep your answers concise but educational. If the question is not about computer science, graphics, or operating systems, gently guide the student back to these topics.",
        },
      });

      const answer = response.text || "I'm sorry, I couldn't find an answer to that. Let's try another question!";
      
      setQuestions(prev => prev.map(q => 
        q.id === userQuestion.id ? { ...q, answer } : q
      ));
    } catch (error) {
      console.error("Gemini Error:", error);
      setQuestions(prev => prev.map(q => 
        q.id === userQuestion.id ? { ...q, answer: "Oops! My brain had a little glitch. Can you ask that again?" } : q
      ));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-zinc-100 overflow-hidden flex flex-col h-[600px]">
      <div className="bg-indigo-600 p-6 text-white flex items-center gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
          <GraduationCap size={28} />
        </div>
        <div>
          <h3 className="font-bold text-xl">Ask Professor Byte</h3>
          <p className="text-indigo-100 text-sm">Got a question about pixels or processes? I'm here to help!</p>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 bg-zinc-50/50"
      >
        {questions.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-50">
            <GraduationCap size={64} className="text-zinc-300" />
            <p className="text-zinc-500 font-medium">No questions yet. Go ahead, ask me anything!</p>
          </div>
        )}
        
        {questions.map((q) => (
          <div key={q.id} className="space-y-4">
            {/* User Question */}
            <div className="flex justify-end">
              <div className="bg-indigo-600 text-white px-4 py-3 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">
                <p className="text-sm font-medium">{q.text}</p>
              </div>
            </div>

            {/* AI Answer */}
            {q.answer && (
              <div className="flex justify-start">
                <div className="bg-white border border-zinc-200 px-5 py-4 rounded-2xl rounded-tl-none max-w-[90%] shadow-sm">
                  <div className="markdown-body text-zinc-800 text-sm leading-relaxed">
                    <ReactMarkdown>{q.answer}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-zinc-200 px-5 py-4 rounded-2xl rounded-tl-none flex items-center gap-3">
              <Loader2 className="animate-spin text-indigo-600" size={18} />
              <span className="text-sm text-zinc-500 font-medium">Professor is thinking...</span>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-white border-t border-zinc-100 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          className="flex-1 px-4 py-3 bg-zinc-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Send size={20} />
        </button>
      </form>
    </div>
  );
}
