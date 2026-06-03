import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Wallet, Smartphone, Moon, Sun, Info } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useStore } from '../store/useStore';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

export default function Settings() {
  const { user } = useStore();

  const handleSave = () => {
    toast.success('System configuration updated.');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#1E2235] pb-8">
        <div>
          <div className="text-[10px] font-bold text-[#4F6EF7] uppercase tracking-widest mb-1">System Core</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Settings</h1>
          <p className="text-sm text-[#94A3B8] font-medium">Manage your academic profile and secure protocols.</p>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-10">
        <aside className="col-span-12 lg:col-span-3 space-y-2">
           {[
               { icon: User, label: 'Profile Intelligence', active: true },
               { icon: Wallet, label: 'Financial Vault' },
               { icon: Bell, label: 'Signal Overrides' },
               { icon: Shield, label: 'Core Security' },
               { icon: CreditCard, label: 'Service Tiers' },
               { icon: Smartphone, label: 'Interface Units' },
           ].map((item, i) => (
               <button 
                key={i}
                className={cn(
                    "w-full flex items-center gap-4 px-6 py-4 rounded-[20px] text-[10px] font-bold uppercase tracking-[0.2em] transition-all text-left group",
                    item.active ? 'bg-white text-[#0D0F1A] shadow-xl' : 'text-[#94A3B8] hover:bg-[#151828] hover:text-white'
                )}
               >
                   <item.icon className={cn("w-4 h-4 transition-transform group-hover:scale-110", item.active ? 'text-[#0D0F1A]' : 'text-[#4F6EF7]')} />
                   {item.label}
               </button>
           ))}
        </aside>

        <div className="col-span-12 lg:col-span-9 space-y-8">
            <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 md:p-12">
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Identity Calibration</h2>
                    <p className="text-sm text-[#94A3B8] font-medium">Update your academic signals and course vectors.</p>
                </div>
                
                <div className="space-y-10">
                    <div className="flex items-center gap-8">
                        <div className="w-24 h-24 rounded-[32px] bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] flex items-center justify-center text-3xl font-bold text-white shadow-2xl shadow-brand-primary/20">
                            {user?.full_name.charAt(0)}
                        </div>
                        <div className="space-y-3">
                            <Button variant="outline" className="border-[#1E2235] h-12 rounded-2xl px-6 hover:bg-white hover:text-black font-bold text-xs uppercase tracking-widest transition-all">Replace Avatar</Button>
                            <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-tight opacity-50">Supported formats: JPG, PNG, WEBP (Max 2MB)</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">Professional Name</Label>
                            <Input defaultValue={user?.full_name} className="bg-[#0D0F1A]/50 border-[#1E2235] h-14 rounded-2xl px-6 text-white focus:ring-[#4F6EF7]" />
                        </div>
                        <div className="space-y-3">
                            <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">Identity Mail</Label>
                            <Input defaultValue={user?.email} disabled className="bg-[#0D0F1A]/30 border-[#1E2235] h-14 rounded-2xl px-6 text-white opacity-40 italic mt-auto" />
                        </div>
                        <div className="space-y-3">
                            <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">University Campus</Label>
                            <Input defaultValue={user?.campus} className="bg-[#0D0F1A]/50 border-[#1E2235] h-14 rounded-2xl px-6 text-white focus:ring-[#4F6EF7]" />
                        </div>
                        <div className="space-y-3">
                            <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">Academic Program</Label>
                            <Input defaultValue={user?.course_name} className="bg-[#0D0F1A]/50 border-[#1E2235] h-14 rounded-2xl px-6 text-white focus:ring-[#4F6EF7]" />
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <Button onClick={handleSave} className="bg-[#4F6EF7] text-white font-bold h-14 px-10 rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-105 transition-all">Save Changes</Button>
                    </div>
                </div>
            </div>

            <div className="bg-[#151828] border border-[#1E2235] rounded-[40px] p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                   <Wallet size={200} />
                </div>
                
                <div className="mb-12">
                    <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Financial Interface</h2>
                    <p className="text-sm text-[#94A3B8] font-medium">Manage your Daraja credits for AI processing.</p>
                </div>

                <div className="space-y-8 relative z-10">
                    <div className="p-8 rounded-[32px] bg-[#0D0F1A]/80 border border-[#1E2235] backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-2 text-center md:text-left">
                            <p className="text-[10px] font-bold text-[#06D6A0] uppercase tracking-widest">Liquid Credits</p>
                            <h3 className="text-5xl font-bold text-white mono-display">KSh {user?.wallet_balance_kes || 0}.00</h3>
                        </div>
                        <Button className="w-full md:w-auto bg-[#06D6A0] text-[#0D0F1A] font-extrabold h-16 px-10 rounded-[20px] shadow-2xl shadow-[#06D6A0]/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-3">
                            <Smartphone size={20} />
                            Top Up with M-Pesa
                        </Button>
                    </div>
                    
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Audit Trail</h4>
                        <div className="text-center py-16 border border-dashed border-[#1E2235] rounded-[32px] bg-[#0D0F1A]/20">
                            <Info size={32} className="mx-auto text-[#1E2235] mb-4" />
                            <p className="text-sm text-[#94A3B8] font-medium opacity-60">No transaction patterns detected in current cycle.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </motion.div>
  );
}
