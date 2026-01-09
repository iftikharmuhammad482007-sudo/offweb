
import React from 'react';
import { GeneratedApp } from '../types';

interface SidebarProps {
  apps: GeneratedApp[];
  selectedAppId: string | null;
  onSelectApp: (id: string) => void;
  onNewApp: () => void;
  onDeleteApp: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ apps, selectedAppId, onSelectApp, onNewApp, onDeleteApp }) => {
  return (
    <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-full overflow-hidden shrink-0">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fas fa-rocket text-white text-xl"></i>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Apper</h1>
        </div>
        
        <button 
          onClick={onNewApp}
          className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/10 active:scale-95"
        >
          <i className="fas fa-plus"></i>
          New App
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 space-y-2">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-2 mb-2">Your Planet Apps</p>
        {apps.length === 0 ? (
          <div className="px-2 py-8 text-center">
            <p className="text-sm text-slate-600">No apps yet. Create your first one!</p>
          </div>
        ) : (
          apps.sort((a, b) => b.createdAt - a.createdAt).map(app => (
            <div 
              key={app.id}
              className={`group flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${
                selectedAppId === app.id ? 'bg-slate-800 text-white ring-1 ring-slate-700' : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
              onClick={() => onSelectApp(app.id)}
            >
              <div className="flex items-center gap-3 overflow-hidden">
                <i className={`fas ${app.published ? 'fa-globe-americas text-emerald-400' : 'fa-file-code'} text-sm shrink-0`}></i>
                <span className="truncate text-sm font-medium">{app.title}</span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteApp(app.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1.5 hover:text-red-400 transition-opacity"
              >
                <i className="fas fa-trash-alt text-xs"></i>
              </button>
            </div>
          ))
        )}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-900/50">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-slate-300">
            ?
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-medium text-slate-300">Guest Planet</span>
            <span className="text-[10px] text-slate-500">No Login Required</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
