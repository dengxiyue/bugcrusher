
import React, { useState, useEffect, useRef } from 'react';
import { audio } from '../services/audioService';

export enum Tool {
  HAMMER = 'HAMMER',
  FLAME = 'FLAME',
  CONSOLE = 'CONSOLE',
  DELETE = 'DELETE'
}

export interface Bug {
  id: string;
  type: 'BUG' | 'TICKET' | 'MEETING';
  x: number;
  y: number;
  rotation: number;
  label: string;
  points: number;
}

interface WorkplaceProps {
  onScoreUpdate: (points: number) => void;
  activeTool: Tool;
}

const Workplace: React.FC<WorkplaceProps> = ({ onScoreUpdate, activeTool }) => {
  const [items, setItems] = useState<Bug[]>([]);
  const [managerQuote, setManagerQuote] = useState("Let's touch base on this later.");
  const containerRef = useRef<HTMLDivElement>(null);

  const managerQuotes = [
    "Let's touch base on this later.",
    "Can we make it pop more?",
    "Is this responsive on IE6?",
    "Great work on the pixel-perfect alignment!",
    "Have you considered using a framework?",
    "The stakeholders are asking for more animations.",
    "Let's schedule a follow-up meeting.",
    "Can you add some more comments to the code?",
    "The color scheme needs to be more corporate.",
    "Make sure it's mobile-first!"
  ];

  const spawnItem = () => {
    const types: ('BUG' | 'TICKET' | 'MEETING')[] = ['BUG', 'TICKET', 'MEETING'];
    const type = types[Math.floor(Math.random() * types.length)];
    const labels = {
      BUG: ['undefined is not a function', 'NullPointer', 'CSS Alignment', 'Memory Leak', 'Race Condition'],
      TICKET: ['JIRA-404', 'Urgent Fix', 'SEO Polish', 'Redesign v4', 'Legacy Migration'],
      MEETING: ['Standup', 'Sync', 'Retrospective', 'Post-mortem', 'Town Hall']
    };

    const newItem: Bug = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 15,
      rotation: Math.random() * 30 - 15,
      label: labels[type][Math.floor(Math.random() * labels[type].length)],
      points: type === 'BUG' ? 10 : type === 'TICKET' ? 25 : 50
    };

    setItems(prev => [...prev.slice(-15), newItem]);
  };

  useEffect(() => {
    const interval = setInterval(spawnItem, 1500);
    const roastInterval = setInterval(() => {
      const randomQuote = managerQuotes[Math.floor(Math.random() * managerQuotes.length)];
      setManagerQuote(randomQuote);
      audio.playRoast();
    }, 8000);

    return () => {
      clearInterval(interval);
      clearInterval(roastInterval);
    };
  }, []);

  const handleClick = (id: string, points: number) => {
    setItems(prev => prev.filter(item => item.id !== id));
    onScoreUpdate(points);
    
    // Play sound based on active tool
    switch (activeTool) {
      case Tool.HAMMER: audio.playHammer(); break;
      case Tool.FLAME: audio.playBurn(); break;
      case Tool.CONSOLE: audio.playBomb(); break;
      case Tool.DELETE: audio.playDelete(); break;
    }
    
    if (containerRef.current) {
      containerRef.current.classList.add('shake');
      setTimeout(() => containerRef.current?.classList.remove('shake'), 500);
    }
  };

  const getStyleForTool = () => {
    switch (activeTool) {
      case Tool.HAMMER: return 'cursor-[url(https://img.icons8.com/emoji/48/000000/hammer-emoji.png),_pointer]';
      case Tool.FLAME: return 'cursor-[url(https://img.icons8.com/emoji/48/000000/fire-emoji.png),_pointer]';
      case Tool.CONSOLE: return 'cursor-[url(https://img.icons8.com/emoji/48/000000/bomb-emoji.png),_pointer]';
      case Tool.DELETE: return 'cursor-[url(https://img.icons8.com/emoji/48/000000/cross-mark-emoji.png),_pointer]';
      default: return 'cursor-crosshair';
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden bg-slate-900 border-4 border-slate-800 rounded-3xl shadow-inner transition-all duration-300 ${getStyleForTool()}`}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      
      <div className="absolute top-8 right-8 max-w-xs bg-white text-slate-900 p-4 rounded-2xl rounded-tr-none shadow-xl floating z-10 transition-all duration-500">
        <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">PM says:</div>
        <p className="italic font-medium">"{managerQuote}"</p>
      </div>

      {items.map((item) => (
        <div
          key={item.id}
          onClick={() => handleClick(item.id, item.points)}
          style={{ 
            left: `${item.x}%`, 
            top: `${item.y}%`,
            transform: `rotate(${item.rotation}deg)`
          }}
          className={`absolute p-4 rounded-lg border-2 shadow-lg transition-all hover:scale-110 active:scale-95 select-none animate-in fade-in zoom-in duration-300 cursor-inherit ${
            item.type === 'BUG' ? 'bg-red-900/40 border-red-500 text-red-200' :
            item.type === 'TICKET' ? 'bg-yellow-900/40 border-yellow-500 text-yellow-200' :
            'bg-purple-900/40 border-purple-500 text-purple-200'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">
              {item.type === 'BUG' ? '🐛' : item.type === 'TICKET' ? '🎫' : '📅'}
            </span>
            <span className="font-bold text-sm whitespace-nowrap">{item.label}</span>
          </div>
        </div>
      ))}

      <div className="absolute bottom-0 left-0 right-0 bg-slate-800 p-2 flex items-center gap-2 text-[10px] text-slate-500 font-mono">
        <span className="bg-green-500/20 text-green-400 px-1 rounded">200 OK</span>
        <span>GET /api/v1/user/stress-level</span>
        <span className="ml-auto opacity-50">v1.2.4-hotfix</span>
      </div>
    </div>
  );
};

export default Workplace;
