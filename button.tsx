import { motion } from 'framer-motion';
import { FileUp, FileText, Search, Database, Download } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export default function Notes() {
  const handleUpload = () => {
    toast.info('Document intelligence module initializing...');
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 md:p-6 lg:p-10 space-y-10"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-[#1E2235] pb-8">
        <div>
          <div className="text-[10px] font-bold text-[#7C3AED] uppercase tracking-widest mb-1">Intelligence Lab</div>
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2">Academic Notes</h1>
          <p className="text-sm text-[#94A3B8] font-medium">Upload PDFs, images, and documents for smart analysis.</p>
        </div>
        <Button onClick={handleUpload} className="bg-white text-[#0D0F1A] font-bold h-14 px-8 rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition-all">
          <FileUp className="w-5 h-5 mr-2" />
          Upload Library
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Repository</h2>
          <div className="grid gap-4">
            {[
              { name: 'Data_Structures_Past_Paper_2025.pdf', size: '1.2 MB', unit: 'CSC 301', date: '2h ago' },
              { name: 'Macroeconomics_Lect_7_Summary.docx', size: '450 KB', unit: 'ECON 312', date: 'Yesterday' }
            ].map((doc, i) => (
              <div key={i} className="group bg-[#151828] border border-[#1E2235] p-5 rounded-3xl hover:border-[#4F6EF7]/50 transition-all flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#0D0F1A] border border-[#1E2235] flex items-center justify-center text-[#94A3B8] group-hover:text-[#4F6EF7] transition-colors">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white group-hover:text-[#4F6EF7] transition-colors">{doc.name}</h4>
                    <p className="text-[10px] font-bold text-[#94A3B8] uppercase tracking-tight opacity-50">{doc.unit} • {doc.size} • {doc.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-[#06D6A0]/20 text-[#06D6A0] border-none text-[9px] font-bold uppercase py-1">ANALYZED</Badge>
                  <Button variant="ghost" size="icon" className="text-[#94A3B8] hover:text-white rounded-xl"><Download size={18} /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
           <h2 className="text-[10px] font-bold uppercase tracking-widest text-[#94A3B8]">Document Logic</h2>
           <div className="bg-[#151828] border border-[#1E2235] rounded-3xl p-6 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#4F6EF7]/20 flex items-center justify-center text-[#4F6EF7] shrink-0">
                  <Search size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">OCR Processing</h4>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">Images of hand-written notes are automatically converted to digital text.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED] shrink-0">
                  <Database size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Cross-Referencing</h4>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">Notes are synced with lecture audio to find missing contextual gaps.</p>
                </div>
              </div>
              <Button className="w-full bg-[#1E2235] hover:bg-[#4F6EF7] text-white font-bold h-12 rounded-xl transition-all">
                 Configure AI Analysis
              </Button>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
