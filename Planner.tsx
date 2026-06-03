import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Mic, 
  Square, 
  Pause, 
  Play, 
  Search, 
  Filter,
  Clock,
  MoreVertical,
  CheckCircle2,
  Loader2,
  FileText,
  Calendar,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

export default function Lectures() {
  const { lectures, addLecture } = useStore();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [showRecordingModal, setShowRecordingModal] = useState(false);
  const [topic, setTopic] = useState('');
  const [unit, setUnit] = useState('');
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRecording && !isPaused) {
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRecording, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startRecording = () => {
    if (!unit) {
      toast.error('Please select a unit first');
      return;
    }
    setIsRecording(true);
    setDuration(0);
    setShowRecordingModal(false);
    toast.success('Recording started');
  };

  const stopRecording = () => {
    setIsRecording(false);
    const newLecture = {
      id: Math.random().toString(36).substring(7),
      user_id: '1',
      unit_id: unit,
      title: topic || 'Untitled Lecture',
      topic: topic,
      status: 'processing' as const,
      processing_stage: 'transcribing' as const,
      duration_seconds: duration,
      created_at: new Date().toISOString(),
    };
    addLecture(newLecture);
    toast.success('Recording saved. AI processing started.');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#1E2235] pb-8">
        <div>
          <div className="text-[10px] font-bold text-[#4F6EF7] uppercase tracking-widest mb-1">Vault Mode</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Lectures</h1>
          <p className="text-sm text-[#94A3B8] font-medium">Manage, record, and process your academic sessions.</p>
        </div>
        <div className="flex gap-3">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-[#151828] border border-[#1E2235] rounded-xl text-[10px] font-bold text-[#94A3B8]">
            <span className="w-2 h-2 rounded-full bg-[#06D6A0] animate-pulse"></span>
            ESCROW SECURED
          </div>
          <Button 
            onClick={() => setShowRecordingModal(true)}
            className="group relative overflow-hidden bg-white text-[#0D0F1A] font-bold px-8 py-6 rounded-2xl shadow-[0_20px_50px_rgba(255,255,255,0.05)] hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5 mr-2" />
            <span>New Recording</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {lectures.map((lecture) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key={lecture.id}
              className="group bg-[#151828] border border-[#1E2235] rounded-3xl p-6 hover:border-[#4F6EF7]/50 transition-all cursor-pointer relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-[#0D0F1A] border border-[#1E2235] flex items-center justify-center text-[#4F6EF7] group-hover:scale-110 transition-transform">
                  <Mic className="w-6 h-6" />
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge 
                    className={cn(
                      "text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded",
                      lecture.status === 'ready' 
                        ? "bg-[#06D6A0]/20 text-[#06D6A0]" 
                        : "bg-[#4F6EF7]/20 text-[#4F6EF7] animate-pulse"
                    )}
                  >
                    {lecture.status === 'ready' ? 'READY' : 'PROCESSING'}
                  </Badge>
                  <span className="text-[10px] font-mono text-[#94A3B8] opacity-50">#{lecture.id.toUpperCase()}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-[10px] font-bold text-[#F59E0B] uppercase tracking-wider mb-1">
                    {lecture.unit_id}
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-[#4F6EF7] transition-colors leading-tight">
                    {lecture.title}
                  </h3>
                </div>

                <div className="flex items-center gap-4 border-t border-[#1E2235] pt-4">
                  <div className="text-center bg-[#0D0F1A] px-3 py-2 rounded-xl border border-[#1E2235]">
                    <div className="text-[9px] font-bold text-[#94A3B8] uppercase opacity-50">Duration</div>
                    <div className="text-[13px] font-bold mono-display text-[#F1F5F9]">{formatTime(lecture.duration_seconds || 0)}</div>
                  </div>
                  <div className="text-center bg-[#0D0F1A] px-3 py-2 rounded-xl border border-[#1E2235]">
                    <div className="text-[9px] font-bold text-[#94A3B8] uppercase opacity-50">Fee</div>
                    <div className="text-[13px] font-bold mono-display text-[#06D6A0]">KES 25.00</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-[11px] text-[#94A3B8] font-medium pt-2">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(lecture.created_at).toLocaleDateString()}
                  </span>
                  <span className="flex items-center gap-1 text-[#4F6EF7]">
                    Take Quiz <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {lecture.status === 'processing' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#1E2235] overflow-hidden">
                  <motion.div 
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 15, repeat: Infinity }}
                    className="h-full bg-gradient-to-r from-[#4F6EF7] to-[#7C3AED]"
                  />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {isRecording && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-[#0D0F1A]/95 backdrop-blur-xl flex items-center justify-center p-6"
        >
          <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EF4444]/20 border border-[#EF4444]/20 rounded-full text-[10px] font-bold text-[#EF4444] uppercase tracking-widest animate-pulse">
                <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
                LIVE: CAPTURING AUDIO
              </div>
              
              <div className="space-y-4 text-left">
                <h2 className="text-6xl font-extrabold tracking-tighter text-white leading-none capitalize">
                  {topic || 'Lecture Briefing'}
                </h2>
                <div className="flex items-center gap-4 text-2xl font-bold text-[#4F6EF7]">
                  <Badge className="bg-[#4F6EF7]/20 text-[#4F6EF7] text-lg font-bold border-none uppercase tracking-widest">{unit}</Badge>
                  <span className="opacity-50 text-white">|</span>
                  <span className="mono-display text-white">{formatTime(duration)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#151828] border border-[#1E2235] rounded-3xl p-6">
                  <div className="text-[10px] font-bold text-[#94A3B8] uppercase mb-1">M-Pesa Escrow</div>
                  <div className="text-xl font-bold text-[#06D6A0] mono-display">ACTIVE</div>
                </div>
                <div className="bg-[#151828] border border-[#1E2235] rounded-3xl p-6">
                  <div className="text-[10px] font-bold text-[#94A3B8] uppercase mb-1">Privacy Tier</div>
                  <div className="text-xl font-bold text-white mono-display">STEALTH</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-12">
              <div className="relative">
                <div className="absolute inset-0 bg-[#EF4444]/20 blur-[100px] rounded-full"></div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 border-4 border-[#EF4444] rounded-full scale-150"
                ></motion.div>
                <div className="w-56 h-56 rounded-full bg-gradient-to-br from-[#EF4444] to-[#7C3AED] flex items-center justify-center shadow-2xl shadow-[#EF4444]/40 relative z-10">
                  <Mic className="w-20 h-20 text-white" />
                </div>
              </div>

              <div className="flex items-center gap-8">
                <button 
                  onClick={() => setIsPaused(!isPaused)}
                  className="w-20 h-20 rounded-3xl border-2 border-[#1E2235] bg-transparent flex items-center justify-center hover:bg-[#1E2235] transition-all text-white active:scale-90"
                >
                  {isPaused ? <Play size={32} /> : <Pause size={32} />}
                </button>
                <button 
                  onClick={stopRecording}
                  className="w-20 h-20 rounded-3xl bg-[#EF4444] flex items-center justify-center shadow-lg shadow-[#EF4444]/20 hover:scale-105 transition-all text-white active:scale-95"
                >
                  <Square size={32} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <Dialog open={showRecordingModal} onOpenChange={setShowRecordingModal}>
        <DialogContent className="bg-[#0D0F1A] border-[#1E2235] text-[#F1F5F9] max-w-md rounded-3xl p-10 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
            <Mic size={200} />
          </div>
          <DialogHeader className="mb-8">
            <DialogTitle className="text-3xl font-bold tracking-tight mb-2">Initialize Recording</DialogTitle>
            <DialogDescription className="text-sm text-[#94A3B8]">
              Configure your academic vault session.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Campus Unit</Label>
              <Select onValueChange={setUnit}>
                <SelectTrigger className="bg-[#151828] border-[#1E2235] h-12 rounded-xl focus:ring-[#4F6EF7]">
                  <SelectValue placeholder="Identify your module" />
                </SelectTrigger>
                <SelectContent className="bg-[#151828] border-[#1E2235] text-[#F1F5F9] rounded-xl">
                  <SelectItem value="CSC401">CSC 401: Distributed Databases</SelectItem>
                  <SelectItem value="CSC405">CSC 405: Software Engineering</SelectItem>
                  <SelectItem value="ECON312">ECON 312: Macroeconomics</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Lecture Topic</Label>
              <Input 
                placeholder="Briefly name this session" 
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="bg-[#151828] border-[#1E2235] h-12 rounded-xl focus:ring-[#4F6EF7]"
              />
            </div>
          </div>
          <DialogFooter className="mt-10">
            <Button 
              onClick={startRecording} 
              className="w-full bg-[#4F6EF7] text-white font-bold h-14 rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              Authorize & Start
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
