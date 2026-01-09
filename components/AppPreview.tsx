
import React from 'react';

interface AppPreviewProps {
  htmlCode: string;
  title: string;
}

const AppPreview: React.FC<AppPreviewProps> = ({ htmlCode, title }) => {
  if (!htmlCode) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-500 bg-slate-950 p-12 text-center">
        <div className="w-24 h-24 mb-6 relative">
          <div className="absolute inset-0 bg-indigo-500/10 rounded-full animate-ping"></div>
          <div className="relative z-10 w-full h-full bg-slate-900 rounded-full flex items-center justify-center border border-slate-800">
            <i className="fas fa-code text-4xl text-indigo-400"></i>
          </div>
        </div>
        <h2 className="text-2xl font-semibold text-slate-200 mb-2">Ready to Preview</h2>
        <p className="max-w-md">Your generated app will appear here instantly. Describe what you want to build below.</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-950 overflow-hidden relative">
      <div className="h-12 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
          </div>
          <span className="text-xs font-medium text-slate-400 font-mono tracking-tight">{title}.html</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Live Preview</div>
        </div>
      </div>
      <div className="flex-1 bg-white relative">
        <iframe 
          title={title}
          srcDoc={htmlCode}
          className="w-full h-full border-none"
          sandbox="allow-scripts allow-modals allow-forms allow-popups allow-downloads allow-presentation"
          allow="camera; microphone; geolocation"
        />
      </div>
    </div>
  );
};

export default AppPreview;
