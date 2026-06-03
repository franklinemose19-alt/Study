import * as React from 'react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  signInWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { auth } from '../lib/firebase';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';

export default function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        toast.success('Welcome back!');
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        toast.success('Account created!');
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success('Logged in with Google');
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[#0D0F1A] bg-gradient-to-br from-[#0D0F1A] via-[#0D0F1A] to-[#4F6EF7]/10 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-primary/5 blur-[200px] rounded-full pointer-events-none"></div>
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg relative z-10"
      >
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="w-16 h-16 rounded-[24px] bg-gradient-to-br from-[#4F6EF7] to-[#7C3AED] flex items-center justify-center shadow-2xl shadow-brand-primary/20 mb-6 group hover:scale-110 transition-transform cursor-pointer">
            <span className="text-white font-bold text-3xl">S</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tighter text-white mb-2">STUDIA</h1>
          <p className="text-sm text-[#94A3B8] font-medium uppercase tracking-[0.3em] opacity-60">Academic Operating System</p>
        </div>

        <div className="bg-[#151828]/60 backdrop-blur-2xl border border-[#1E2235] rounded-[40px] p-8 md:p-12 shadow-2xl shadow-black/40">
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">{isLogin ? 'Access the Vault' : 'Initialize Protocol'}</h2>
            <p className="text-sm text-[#94A3B8] font-medium">Use your academic credentials to proceed.</p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">Secure Email</Label>
              <Input 
                type="email" 
                placeholder="student@university.ac.ke" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#0D0F1A]/50 border-[#1E2235] h-14 rounded-2xl px-6 text-white focus:ring-[#4F6EF7]"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8] ml-1">Password</Label>
              <Input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#0D0F1A]/50 border-[#1E2235] h-14 rounded-2xl px-6 text-white focus:ring-[#4F6EF7]"
              />
            </div>
            <Button className="w-full bg-[#4F6EF7] text-white font-bold h-14 rounded-2xl shadow-xl shadow-brand-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all" disabled={loading}>
              {loading ? 'Authorizing...' : isLogin ? 'Authenticate' : 'Register Account'}
            </Button>
          </form>

          <div className="relative my-10">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#1E2235]" />
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">
              <span className="bg-[#151828]/0 px-4">Federated Identity</span>
            </div>
          </div>

          <Button 
            variant="outline" 
            className="w-full border-[#1E2235] bg-transparent hover:bg-white hover:text-black h-14 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all" 
            onClick={signInWithGoogle}
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="currentColor" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.84z" />
              <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </Button>

          <p className="mt-10 text-center text-sm font-medium text-[#94A3B8]">
            {isLogin ? "No access key?" : "Already initialized?"}{' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-white hover:text-[#4F6EF7] transition-colors underline underline-offset-4"
            >
              {isLogin ? 'Create Account' : 'Authenticate Here'}
            </button>
          </p>
        </div>

        <div className="mt-12 text-center">
            <p className="text-[10px] text-[#94A3B8] font-medium uppercase tracking-[0.2em] opacity-40">
              Secured by Daraja & Daraja Escrow Protocol
            </p>
        </div>
      </motion.div>
    </div>
  );
}
