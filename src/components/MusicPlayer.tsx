import { FastForward, Pause, Play, Rewind, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Track } from "../types";

const TRACKS: Track[] = [
  {
    id: "1",
    title: "NEURAL_LINK.WAV",
    artist: "AI_NODE_01",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#00ffff",
  },
  {
    id: "2",
    title: "VOID_WALKER.MP3",
    artist: "AI_NODE_02",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#ff00ff",
  },
  {
    id: "3",
    title: "GHOST_SHELL.FLAC",
    artist: "AI_NODE_03",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#ffffff",
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (audioRef.current && isPlaying) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    audio.addEventListener("timeupdate", updateProgress);
    audio.addEventListener("ended", nextTrack);
    return () => {
      audio.removeEventListener("timeupdate", updateProgress);
      audio.removeEventListener("ended", nextTrack);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="glitch-border p-4 bg-black relative overflow-hidden">
        <div className="flex justify-between items-center mb-4">
          <span className="text-[9px] font-mono text-cyan uppercase tracking-widest">Signal_Stream: ON</span>
          <Volume2 className="w-3 h-3 text-cyan" />
        </div>

        <div className="h-32 bg-black border border-cyan/20 flex items-center justify-center relative mb-4">
          <div className="absolute inset-0 flex items-center justify-around gap-1 px-4">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  height: isPlaying ? [10, Math.random() * 60 + 20, 10] : 10,
                  opacity: isPlaying ? [1, 0.5, 1] : 0.3
                }}
                transition={{ duration: 0.2, repeat: Infinity }}
                className="w-2 bg-magenta"
              />
            ))}
          </div>
          <div className="z-10 bg-black/80 px-4 py-2 text-center border-t border-b border-magenta">
            <h3 className="text-xs glitch-text" data-text={currentTrack.title}>{currentTrack.title}</h3>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
           {/* Progress bar */}
           <div className="w-full h-2 bg-cyan/10 border border-cyan/20 relative">
             <motion.div 
               className="h-full bg-cyan shadow-[0_0_10px_#00ffff]"
               style={{ width: `${progress}%` }}
             />
           </div>

           <div className="flex items-center justify-between">
             <button onClick={prevTrack} className="p-2 border border-cyan/30 hover:border-cyan text-cyan transition-all">
               <Rewind className="w-4 h-4" />
             </button>
             <button 
               onClick={togglePlay} 
               className="px-6 py-2 border-2 border-magenta text-magenta font-pixel text-[10px] hover:bg-magenta hover:text-black transition-all"
             >
               {isPlaying ? "HALT()" : "PLAY()"}
             </button>
             <button onClick={nextTrack} className="p-2 border border-cyan/30 hover:border-cyan text-cyan transition-all">
               <FastForward className="w-4 h-4" />
             </button>
           </div>
        </div>
      </div>
      <audio ref={audioRef} src={currentTrack.url} />
    </div>
  );
}
