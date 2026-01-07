import React, { useState, useEffect } from 'react';
import ToolBelt from './components/ToolBelt';
import Workplace, { Tool } from './components/Workplace';
import { audio } from './services/audioService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export enum GameState {
  LOBBY = 'LOBBY',
  PLAYING = 'PLAYING',
  REVIEW = 'REVIEW'
}

export interface PerformanceReview {
  rating: string;
  comment: string;
  bugsFixed: number;
  stressLevel: number;
}

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.LOBBY);
  const [score, setScore] = useState(0);
  const [bugsFixed, setBugsFixed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeTool, setActiveTool] = useState<Tool>(Tool.HAMMER);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let timer: number;
    if (gameState === GameState.PLAYING && timeLeft > 0) {
      timer = window.setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameState === GameState.PLAYING) {
      endGame();
    }
    return () => clearInterval(timer);
  }, [gameState, timeLeft]);

  const startGame = () => {
    audio.playStart();
    setScore(0);
    setBugsFixed(0);
    setTimeLeft(30);
    setGameState(GameState.PLAYING);
  };

  const generateStaticReview = (bugsFixed: number): PerformanceReview => {
    const ratings = [
      'Exceeds Expectations',
      'Meets Expectations',
      'Needs Improvement',
      'Outstanding Performance',
      'Satisfactory'
    ];

    const comments = [
      "Your dedication to clicking things rapidly has not gone unnoticed. Keep up the good work!",
      "While your bug-smashing skills are impressive, we encourage more thoughtful code review practices.",
      "Your productivity metrics show promise. Remember, quality over quantity in development.",
      "Exceptional work on the bug crushing front. Your manager is very impressed with your tool usage.",
      "Solid performance this quarter. Let's focus on writing actual code next time."
    ];

    const ratingIndex = Math.min(Math.floor(bugsFixed / 3), ratings.length - 1);
    const commentIndex = Math.min(Math.floor(bugsFixed / 2), comments.length - 1);

    return {
      rating: ratings[ratingIndex],
      comment: comments[commentIndex],
      bugsFixed,
      stressLevel: Math.max(0, 100 - (bugsFixed * 2))
    };
  };

  const endGame = () => {
    audio.playReview();
    setGameState(GameState.REVIEW);
  };

  const handleScoreUpdate = (points: number) => {
    setScore(prev => prev + points);
    setBugsFixed(prev => prev + 1);
  };

  const handleToolSelect = (tool: Tool) => {
    audio.playSelect();
    setActiveTool(tool);
  };

  const toggleMute = () => {
    const muted = audio.toggleMute();
    setIsMuted(muted);
  };

  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center p-4 md:p-8">
      {/* Header Info */}
      <div className="w-full max-w-6xl flex justify-between items-end mb-6">
        <div className="flex items-start gap-4">
          <div>
            <h1 className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              FRONTEND RAGE
            </h1>
            <p className="text-slate-400 text-sm font-mono mt-1">Stress Relief Simulator v1.0.1</p>
          </div>
          <button
            onClick={toggleMute}
            className="mt-2 p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors text-xl"
            title={isMuted ? "Unmute" : "Mute"}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
        </div>

        {gameState === GameState.PLAYING && (
          <div className="flex gap-8 font-mono">
            <div className="text-right">
              <div className="text-slate-500 text-xs uppercase tracking-widest">Efficiency</div>
              <div className="text-2xl font-bold text-blue-400">{score}pts</div>
            </div>
            <div className="text-right">
              <div className="text-slate-500 text-xs uppercase tracking-widest">Time Remaining</div>
              <div className={`text-2xl font-bold ${timeLeft < 10 ? 'text-red-500 animate-pulse' : 'text-slate-200'}`}>
                {timeLeft}s
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 w-full max-w-6xl relative">
        {gameState === GameState.LOBBY && (
          <div className="h-full flex flex-col items-center justify-center bg-slate-800/50 rounded-3xl border-2 border-slate-700/50 backdrop-blur-sm p-12 text-center">
            <div className="text-7xl mb-6 floating">⌨️💥</div>
            <h2 className="text-3xl font-bold mb-4">Ready for your Performance Review?</h2>
            <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
              Clean up the codebase by smashing bugs, ignoring tickets, and burning legacy components.
              The faster you work, the less likely your manager will notice you're actually just clicking things.
            </p>
            <button
              onClick={startGame}
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 px-12 rounded-2xl text-xl transition-all hover:scale-105 active:scale-95 shadow-xl shadow-blue-500/20"
            >
              Start Your Shift
            </button>
          </div>
        )}

        {gameState === GameState.PLAYING && (
          <>
            <Workplace onScoreUpdate={handleScoreUpdate} activeTool={activeTool} />
            <ToolBelt activeTool={activeTool} onSelect={handleToolSelect} />
          </>
        )}

        {gameState === GameState.REVIEW && (() => {
          const review = generateStaticReview(bugsFixed);
          return (
            <div className="h-full overflow-y-auto bg-slate-800/80 rounded-3xl border-2 border-slate-700 backdrop-blur-md p-8 md:p-12 shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-8 animate-in slide-in-from-left duration-500">
                  <div>
                    <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400 mb-2">Internal Performance Memo</h2>
                    <h3 className="text-4xl font-black">{review.rating}</h3>
                  </div>

                  <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700 italic text-lg leading-relaxed text-slate-300">
                    "{review.comment}"
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-700/30 p-4 rounded-xl">
                      <div className="text-slate-500 text-xs mb-1 uppercase">Bugs Squashed</div>
                      <div className="text-3xl font-bold">{review.bugsFixed}</div>
                    </div>
                    <div className="bg-slate-700/30 p-4 rounded-xl">
                      <div className="text-slate-500 text-xs mb-1 uppercase">Stress Level</div>
                      <div className={`text-3xl font-bold ${review.stressLevel > 70 ? 'text-red-400' : 'text-green-400'}`}>
                        {review.stressLevel}%
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={startGame}
                    className="w-full bg-slate-200 hover:bg-white text-slate-900 font-bold py-4 rounded-xl transition-all"
                  >
                    Request Another Shift
                  </button>
                </div>

                <div className="space-y-6 animate-in slide-in-from-right duration-500">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500">Contribution Analytics</h4>
                  <div className="h-64 bg-slate-900/40 rounded-2xl p-4 border border-slate-700">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: 'Fixed', val: bugsFixed },
                        { name: 'Ignored', val: Math.floor(bugsFixed * 0.4) },
                        { name: 'Coffee', val: 12 },
                        { name: 'Rage', val: 100 }
                      ]}>
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
                          cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        />
                        <Bar dataKey="val" radius={[4, 4, 0, 0]}>
                          { [0, 1, 2, 3].map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === 0 ? '#60a5fa' : index === 3 ? '#f87171' : '#475569'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl">
                    <p className="text-xs text-blue-300 font-mono">
                      System Note: Performance metrics calculated based on tool usage patterns. High activity levels may indicate either productivity or frustration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}
      </div>

      <div className="w-full max-w-6xl mt-6 flex justify-between items-center text-[10px] text-slate-600 font-mono border-t border-slate-800 pt-4">
        <div className="flex gap-4">
          <span>ENV: PRODUCTION</span>
          <span>REGION: REDMOND-1</span>
          <span>AUTH: JWT_BYPASS_MODE</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>SERVER CONNECTED</span>
        </div>
      </div>
    </div>
  );
};

export default App;
