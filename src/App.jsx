import React, { useState, useRef } from 'react';
import { PlayIcon, PauseIcon, UserIcon, InformationCircleIcon, Bars3BottomLeftIcon } from '@heroicons/react/24/solid';

const App = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const musicUrl = "PrimaDonna.mp3";

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const currentTime = audioRef.current.currentTime;
    const duration = audioRef.current.duration || 0;
    setProgress(duration ? (currentTime / duration) * 100 : 0);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    const duration = audioRef.current.duration || 0;
    setProgress(duration ? (audioRef.current.currentTime / duration) * 100 : 0);
  };

  return (
    <div className="min-h-screen bg-[#FDF4A3] p-4 md:p-8 font-sans text-slate-800">
      {/* Navbar */}
      <nav className="max-w-6xl mx-auto bg-white/80 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between shadow-sm mb-12">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-4 h-4 rounded-full bg-sky-400"></div>
            <div className="w-4 h-4 rounded-full bg-emerald-400"></div>
            <div className="w-4 h-4 rounded-full bg-yellow-400"></div>
          </div>
          <span className="font-bold text-sky-400 ml-2">Suichandayo</span>
        </div>
        <div className="hidden md:flex gap-8 font-bold text-sky-400 border-b-2 border-sky-400">Home</div>
        <div className="flex gap-4">
          <button className="px-4 py-1 rounded-full text-sky-400 font-medium border border-sky-400 hover:bg-sky-50 transition">Register</button>
          <button className="px-4 py-1 rounded-full bg-sky-400 text-white font-medium hover:bg-sky-500 transition">Login</button>
        </div>
      </nav>

      {/* Main Grid Container */}
      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Profile Section (Kiri) */}
        <div className="md:col-span-6 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-sky-400/80 mb-1">星街すいせい</h2>
          <h1 className="text-6xl font-black mb-6 tracking-tight text-slate-900">Hoshimachi Suisei</h1>
          <p className="max-w-md text-lg font-bold leading-relaxed text-slate-700">
            Hoshimachi Suisei (星街すいせい) is a female Japanese Virtual YouTuber associated with <span className="underline decoration-sky-400 decoration-2">HOLOLIVE</span>. 
            Originally an independent VTuber who eventually was recruited into hololive production's label INoNaKa Music.
          </p>
        </div>

        {/* Music Player Center */}
        <div className="md:col-span-3 flex items-end justify-center">
          <div className="w-full max-w-[14rem] bg-sky-400 rounded-[2rem] p-5 flex flex-col items-center text-white shadow-2xl">
            <p className="text-[11px] font-black uppercase tracking-widest mb-3 opacity-90">Now Playing</p>
            <div className="w-20 h-20 bg-slate-900 rounded-2xl mb-3 overflow-hidden shadow-inner">
              <img src="cover.jpg" alt="Cover" className="w-full h-full object-cover" />
            </div>
            <p className="font-black text-sm mb-3">Prima Donna</p>
            <div className="w-32 h-2 rounded-full bg-white/30 mb-4 overflow-hidden">
              <div className="h-full rounded-full bg-white" style={{ width: `${progress}%` }} />
            </div>
            <button 
              onClick={togglePlay}
              className="bg-white/20 p-2.5 rounded-full hover:bg-white/40 transition-all active:scale-90"
            >
              {isPlaying ? <PauseIcon className="w-5 h-5 text-white" /> : <PlayIcon className="w-5 h-5 text-white" />}
            </button>
            <audio ref={audioRef} src={musicUrl} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} />
          </div>
        </div>

        {/* Big Card Section (Kanan) */}
        <div className="md:col-span-3 flex items-end justify-center">
          <div className="relative aspect-[4/5] w-full max-w-[18rem] bg-sky-300 rounded-[3rem] overflow-hidden shadow-2xl group">
            <img 
              src="profile.png" 
              alt="Suisei" 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute top-8 left-8 -rotate-12 opacity-30">
              <span className="text-6xl font-black text-white uppercase italic tracking-tighter">Suisei</span>
            </div>
            <div className="absolute bottom-8 left-8 bg-emerald-300 px-5 py-1.5 rounded-xl font-black text-white text-xs shadow-lg">
              WIFE
            </div>
          </div>
        </div>

        {/* Spacer untuk memberi ruang bagi Floating Player di Mobile */}
        <div className="md:col-span-12 h-16 md:h-8"></div>

        {/* BOTTOM 4 CARDS */}
        {/* Gallery */}
        <div className="md:col-span-3 bg-white rounded-[2.5rem] p-6 shadow-sm hover:-translate-y-2 transition-all cursor-pointer group">
          <h4 className="text-center text-sky-400 font-black text-lg mb-4">Gallery</h4>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-square bg-slate-100 rounded-2xl overflow-hidden">
                <img src={`pic${i}.jpg`} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
              </div>
            ))}
          </div>
        </div>

        {/* Stats/Details */}
        <div className="md:col-span-3 bg-white rounded-[2.5rem] p-8 shadow-sm hover:-translate-y-2 transition-all cursor-pointer flex flex-col justify-center gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-sky-100 rounded-2xl text-sky-400"><UserIcon className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Wife Number</p>
              <p className="font-black text-lg">02</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="p-3 bg-sky-100 rounded-2xl text-sky-400"><InformationCircleIcon className="w-6 h-6" /></div>
            <div>
              <p className="text-[10px] text-slate-400 font-black uppercase tracking-wider">Character</p>
              <p className="font-black text-sm">Hoshimachi Suisei</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-sky-100 rounded-2xl text-sky-400"><Bars3BottomLeftIcon className="w-6 h-6" /></div>
            <div><p className="text-xs text-slate-400 font-bold">The Series</p><p className="font-black">Hololive</p></div>
          </div>
        </div>

        {/* Recent Search */}
        <div className="md:col-span-3 bg-emerald-200 rounded-[2.5rem] p-6 shadow-sm hover:-translate-y-2 transition-all cursor-pointer">
          <h4 className="text-center text-white font-black text-lg mb-4">Recent Search</h4>
          <div className="space-y-2">
            {["whats her 3 size?", "Are flat really justice?", "How long does she prefer on bed?", "is she submissive?"].map((q, i) => (
              <div key={i} className="bg-white/40 py-2 px-4 rounded-xl text-[11px] font-black text-slate-700 text-center hover:bg-white/80 transition">
                {q}
              </div>
            ))}
          </div>
        </div>

        {/* Review */}
        <div className="md:col-span-3 bg-white rounded-[2.5rem] p-6 shadow-sm hover:-translate-y-2 transition-all cursor-pointer">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-sky-400 rounded-full flex-shrink-0 border-2 border-sky-100"></div>
            <h4 className="text-sky-400 font-black text-xs uppercase tracking-widest">Personality Review</h4>
          </div>
          <p className="text-[13px] font-bold text-slate-500 leading-relaxed italic">
            "She is always cheerful and energetic, rarely showing genuine sadness in streams..."
          </p>
        </div>

      </main>

      {/* Footer Spacer */}
      <div className="h-20"></div>
    </div>
  );
};

export default App;