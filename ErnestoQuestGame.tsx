import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Diamond, 
  Brain, 
  Users, 
  ChevronRight, 
  RotateCcw, 
  ArrowLeft,
  Search,
  Zap,
  Star,
  Trophy,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles
} from 'lucide-react';
import { ERNESTO_DATA, ErnestoChallenge } from './ernestoData';

interface ErnestoQuestGameProps {
  onBack: () => void;
}

export default function ErnestoQuestGame({ onBack }: ErnestoQuestGameProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'result'>('intro');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [rank, setRank] = useState('Սկսնակ');

  const currentChallenge = ERNESTO_DATA[currentIdx];

  const handleStart = () => setGameState('playing');

  const handleChoice = (val: string, isCorrect: boolean) => {
    if (isSubmitted) return;
    setSelectedOption(val);
    setIsSubmitted(true);
    if (isCorrect) setScore(s => s + 1);
  };

  const handleNext = () => {
    if (currentIdx < ERNESTO_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setIsSubmitted(false);
      setSelectedOption(null);
    } else {
      setGameState('result');
    }
  };

  useEffect(() => {
    const percentage = (score / ERNESTO_DATA.length) * 100;
    if (percentage === 100) setRank('Լեգենդար');
    else if (percentage >= 80) setRank('Փորձառու');
    else if (percentage >= 50) setRank('Միջին');
    else setRank('Սկսնակ');
  }, [score]);

  const resetGame = () => {
    setCurrentIdx(0);
    setScore(0);
    setGameState('intro');
    setIsSubmitted(false);
    setSelectedOption(null);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-cyan-500/30 overflow-x-hidden font-sans">
      {/* Neon Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-500/10 rounded-full blur-[150px] animate-pulse" />
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 text-center space-y-12"
          >
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="space-y-6"
            >
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-cyan-500 blur-2xl opacity-20 animate-pulse" />
                <div className="relative p-6 bg-slate-900 border border-cyan-500/30 rounded-[2rem] shadow-2xl">
                   <Cpu className="w-20 h-20 text-cyan-400" />
                </div>
              </div>
              
              <div className="space-y-2">
                <h1 className="text-5xl sm:text-8xl font-black tracking-tighter uppercase italic bg-gradient-to-br from-white via-cyan-200 to-slate-500 bg-clip-text text-transparent">
                  Էռնեստոյի<br/>
                  <span className="text-cyan-400">Ոդիսականը</span>
                </h1>
                <p className="text-slate-500 font-bold tracking-[0.6em] uppercase text-[10px] sm:text-xs">
                  The Mastery of Saber & Conocer
                </p>
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-4 max-w-xl w-full">
               <div className="p-6 bg-slate-900/50 border border-white/5 rounded-3xl backdrop-blur-md">
                  <Brain className="w-6 h-6 text-cyan-400 mb-2" />
                  <h4 className="font-black uppercase text-xs tracking-widest mb-1">Saber</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">Facts, info, and skills. Knowing how to do things.</p>
               </div>
               <div className="p-6 bg-slate-900/50 border border-white/5 rounded-3xl backdrop-blur-md">
                  <Users className="w-6 h-6 text-purple-400 mb-2" />
                  <h4 className="font-black uppercase text-xs tracking-widest mb-1">Conocer</h4>
                  <p className="text-[10px] text-slate-500 leading-relaxed italic">People, places, and things. Being familiar with.</p>
               </div>
            </div>

            <button 
              onClick={handleStart}
              className="group relative px-16 py-8 bg-cyan-500 text-black font-black uppercase tracking-[0.2em] rounded-full overflow-hidden hover:scale-105 active:scale-95 transition-all shadow-[0_0_50px_rgba(6,182,212,0.4)]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Մուտք Ոդիսական <ChevronRight />
              </span>
              <div className="absolute inset-0 bg-white translate-x-[100%] group-hover:translate-x-0 transition-transform duration-500" />
            </button>

            <button onClick={onBack} className="text-slate-600 font-black uppercase text-[10px] tracking-widest hover:text-cyan-400 transition-colors">
               Վերադառնալ Մենյու
            </button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div 
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="relative z-10 max-w-7xl mx-auto px-4 py-8 sm:py-20 flex flex-col min-h-screen"
          >
            {/* Custom Progress Bar */}
            <div className="mb-12 space-y-4">
               <div className="flex justify-between items-end">
                  <div className="space-y-1">
                     <p className="text-cyan-400 font-black uppercase text-[10px] tracking-widest">Էտապ {currentIdx + 1} / {ERNESTO_DATA.length}</p>
                     <h3 className="text-2xl sm:text-4xl font-black uppercase italic tracking-tighter">{currentChallenge.situation}</h3>
                  </div>
                  <div className="text-right">
                     <p className="text-slate-500 font-black uppercase text-[10px] tracking-widest">Միավորներ</p>
                     <p className="text-2xl font-black text-white">{score}</p>
                  </div>
               </div>
               <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentIdx + 1) / ERNESTO_DATA.length) * 100}%` }}
                    className="h-full bg-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.5)]"
                  />
               </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 flex-1 items-start">
               {/* Context View */}
               <motion.div 
                 key={currentIdx}
                 initial={{ x: -50, opacity: 0 }}
                 animate={{ x: 0, opacity: 1 }}
                 className="space-y-8"
               >
                  <div className="p-8 sm:p-12 bg-slate-900/50 border border-white/5 rounded-[3rem] backdrop-blur-xl relative overflow-hidden group">
                     {/* Decorative Grids */}
                     <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                     
                     <div className="relative z-10 space-y-8">
                        <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 inline-block rounded-2xl">
                           <Layers className="w-8 h-8 text-cyan-400" />
                        </div>
                        <div className="space-y-4">
                           <p className="text-orange-400 font-bold text-lg sm:text-2xl leading-relaxed italic">
                             «{currentChallenge.context}»
                           </p>
                           <h2 className="text-2xl sm:text-5xl font-black text-white tracking-tighter leading-tight uppercase italic">
                             {currentChallenge.question}
                           </h2>
                        </div>
                     </div>
                  </div>

                  <div className="flex gap-4">
                     <div className="flex-1 p-6 bg-slate-900/30 border border-white/5 rounded-3xl flex items-center gap-4">
                        <div className="p-3 bg-purple-500/20 rounded-xl">
                           <Zap className="w-5 h-5 text-purple-400" />
                        </div>
                        <p className="text-[10px] sm:text-xs text-slate-500 font-bold leading-tight uppercase tracking-wider">
                           Ընտրիր ճիշտ բայը՝ Saber թե Conocer
                        </p>
                     </div>
                  </div>
               </motion.div>

               {/* Interaction View */}
               <div className="space-y-6">
                  {currentChallenge.options.map((opt) => (
                    <motion.button
                      key={opt.value}
                      disabled={isSubmitted}
                      whileHover={!isSubmitted ? { x: 10, scale: 1.02 } : {}}
                      onClick={() => handleChoice(opt.value, opt.correct)}
                      className={`w-full p-8 sm:p-12 rounded-[2.5rem] border-2 text-left transition-all relative overflow-hidden ${
                        isSubmitted
                          ? opt.correct
                            ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                            : opt.value === selectedOption
                            ? 'bg-rose-500/20 border-rose-500 text-rose-400'
                            : 'bg-slate-900 border-white/5 text-slate-500 opacity-50'
                          : 'bg-slate-900/50 border-white/10 hover:border-cyan-500 group text-white'
                      }`}
                    >
                       <div className="relative z-10 flex justify-between items-center">
                          <span className="text-xl sm:text-3xl font-black italic uppercase tracking-tighter">
                            {opt.text}
                          </span>
                          {isSubmitted && opt.correct && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                               <ShieldCheck className="w-8 h-8" />
                            </motion.div>
                          )}
                       </div>
                       {!isSubmitted && (
                         <div className="absolute inset-y-0 left-0 w-2 bg-transparent group-hover:bg-cyan-500 transition-all" />
                       )}
                    </motion.button>
                  ))}

                  <AnimatePresence>
                    {isSubmitted && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-8 sm:p-12 bg-cyan-900/10 border border-cyan-500/20 rounded-[3rem] space-y-6 backdrop-blur-md"
                      >
                         <div className="flex items-center gap-3 text-cyan-400 mb-2">
                            <Sparkles className="w-5 h-5" />
                            <span className="font-black uppercase text-xs tracking-widest">Էռնեստոյի Պարզաբանումը</span>
                         </div>
                         <p className="text-lg sm:text-xl text-slate-300 font-medium italic">
                           {currentChallenge.explanation}
                         </p>
                         <button 
                           onClick={handleNext}
                           className="w-full py-6 bg-white text-black rounded-2xl font-black uppercase tracking-[0.2em] hover:bg-cyan-100 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
                         >
                            Հաջորդը <ChevronRight />
                         </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>
            </div>
          </motion.div>
        )}

        {gameState === 'result' && (
          <motion.div 
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 min-h-screen flex items-center justify-center p-6 text-center"
          >
            <div className="max-w-2xl w-full bg-slate-900 rounded-[4rem] p-12 sm:p-24 border border-white/5 space-y-12 shadow-2xl relative overflow-hidden backdrop-blur-2xl">
               <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
               
               <div className="space-y-6">
                 <div className="relative inline-block">
                    <Trophy className="w-24 h-24 text-cyan-400 mx-auto drop-shadow-[0_0_30px_rgba(6,182,212,0.5)]" />
                 </div>
                 <div className="space-y-2">
                    <h2 className="text-4xl sm:text-6xl font-black uppercase italic tracking-tighter">Ոդիսականն Ավարտվեց</h2>
                    <p className="text-cyan-500 font-bold uppercase tracking-[0.4em] text-xs">Քո մակարդակը՝ {rank}</p>
                 </div>
               </div>
               
               <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950/50 p-8 rounded-3xl border border-white/5">
                     <p className="text-5xl font-black text-white">{score}</p>
                     <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">Ճիշտ</p>
                  </div>
                  <div className="bg-slate-950/50 p-8 rounded-3xl border border-white/5">
                     <p className="text-5xl font-black text-cyan-500">{Math.round((score / ERNESTO_DATA.length) * 100)}%</p>
                     <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest mt-2">Ճշտություն</p>
                  </div>
               </div>

               <div className="flex flex-col gap-4">
                  <button 
                    onClick={resetGame}
                    className="bg-cyan-500 text-black py-6 rounded-3xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-[0_0_30px_rgba(6,182,212,0.3)] flex items-center justify-center gap-3"
                  >
                     <RotateCcw /> ԿՐԿՆԵԼ ՈԴԻՍԱԿԱՆԸ
                  </button>
                  <button 
                    onClick={onBack}
                    className="text-slate-500 font-black uppercase text-[10px] tracking-widest pt-4 hover:text-white transition-colors"
                  >
                    ՎԵՐԱԴԱՌՆԱԼ ԳԼԽԱՎՈՐ ՄԵՆՅՈՒ
                  </button>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
