import { motion } from 'framer-motion';
import { BrainCircuit, Play, History, TrendingUp, Trophy } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

import { cn } from '../lib/utils';

export default function Quizzes() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#1E2235] pb-8">
        <div>
          <div className="text-[10px] font-bold text-[#06D6A0] uppercase tracking-widest mb-1">Knowledge Mastery</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Protocol Examiner</h1>
          <p className="text-sm text-[#94A3B8] font-medium">Test your mastery levels against AI-generated modules.</p>
        </div>
        <div className="flex gap-3">
            <Button variant="ghost" className="text-[#94A3B8] hover:text-white uppercase text-[10px] font-bold tracking-widest">
                <History className="w-4 h-4 mr-2" />
                Audit Logs
            </Button>
            <Button className="bg-[#4F6EF7] text-white font-bold h-14 px-8 rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all">
                <BrainCircuit className="w-5 h-5 mr-2" />
                Execute Quick Quiz
            </Button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 lg:sticky lg:top-32 h-fit">
          <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Trophy size={160} />
            </div>
            
            <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] flex items-center justify-center mx-auto shadow-2xl shadow-brand-primary/20">
                <Trophy className="w-12 h-12 text-white" />
            </div>
            
            <div className="space-y-1">
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">Overall Command</h3>
                <p className="text-6xl font-bold text-white mono-display">82<small className="text-2xl text-[#4F6EF7]">%</small></p>
            </div>
            
            <div className="space-y-4">
              <div className="h-2 bg-[#0D0F1A] rounded-full overflow-hidden border border-[#1E2235]">
                <div className="h-full bg-gradient-to-r from-[#4F6EF7] to-[#7C3AED] w-[82%]"></div>
              </div>
              <p className="text-[10px] text-[#94A3B8] font-bold uppercase tracking-tight italic">Top 5% of JKUAT Engineering Students</p>
            </div>

            <button className="w-full py-4 bg-[#1E2235] text-white text-[10px] font-bold uppercase tracking-widest rounded-2xl hover:bg-[#4F6EF7] transition-all">
               View Semester Report
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 space-y-8">
           <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 md:p-10">
               <h3 className="text-sm font-bold text-white mb-10 flex items-center gap-2 uppercase tracking-[0.1em]">
                   <TrendingUp className="w-5 h-5 text-[#4F6EF7]" />
                   Module Performance Analysis
               </h3>
               <div className="space-y-8">
                   {[
                       { topic: 'Algorithm Complexity', score: 95, color: 'bg-[#4F6EF7]' },
                       { topic: 'Recursion Protocols', score: 42, color: 'bg-[#EF4444]' },
                       { topic: 'System Schemas', score: 68, color: 'bg-[#F59E0B]' },
                       { topic: 'Graph Theory', score: 88, color: 'bg-[#06D6A0]' },
                   ].map((item, i) => (
                       <div key={i} className="space-y-3">
                           <div className="flex justify-between items-end">
                               <div>
                                 <span className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] block mb-1">Module {i+1}</span>
                                 <span className="text-lg font-bold text-white">{item.topic}</span>
                               </div>
                               <span className="text-xl font-bold mono-display text-white">{item.score}%</span>
                           </div>
                           <div className="h-1.5 bg-[#0D0F1A] rounded-full overflow-hidden border border-[#1E2235]">
                             <div className={cn("h-full", item.color)} style={{ width: `${item.score}%` }}></div>
                           </div>
                       </div>
                   ))}
               </div>
           </div>

           <div className="space-y-6">
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Pending Examinations</h2>
              <div className="grid gap-4">
                  {[
                    { title: 'Concurrency Control Review', unit: 'CSC 401', questions: 15, time: '10m' },
                    { title: 'Phillips Curve Analytics', unit: 'ECON 312', questions: 20, time: '15m' }
                  ].map((quiz, i) => (
                      <div key={i} className="group bg-[#151828] border border-[#1E2235] p-6 rounded-3xl hover:border-[#4F6EF7]/50 transition-all cursor-pointer flex items-center justify-between">
                          <div className="flex items-center gap-5">
                              <div className="w-14 h-14 rounded-2xl bg-[#0D0F1A] border border-[#1E2235] flex items-center justify-center text-[#4F6EF7] group-hover:scale-110 transition-transform">
                                  <BrainCircuit className="w-7 h-7" />
                              </div>
                              <div>
                                  <div className="text-[9px] font-bold text-[#4F6EF7] uppercase tracking-widest mb-1">{quiz.unit}</div>
                                  <h4 className="text-xl font-bold text-white group-hover:text-[#4F6EF7] transition-colors">{quiz.title}</h4>
                                  <div className="flex gap-4 mt-1 text-[10px] font-mono text-[#94A3B8]">
                                     <span>{quiz.questions} QUESTIONS</span>
                                     <span>{quiz.time} ESTIMATED</span>
                                  </div>
                              </div>
                          </div>
                          <Button className="h-12 w-12 rounded-full border-2 border-[#1E2235] bg-transparent group-hover:bg-[#4F6EF7] group-hover:border-[#4F6EF7] transition-all p-0">
                              <Play size={20} className="text-white ml-1" />
                          </Button>
                      </div>
                  ))}
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
