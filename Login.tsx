import { Search, Bell, User } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Input } from './ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export default function Header() {
  const { user } = useStore();

  return (
    <header className="h-24 border-b border-[#1E2235] bg-[#0D0F1A]/80 backdrop-blur-xl sticky top-0 z-30 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-white mb-0.5 italic">
            HUB_INTEL: {user?.full_name.split(' ')[0].toUpperCase() || 'STUDENT'}
          </h1>
          <div className="flex items-center gap-3">
             <div className="w-1.5 h-1.5 rounded-full bg-[#06D6A0] animate-pulse"></div>
             <p className="text-[9px] text-[#94A3B8] font-black uppercase tracking-[0.2em]">
               Operational — {user?.campus || 'Campus Local Hub'}
             </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-8">
        <div className="relative group hidden xl:block">
          <div className="flex items-center h-12 px-6 bg-[#151828]/50 border border-[#1E2235] rounded-2xl text-white w-80 focus-within:w-96 focus-within:border-[#4F6EF7] focus-within:shadow-2xl shadow-[#4F6EF7]/5 transition-all">
            <Search className="w-4 h-4 mr-3 text-[#94A3B8] group-focus-within:text-[#4F6EF7]" />
            <input 
              placeholder="Query System..." 
              className="bg-transparent border-none outline-none text-[10px] font-bold uppercase tracking-widest w-full placeholder:text-[#94A3B8]/30"
            />
            <div className="flex items-center gap-1 border border-[#1E2235] px-2 py-1 rounded-lg bg-[#0D0F1A]">
                <span className="text-[9px] font-black text-[#94A3B8]">⌘</span>
                <span className="text-[9px] font-black text-[#94A3B8]">K</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button className="relative w-12 h-12 flex items-center justify-center rounded-2xl bg-[#151828] border border-[#1E2235] text-[#94A3B8] hover:text-white hover:border-[#4F6EF7]/30 transition-all group">
            <Bell className="w-4 h-4 transition-transform group-hover:rotate-12" />
            <span className="absolute top-3 right-3 w-2 h-2 bg-[#EF4444] rounded-full border-2 border-[#151828]"></span>
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-5 group outline-none cursor-pointer">
              <div className="text-right hidden sm:block">
                <div className="text-[10px] font-black text-white uppercase tracking-widest">{user?.course_name || 'Academic Protocol'}</div>
                <div className="text-[9px] text-[#4F6EF7] font-black tracking-[0.2em] uppercase mt-0.5">
                  Tier {user?.year_of_study || 1} • Unit {user?.semester || 1}
                </div>
              </div>
              <div className="w-12 h-12 rounded-[20px] bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] p-[1px] group-hover:scale-105 transition-transform shadow-xl shadow-brand-primary/10">
                <div className="w-full h-full rounded-[19px] bg-[#0D0F1A] flex items-center justify-center text-xs font-black text-white italic ring-1 ring-white/5">
                  {user?.full_name.charAt(0)}
                </div>
              </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-64 bg-[#151828] border-[#1E2235] rounded-3xl mt-4 p-3 shadow-2xl backdrop-blur-xl">
              <DropdownMenuLabel className="px-4 py-3 text-[9px] font-black uppercase tracking-[0.3em] text-[#94A3B8]">Command Center</DropdownMenuLabel>
              <DropdownMenuSeparator className="bg-[#1E2235] mx-2" />
              <DropdownMenuItem className="rounded-2xl px-4 py-3 my-1 hover:bg-white hover:text-[#0D0F1A] focus:bg-white focus:text-[#0D0F1A] transition-colors cursor-pointer text-[10px] font-bold uppercase tracking-widest">
                Edit Identification
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-2xl px-4 py-3 my-1 hover:bg-white hover:text-[#0D0F1A] focus:bg-white focus:text-[#0D0F1A] transition-colors cursor-pointer text-[10px] font-bold uppercase tracking-widest">
                Manage Vault
              </DropdownMenuItem>
              <DropdownMenuSeparator className="bg-[#1E2235] mx-2" />
              <DropdownMenuItem className="rounded-2xl px-4 py-3 my-1 text-[#EF4444] hover:bg-[#EF4444]/10 focus:bg-[#EF4444]/10 transition-colors cursor-pointer text-[10px] font-black uppercase tracking-widest">
                Terminate Session
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
