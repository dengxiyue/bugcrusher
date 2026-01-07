
import React from 'react';
import { Tool } from './Workplace';

interface ToolBeltProps {
  activeTool: Tool;
  onSelect: (tool: Tool) => void;
}

const ToolBelt: React.FC<ToolBeltProps> = ({ activeTool, onSelect }) => {
  const tools = [
    { id: Tool.HAMMER, icon: '🔨', label: 'Refactor Hammer', desc: 'Smash UI elements' },
    { id: Tool.FLAME, icon: '🔥', label: 'Legacy Burner', desc: 'Incinerate old code' },
    { id: Tool.CONSOLE, icon: '💣', label: 'Console Bomb', desc: 'Clear the whole screen' },
    { id: Tool.DELETE, icon: '🗑️', label: 'Git Force Delete', desc: 'Remove tickets instantly' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-800/80 backdrop-blur-md border border-slate-700 p-2 rounded-2xl flex gap-4 shadow-2xl z-50">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onSelect(tool.id)}
          className={`group relative p-4 rounded-xl transition-all duration-200 ${
            activeTool === tool.id 
              ? 'bg-blue-600 scale-110 shadow-lg shadow-blue-500/20' 
              : 'bg-slate-700 hover:bg-slate-600'
          }`}
        >
          <span className="text-3xl">{tool.icon}</span>
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 hidden group-hover:block bg-slate-900 text-xs p-2 rounded border border-slate-700 pointer-events-none">
            <p className="font-bold">{tool.label}</p>
            <p className="text-slate-400">{tool.desc}</p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ToolBelt;
