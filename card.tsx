import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronLeft, GraduationCap, BookOpen, Clock, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { useStore } from '../store/useStore';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

const STEPS = [
  { title: 'Personal Info', description: 'Tell us about yourself' },
  { title: 'Academic Life', description: 'Your course and campus' },
  { title: 'Your Units', description: 'What are you studying this semester?' },
  { title: 'Study Habits', description: 'When do you focus best?' },
  { title: 'Ready to Go!', description: 'Everything is set' },
];

export default function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const { user, setUser } = useStore();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    campus: user?.campus || '',
    courseName: user?.course_name || '',
    year: user?.year_of_study || 1,
    semester: user?.semester || 1,
    units: [] as string[],
    studyHours: 4,
  });

  const nextStep = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleComplete = () => {
    // In a real app, update DB
    setUser({
      ...user!,
      full_name: formData.fullName,
      campus: formData.campus,
      course_name: formData.courseName,
      year_of_study: formData.year,
      semester: formData.semester,
      wallet_balance_kes: 100, // Welcome bonus
    });
    toast.success('Onboarding complete!');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0D0F1A] flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0D0F1A] via-[#0D0F1A] to-[#4F6EF7]/5">
      <div className="w-full max-w-3xl">
        <div className="mb-12 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] flex items-center justify-center font-bold text-white">S</div>
            <span className="text-xl font-bold tracking-tight text-white">STUDIA</span>
          </div>
          <div className="flex gap-2">
            {STEPS.map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  i === currentStep ? "w-8 bg-[#4F6EF7]" : "w-4 bg-[#1E2235]"
                )}
              />
            ))}
          </div>
        </div>

        <motion.div
           className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 md:p-16 relative overflow-hidden shadow-2xl shadow-black/40"
        >
          <div className="absolute top-0 right-0 p-16 opacity-5 pointer-events-none">
             <GraduationCap size={300} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-12 relative z-10"
            >
              <div>
                <p className="text-[10px] font-bold text-[#4F6EF7] uppercase tracking-widest mb-2">Stage {currentStep + 1} / {STEPS.length}</p>
                <h1 className="text-5xl font-bold tracking-tight text-white mb-4 leading-tight">{STEPS[currentStep].title}</h1>
                <p className="text-lg text-[#94A3B8] font-medium opacity-80">{STEPS[currentStep].description}</p>
              </div>

              <div className="min-h-[220px]">
                {currentStep === 0 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Professional Name</Label>
                      <Input 
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl text-lg px-6 focus:ring-[#4F6EF7]"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Active University</Label>
                      <Input 
                        value={formData.campus}
                        onChange={(e) => setFormData({ ...formData, campus: e.target.value })}
                        className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl text-lg px-6 focus:ring-[#4F6EF7]"
                        placeholder="e.g. University of Nairobi"
                      />
                    </div>
                  </div>
                )}

                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Course Program</Label>
                      <Input 
                        value={formData.courseName}
                        onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                        className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl text-lg px-6 focus:ring-[#4F6EF7]"
                        placeholder="e.g. Computer Science"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Year of Study</Label>
                        <Input 
                          type="number"
                          value={formData.year}
                          onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                          className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl text-lg px-6 focus:ring-[#4F6EF7]"
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Semester</Label>
                        <Input 
                          type="number"
                          value={formData.semester}
                          onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
                          className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl text-lg px-6 focus:ring-[#4F6EF7]"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Academic Modules</Label>
                    <div className="flex gap-4">
                      <Input className="bg-[#0D0F1A] border-[#1E2235] h-14 rounded-2xl flex-1 px-6" placeholder="CSC 401, ECON 102..." id="unitInput" />
                      <Button 
                        className="h-14 px-8 bg-white text-[#0D0F1A] font-bold rounded-2xl"
                        onClick={() => {
                        const input = document.getElementById('unitInput') as HTMLInputElement;
                        if (input.value) {
                          setFormData({ ...formData, units: [...formData.units, input.value] });
                          input.value = '';
                        }
                      }}>Add Unit</Button>
                    </div>
                    <div className="flex flex-wrap gap-3 mt-4">
                      {formData.units.length === 0 && <p className="text-xs text-[#94A3B8] italic opacity-50">No units added yet.</p>}
                      {formData.units.map((unit, i) => (
                        <Badge key={i} className="bg-[#4F6EF7]/20 text-[#4F6EF7] border border-[#4F6EF7]/20 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                          {unit}
                          <button className="hover:text-white" onClick={() => setFormData({ ...formData, units: formData.units.filter((_, idx) => idx !== i) })}>×</button>
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-10 py-4">
                    <div className="flex items-center justify-between">
                      <div className="text-6xl font-bold text-[#4F6EF7] mono-display">{formData.studyHours}h</div>
                      <div className="text-right">
                        <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] block mb-1">Target Intensity</Label>
                        <div className="text-sm font-bold text-white uppercase tracking-tight">Daily Focus Session</div>
                      </div>
                    </div>
                    <div className="relative pt-6">
                      <input 
                        type="range" 
                        min="1" 
                        max="12" 
                        value={formData.studyHours}
                        onChange={(e) => setFormData({ ...formData, studyHours: parseInt(e.target.value) })}
                        className="w-full h-3 bg-[#0D0F1A] rounded-full appearance-none cursor-pointer accent-[#4F6EF7] border border-[#1E2235]"
                      />
                      <div className="flex justify-between mt-4 text-[10px] font-bold text-[#94A3B8] uppercase">
                        <span>1 Hour</span>
                        <span>6 Hours</span>
                        <span>12 Hours</span>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-8 py-4">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-[30px] bg-[#06D6A0]/20 border border-[#06D6A0]/20 flex items-center justify-center text-[#06D6A0]">
                        <Check size={40} />
                      </div>
                      <div>
                        <h2 className="text-3xl font-bold text-white tracking-tight">Protocol Initialized.</h2>
                        <p className="text-[#94A3B8] font-medium">STUDIA is now calibrated to your academic profile.</p>
                      </div>
                    </div>
                    <div className="bg-[#0D0F1A] border border-[#1E2235] p-6 rounded-3xl">
                       <ul className="space-y-4">
                         {[
                           'Personalized semester roadmap active',
                           'Escrow wallet initialized with KES 100 bonus',
                           'AI processing units standing by'
                         ].map((item, i) => (
                           <li key={i} className="flex items-center gap-3 text-sm text-white font-medium">
                             <div className="w-1.5 h-1.5 rounded-full bg-[#06D6A0]"></div>
                             {item}
                           </li>
                         ))}
                       </ul>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

            <div className="flex justify-between items-center mt-16">
              <Button 
                variant="ghost" 
                onClick={prevStep} 
                disabled={currentStep === 0}
                className="text-[#94A3B8] hover:text-white h-14 px-8 rounded-2xl font-bold uppercase text-[10px] tracking-widest disabled:opacity-0"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Return
              </Button>
              <Button 
                onClick={nextStep}
                className="bg-[#4F6EF7] text-white hover:scale-105 active:scale-95 transition-all h-14 px-12 rounded-2xl font-bold flex items-center gap-3 shadow-xl shadow-brand-primary/20"
              >
                <span className="uppercase text-[10px] tracking-[0.2em]">{currentStep === STEPS.length - 1 ? 'Go to Vault' : 'Execute Next'}</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
      </div>
    </div>
  );
}
