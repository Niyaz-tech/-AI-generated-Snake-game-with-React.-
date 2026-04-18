/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState } from "react";
import MusicPlayer from "./components/MusicPlayer";
import SnakeGame from "./components/SnakeGame";

export default function App() {
  const [currentScore, setCurrentScore] = useState(0);

  return (
    <main className="min-h-screen relative flex items-center justify-center p-4 md:p-8 overflow-hidden screen-tear">
      <div className="noise-overlay" />
      
      {/* Background elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-[8rem] font-black glitch-text opacity-10 select-none" data-text="ERROR">ERROR</div>
        <div className="absolute bottom-10 right-10 text-[6rem] font-black glitch-text opacity-10 select-none" data-text="0XFF">0XFF</div>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start z-10 relative">
        
        {/* Left Section: System Status */}
        <div className="lg:col-span-3 flex flex-col gap-8 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl md:text-6xl text-magenta glitch-text mb-4" data-text="VOID.EXE">VOID.EXE</h1>
            <div className="glitch-border p-4 bg-black/80 backdrop-blur-sm">
              <p className="font-mono text-[10px] text-cyan leading-tight">
                [SYSTEM_LOG]: INITIALIZING GRID INTERFACE...<br/>
                [STATUS]: UNSTABLE<br/>
                [THREAT_LEVEL]: CRITICAL
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="glitch-border p-3 bg-black">
              <h3 className="text-[10px] text-magenta mb-1">DATA_HARVEST</h3>
              <div className="text-xl font-bold">{currentScore.toString().padStart(4, '0')}</div>
            </div>
            <div className="glitch-border p-3 bg-black">
              <h3 className="text-[10px] text-magenta mb-1">OS_REVISION</h3>
              <div className="text-xl font-bold">ALPHA-9</div>
            </div>
          </div>
        </div>

        {/* Center Section: Main Game */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 border border-magenta opacity-20 animate-pulse pointer-events-none" />
            <SnakeGame onScoreChange={setCurrentScore} />
          </motion.div>
        </div>

        {/* Right Section: Audio Control */}
        <div className="lg:col-span-3 order-3">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <MusicPlayer />
            
            <div className="glitch-border p-4 bg-black text-[9px] font-mono text-cyan/60 uppercase leading-relaxed">
              &gt; AUDIO STREAMS SYNCHRONIZED<br/>
              &gt; ANALYZING WAVEFORMS...<br/>
              &gt; SIGNAL FRAGMENTATION: 12.4%
            </div>
          </motion.div>
        </div>

      </div>

      {/* Static Bars */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-magenta/30 z-50 animate-bounce" />
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-cyan/30 z-50 animate-bounce delay-75" />
    </main>
  );
}
