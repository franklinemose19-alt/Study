import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Book, PenTool, Zap, Plus } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { cn } from '../lib/utils';

export default function Planner() {
  const tasks = [
    { type: 'review', topic: 'BST Operations', unit: 'CSC301', duration: '45m', priority: 'high' },
    { type: 'practice', topic: 'Graph Traversal', unit: 'CSC301', duration: '60m', priority: 'medium' },
    { type: 'quiz', topic: 'Complexity Quiz', unit: 'CSC302', duration: '30m', priority: 'low' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#1E2235] pb-8">
        <div>
          <div className="text-[10px] font-bold text-[#F59E0B] uppercase tracking-widest mb-1">Time Intelligence</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Semester Roadmap</h1>
          <p className="text-sm text-[#94A3B8] font-medium">Your personalized AI-driven study schedule.</p>
        </div>
        <Button className="bg-white text-[#0D0F1A] font-bold h-14 px-8 rounded-2xl shadow-xl hover:scale-105 transition-all">
          <Plus className="w-5 h-5 mr-2" />
          Sync Timetable
        </Button>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 md:p-10">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-6">
                  <h2 className="text-2xl font-bold text-white tracking-tight">June 2026</h2>
                  <div className="flex border border-[#1E2235] rounded-xl overflow-hidden">
                    <Button variant="ghost" size="icon" className="h-10 w-10 text-[#94A3B8] hover:text-white rounded-none">
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <div className="w-[1px] bg-[#1E2235]"></div>
                    <Button variant="ghost" size="icon" className="h-10 w-10 text-[#94A3B8] hover:text-white rounded-none">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <Badge className="bg-[#4F6EF7]/20 text-[#4F6EF7] border border-[#4F6EF7]/20 px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase">Active Cycle</Badge>
              </div>

              <div className="grid grid-cols-7 gap-4 mb-6">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                  <div key={day} className="text-center text-[10px] font-bold text-[#94A3B8] uppercase tracking-[0.2em]">{day}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-4">
                {Array.from({ length: 30 }).map((_, i) => {
                    const day = i + 1;
                    const isToday = day === 3;
                    return (
                        <div 
                            key={i} 
                            className={cn(
                                "aspect-square rounded-2xl flex flex-col items-center justify-center p-2 border transition-all cursor-pointer",
                                isToday 
                                    ? "bg-[#4F6EF7] border-[#4F6EF7] text-white shadow-lg shadow-brand-primary/20" 
                                    : "bg-[#0D0F1A]/50 border-[#1E2235] text-[#94A3B8] hover:border-[#4F6EF7]/50 hover:text-white"
                            )}
                        >
                            <span className="text-lg font-bold">{day}</span>
                            {day % 5 === 0 && <div className={cn("w-1 h-1 rounded-full mt-1", isToday ? "bg-white" : "bg-[#4F6EF7]")} />}
                        </div>
                    );
                })}
              </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-8">
          <div className="space-y-6">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Today's Protocol</h2>
            <div className="space-y-4">
              {tasks.map((task, i) => (
                <div key={i} className="group bg-[#151828] border border-[#1E2235] p-5 rounded-3xl hover:border-[#4F6EF7]/50 transition-all cursor-pointer flex items-center gap-5">
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center border border-white/5",
                    task.type === 'review' ? 'bg-[#4F6EF7]/20 text-[#4F6EF7]' :
                    task.type === 'practice' ? 'bg-[#7C3AED]/20 text-[#7C3AED]' : 'bg-[#F59E0B]/20 text-[#F59E0B]'
                  )}>
                      {task.type === 'review' && <Book size={24} />}
                      {task.type === 'practice' && <PenTool size={24} />}
                      {task.type === 'quiz' && <Zap size={24} />}
                  </div>
                  <div className="flex-1">
                      <h4 className="font-bold text-white group-hover:text-[#4F6EF7] transition-colors">{task.topic}</h4>
                      <div className="flex items-center gap-3 mt-1">
                         <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-tight">{task.unit}</span>
                         <div className="w-1 h-1 rounded-full bg-[#1E2235]"></div>
                         <span className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-tight">{task.duration}</span>
                      </div>
                  </div>
                  <div className={cn(
                      "w-2 h-2 rounded-full",
                      task.priority === 'high' ? 'bg-[#EF4444]' :
                      task.priority === 'medium' ? 'bg-[#F59E0B]' : 'bg-[#06D6A0]'
                  )}></div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-[#151828] border border-dashed border-[#1E2235] rounded-3xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Zap size={60} />
              </div>
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B] mb-4 flex items-center gap-2">
                  <Zap size={14} className="fill-[#F59E0B]" />
                  AI Optimization Tip
              </h3>
              <p className="text-sm text-white font-medium leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                  "Since you performed lower on Recursion yesterday, try spending 15 mins reviewing visual memory maps before today's BST session."
              </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
