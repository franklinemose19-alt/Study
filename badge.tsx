import { motion } from 'framer-motion';
import { 
  Mic, 
  BrainCircuit, 
  TrendingUp,
  Clock,
  AlertTriangle,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export default function Dashboard() {
  const { user } = useStore();

  const stats = [
    { label: 'Signals Captured', value: '42', icon: Mic, color: 'text-white' },
    { icon: BrainCircuit, label: 'Cognitive Tests', value: '12', color: 'text-white' },
    { icon: TrendingUp, label: 'Accuracy Index', value: '84%', color: 'text-[#06D6A0]' },
    { icon: Clock, label: 'Consistency', value: '5 DAYS', color: 'text-[#F59E0B]' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => (
          <div key={i} className="bg-[#151828] border border-[#1E2235] p-8 rounded-[32px] relative overflow-hidden group hover:border-[#4F6EF7]/30 transition-all shadow-xl shadow-black/20">
            <div className="text-[#94A3B8] text-[9px] font-black uppercase tracking-[0.2em] mb-4 opacity-60 group-hover:opacity-100 transition-opacity">{stat.label}</div>
            <div className={`text-4xl font-black mono-display tracking-tighter ${stat.color}`}>{stat.value}</div>
            <div className="absolute -right-6 -bottom-6 text-white overflow-hidden pointer-events-none opacity-[0.03] scale-150 transition-transform group-hover:scale-175 group-hover:opacity-[0.08]">
              <stat.icon className="w-32 h-32" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-12 lg:col-span-8 space-y-8">
          <div className="flex items-center justify-between pb-4 border-b border-[#1E2235]">
            <h2 className="text-xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
              Active Streams 
              <span className="w-2 h-2 rounded-full bg-[#4F6EF7] animate-pulse shadow-[0_0_10px_#4F6EF7]"></span>
            </h2>
            <button className="text-[9px] font-black tracking-[0.3em] text-[#4F6EF7] hover:text-white uppercase transition-colors">
              Directory
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { code: 'CSC 401', time: '2h ago', title: 'Concurrency Control in Distributed DBs', desc: 'Lecture covers 2-Phase Locking (2PL), Timestamp Ordering, and Optimistic concurrency methods.', progress: 75, color: '#4F6EF7' },
              { code: 'ECON 312', time: 'Yesterday', title: 'Macroeconomic Stability & Inflation', desc: 'Analyzing the Phillips Curve and Central Bank interventions in the Kenyan market context.', progress: 100, color: '#06D6A0' }
            ].map((item, idx) => (
               <div key={idx} className="group bg-[#151828] border border-[#1E2235] p-8 rounded-[40px] hover:border-[#4F6EF7]/50 transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between h-80 shadow-2xl shadow-black/20">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="px-3 py-1.5 bg-[#4F6EF7]/10 text-[#4F6EF7] text-[9px] font-black uppercase tracking-widest rounded-xl border border-[#4F6EF7]/20">{item.code}</span>
                    <span className="text-[9px] text-[#94A3B8] font-bold uppercase tracking-widest opacity-40 italic">{item.time}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 tracking-tight group-hover:text-[#4F6EF7] transition-colors leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#94A3B8] font-medium leading-relaxed opacity-60 line-clamp-2">
                    {item.desc}
                  </p>
                </div>
                
                <div className="pt-6">
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-[9px] font-black tracking-widest text-[#94A3B8] uppercase">Retention Index</span>
                     <span className="text-[10px] font-bold text-white mono-display">{item.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#0D0F1A] rounded-full overflow-hidden p-[1px] border border-[#1E2235]">
                    <div className="h-full bg-gradient-to-r from-[#4F6EF7] to-[#7C3AED] rounded-full shadow-[0_0_10px_rgba(79,110,247,0.3)] transition-all duration-1000" style={{ width: `${item.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-[#151828] border border-[#F59E0B]/30 rounded-[40px] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 group relative overflow-hidden shadow-2xl shadow-black/30">
            <div className="absolute top-0 right-0 p-10 opacity-[0.03] pointer-events-none group-hover:opacity-5 group-hover:scale-110 transition-all">
               <AlertTriangle size={120} />
            </div>
            <div className="w-16 h-16 rounded-[24px] bg-[#F59E0B]/10 border border-[#F59E0B]/20 flex items-center justify-center text-[#F59E0B] group-hover:scale-110 transition-transform shadow-xl shadow-[#F59E0B]/5">
              <AlertTriangle className="w-7 h-7" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h4 className="font-black text-[#F59E0B] mb-2 uppercase tracking-[0.3em] text-[9px]">Critical Phase Detected</h4>
              <p className="text-sm text-white font-medium leading-relaxed opacity-80">
                Software Engineering (CSC 405) exam in <strong className="text-white font-black underline decoration-[#F59E0B] decoration-2 underline-offset-4">8 days</strong>. Your predicted topics include: Agile Scrums, CI/CD Pipelines, and Microservices.
              </p>
            </div>
            <button className="w-full md:w-auto px-8 py-4 bg-white text-[#0D0F1A] rounded-2xl text-[9px] font-black tracking-widest uppercase hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/5">
              Initiate Prep
            </button>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-10">
          <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 shadow-2xl shadow-black/20">
            <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#94A3B8] mb-10 opacity-60">Cognitive Gaps</h2>
            <div className="space-y-8">
              {[
                { topic: '2nd Phase Commit (2PC)', score: 42, color: 'bg-[#EF4444]', textColor: 'text-[#EF4444]' },
                { topic: 'Monetary Supply Theory', score: 58, color: 'bg-[#F59E0B]', textColor: 'text-[#F59E0B]' },
                { topic: 'Dynamic Programming', score: 65, color: 'bg-[#06D6A0]', textColor: 'text-[#06D6A0]' },
              ].map((area, i) => (
                <div key={i} className="space-y-3">
                  <div className="flex justify-between text-[10px] items-center">
                    <span className="font-bold text-white tracking-tight">{area.topic}</span>
                    <span className={cn("font-black mono-display", area.textColor)}>{area.score}%</span>
                  </div>
                  <div className="w-full h-1 bg-[#0D0F1A] rounded-full overflow-hidden flex items-center">
                    <div className={cn("h-0.5 rounded-full", area.color)} style={{ width: `${area.score}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-12 p-6 bg-[#4F6EF7]/5 border border-dashed border-[#4F6EF7]/20 rounded-[24px]">
              <div className="flex items-center gap-2 mb-3">
                 <BrainCircuit size={14} className="text-[#4F6EF7]" />
                 <div className="text-[9px] text-[#4F6EF7] font-black uppercase tracking-[0.2em]">Neural Recommendation</div>
              </div>
              <p className="text-[11px] text-white font-medium leading-relaxed italic opacity-70">
                "Students who pivoted to visual memory maps for 2PC improve synthesis speed by 21%. Recommendation: Re-process Segment 4."
              </p>
            </div>
          </div>

          <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 shadow-2xl shadow-black/20">
            <h2 className="text-[9px] font-black uppercase tracking-[0.3em] text-[#94A3B8] mb-8 opacity-60">Operational Signal</h2>
            <div className="space-y-6">
              {[
                { dot: 'bg-[#06D6A0]', label: 'Most recorded:', bold: 'Distributed Systems', extra: 'at JKUAT today' },
                { dot: 'bg-[#F59E0B]', label: 'Year 4 pulse:', bold: 'AI Ethics', extra: 'quiz current cycle' }
              ].map((buzz, i) => (
                <div key={i} className="flex gap-4">
                  <div className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5 shadow-[0_0_8px_currentColor]", buzz.dot === 'bg-[#06D6A0]' ? "animate-pulse" : "")}></div>
                  <div className="text-[11px] text-[#94A3B8] font-medium leading-normal tracking-tight">
                    {buzz.label} <strong className="text-white font-bold">{buzz.bold}</strong> {buzz.extra}.
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
