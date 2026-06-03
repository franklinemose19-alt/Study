import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Mic, 
  FileText, 
  BrainCircuit, 
  Calendar, 
  Settings,
  LogOut,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import { useStore } from '../store/useStore';

const menuItems = [
  { icon: LayoutDashboard, label: 'Front Desk', path: '/dashboard' },
  { icon: Mic, label: 'Lectures', path: '/lectures' },
  { icon: FileText, label: 'Research', path: '/notes' },
  { icon: BrainCircuit, label: 'Quizzes', path: '/quizzes' },
  { icon: Calendar, label: 'Roadmap', path: '/planner' },
  { icon: Settings, label: 'System', path: '/settings' },
];

export default function Sidebar() {
  const { user } = useStore();
  const handleLogout = () => signOut(auth);

  return (
    <aside className="hidden md:flex w-72 flex-col bg-[#0D0F1A] border-r border-[#1E2235] p-8 overflow-y-auto">
      <div className="flex items-center gap-4 mb-14 px-2">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] flex items-center justify-center font-black text-white shadow-2xl shadow-[#4F6EF7]/30 ring-1 ring-white/10">
          S
        </div>
        <span className="text-2xl font-black tracking-tighter text-white uppercase italic">STUDIA</span>
      </div>

      <nav className="flex-1 space-y-2">
        <div className="text-[9px] uppercase tracking-[0.3em] text-[#4F6EF7] font-black mb-6 px-4">Core Protocols</div>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-4 px-4 py-4 rounded-2xl transition-all duration-300 group relative',
                isActive 
                  ? 'bg-white text-[#0D0F1A] shadow-2xl' 
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
              )
            }
          >
            <item.icon className={cn("w-5 h-5 transition-transform group-hover:scale-110", )} />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
            {/* Active Indicator Pillar moved to styling above via bg and shadow */}
          </NavLink>
        ))}

        <div className="pt-10">
            <div className="text-[9px] uppercase tracking-[0.3em] text-[#94A3B8] font-black mb-6 px-4">Financial Unit</div>
            <div className="px-6 py-6 bg-[#151828] rounded-[32px] border border-[#1E2235] relative overflow-hidden group">
                <div className="absolute -bottom-4 -right-4 opacity-5 pointer-events-none group-hover:scale-110 transition-transform">
                   <Settings size={80} />
                </div>
                <div className="text-[9px] text-[#94A3B8] mb-1 font-bold uppercase tracking-wider opacity-60">Liquid Credits</div>
                <div className="text-xl font-bold text-white mono-display mb-4 tracking-tighter">KES {user?.wallet_balance_kes || '0.00'}</div>
                <button className="w-full py-3 bg-[#06D6A0] text-[#0D0F1A] text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-[#06D6A0]/20 transition-all hover:scale-105 active:scale-95">
                    Deposit Credits
                </button>
            </div>
        </div>
      </nav>

      <div className="pt-10 space-y-4">
        <button className="w-full h-16 flex items-center justify-center gap-3 bg-white text-[#0D0F1A] rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-2xl shadow-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all group">
          <div className="w-8 h-8 rounded-xl bg-[#0D0F1A] flex items-center justify-center group-hover:rotate-90 transition-transform">
            <Plus className="w-4 h-4 text-white" />
          </div>
          <span>Capture</span>
        </button>
        <button 
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-4 text-[#94A3B8] hover:text-[#EF4444] transition-colors text-[9px] font-bold uppercase tracking-widest opacity-60 hover:opacity-100"
        >
          <LogOut className="w-4 h-4" />
          Terminate Session
        </button>
      </div>
    </aside>
  );
}
