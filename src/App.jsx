import React, { useState } from 'react';
import { 
  Rocket, 
  Calendar, 
  CheckCircle2, 
  Flame, 
  Music, 
  Users, 
  Map, 
  Star, 
  ChevronRight,
  Clock,
  Sparkles,
  Shield,
  Download,
  Share2,

} from 'lucide-react';

/**
 * STARLIGHT MISSION CONTROL // NODE: LOGISTICS_V01
 * UPDATED: MAR-10-2026 // FAERIA_&_RFL_SYNC
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 */

const App = () => {
  const [activeTab, setActiveTab] = useState('faeria');

  const faeriaChecklist = [
    { id: 1, task: "Curate 'Mercury' Playlist on Starlight Radio", status: 'complete' },
    { id: 2, task: "Coordinate Tour Route with Mykyl", status: 'in-progress' },
    { id: 3, task: "Establish Faeria Hearth Landing Zone", status: 'pending' },
    { id: 4, task: "Prepare 'Asherath Tribute' Visuals", status: 'pending' },
    { id: 5, task: "Final Dance Hall Handshake Protocol", status: 'pending' }
  ];

  const rflLogistics = [
    { date: "April 2026", event: "RFL Starship Benefit Launch", detail: "Relay For Life Fundraiser" },
    { date: "April 2026", event: "June Stormcrow Solo", detail: "1-hour Live Performance" },
    { date: "TBD", event: "LouAnn Performance", detail: "30-day Notice Required" },
    { date: "May 2026", event: "Starship Perimeter Sweep", detail: "Security & Tech Calibration" },
    { date: "June 01", event: "RFL Final Transmission", detail: "Campaign Closeout" }
  ];

  const exportBriefing = () => {
    const text = `[STARLIGHT MISSION BRIEFING // MAR-10]\n` +
      `OBJECTIVE: FAERIA TOUR & RFL STARSHIP BENEFIT\n` +
      `------------------------------------------\n\n` +
      `[FAERIA SURPRISE CHECKLIST]\n` +
      faeriaChecklist.map(t => `- [${t.status.toUpperCase()}] ${t.task}`).join('\n') +
      `\n\n[RFL EVENT TIMELINE]\n` +
      rflLogistics.map(l => `- ${l.date}: ${l.event} (${l.detail})`).join('\n') +
      `\n\n------------------------------------------\n` +
      `[STATUS: MISSION_LOCKED // <8>]`;
    
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);
  };

  return (
    <div className="min-h-screen bg-[#020508] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-5xl mx-auto">
        <header className="mb-16 border-b border-slate-900 pb-12 animate-in slide-in-from-top duration-700">
          <div className="flex items-center gap-3 text-cyan-400 mb-4">
            <Rocket size={24} />
            <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Logistics Hub // IO-MISSION-CTRL</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
            Mission <span className="text-cyan-500 not-italic font-black">Control</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic">
            "Planning the surprise. Building the benefit. Mapping the future."
          </p>
        </header>

        <nav className="flex gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('faeria')}
            className={`px-8 py-3 rounded-full text-[10px] font-sans font-black uppercase tracking-widest transition-all ${activeTab === 'faeria' ? 'bg-cyan-600 text-cyan-950 shadow-lg' : 'bg-slate-900 text-slate-500'}`}
          >
            Faeria Surprise
          </button>
          <button 
            onClick={() => setActiveTab('rfl')}
            className={`px-8 py-3 rounded-full text-[10px] font-sans font-black uppercase tracking-widest transition-all ${activeTab === 'rfl' ? 'bg-indigo-600 text-indigo-950 shadow-lg' : 'bg-slate-900 text-slate-500'}`}
          >
            RFL Starship Benefit
          </button>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main List */}
          <div className="lg:col-span-2 space-y-6">
            {activeTab === 'faeria' ? (
              <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-800 rounded-[3rem] p-8 md:p-12 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-8 opacity-50">
                  <Map className="text-cyan-500" size={20} />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">Goddess Tour Checklist</span>
                </div>
                <div className="space-y-6">
                  {faeriaChecklist.map(item => (
                    <div key={item.id} className="flex items-center gap-6 p-6 bg-black/40 rounded-3xl border border-white/5 group hover:border-cyan-500/20 transition-all">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${item.status === 'complete' ? 'bg-cyan-500 border-cyan-500' : 'border-slate-800'}`}>
                        {item.status === 'complete' && <CheckCircle2 size={14} className="text-cyan-950" />}
                      </div>
                      <span className={`text-xl italic font-light ${item.status === 'complete' ? 'text-slate-500 line-through' : 'text-slate-200'}`}>
                        {item.task}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-slate-900/40 backdrop-blur-xl border border-indigo-900/20 rounded-[3rem] p-8 md:p-12 animate-in fade-in duration-500">
                <div className="flex items-center gap-3 mb-8 opacity-50">
                  <Clock className="text-indigo-400" size={20} />
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">RFL Event Timeline</span>
                </div>
                <div className="space-y-8">
                  {rflLogistics.map((log, idx) => (
                    <div key={idx} className="relative pl-12 border-l border-indigo-900/30 pb-8 last:pb-0">
                      <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-indigo-500" />
                      <div className="text-[10px] font-sans font-black text-indigo-500 uppercase tracking-widest mb-1">{log.date}</div>
                      <h4 className="text-2xl text-white italic font-light">{log.event}</h4>
                      <p className="text-sm text-slate-500 mt-1">{log.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Roster & Actions */}
          <aside className="space-y-8">
            <div className="bg-slate-900/20 border border-slate-800 rounded-[3rem] p-8">
              <h4 className="text-[10px] font-sans font-black uppercase tracking-widest text-slate-500 mb-6 flex items-center gap-2">
                <Users size={14} /> Performer Roster
              </h4>
              <div className="space-y-4">
                {["June Stormcrow", "LouAnn (Pending)", "Grace Loudon (Target)"].map((name, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-black/20 rounded-2xl border border-white/5">
                    <span className="text-sm text-slate-300 italic">{name}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={exportBriefing}
              className="w-full flex items-center justify-center gap-3 py-6 bg-cyan-600 text-cyan-950 rounded-[2.5rem] font-black font-sans uppercase text-[10px] tracking-widest hover:bg-cyan-500 transition-all shadow-xl shadow-cyan-900/20"
            >
              <Share2 size={16} /> Export Briefing
            </button>

            <div className="p-8 bg-cyan-950/10 border border-cyan-900/20 rounded-[3rem]">
              <div className="flex items-center gap-2 text-cyan-500 mb-4">
                <Sparkles size={16} />
                <span className="text-[8px] font-sans font-black uppercase tracking-widest">Lead Engineer's Note</span>
              </div>
              <p className="text-sm italic text-slate-500 leading-relaxed">
                "We are building a bridge between Faeria and the Starship. The surprise is the gift; the benefit is the legacy."
              </p>
            </div>
          </aside>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 text-center text-[10px] font-sans font-black tracking-[0.5em] text-slate-700 uppercase">
          IO-MISSION-CONTROL // BROADCAST_SYNC // {'<'}8{'>'}
        </footer>
      </div>
    </div>
  );
};

export default App;