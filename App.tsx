
import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import AppPreview from './components/AppPreview';
import PromptInput from './components/PromptInput';
import { GeneratedApp, GenerationState } from './types';
import { generateAppCode } from './services/geminiService';

const App: React.FC = () => {
  const [apps, setApps] = useState<GeneratedApp[]>([]);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [genState, setGenState] = useState<GenerationState>({ isGenerating: false, error: null });

  // Load from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('apper_planet_apps');
    if (saved) {
      try {
        setApps(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load apps", e);
      }
    }
  }, []);

  // Save to LocalStorage
  useEffect(() => {
    localStorage.setItem('apper_planet_apps', JSON.stringify(apps));
  }, [apps]);

  const currentApp = apps.find(a => a.id === selectedAppId);

  const handleGenerate = async (prompt: string) => {
    setGenState({ isGenerating: true, error: null });
    try {
      const isModification = !!currentApp;
      const result = await generateAppCode(prompt, currentApp?.htmlCode);
      
      const newApp: GeneratedApp = {
        id: isModification ? currentApp.id : crypto.randomUUID(),
        title: result.title,
        prompt: prompt,
        htmlCode: result.htmlCode,
        createdAt: isModification ? currentApp.createdAt : Date.now(),
        published: isModification ? currentApp.published : false
      };

      if (isModification) {
        setApps(prev => prev.map(a => a.id === currentApp.id ? newApp : a));
      } else {
        setApps(prev => [...prev, newApp]);
        setSelectedAppId(newApp.id);
      }
    } catch (err: any) {
      setGenState(prev => ({ ...prev, error: err.message || "Failed to generate" }));
      alert(err.message);
    } finally {
      setGenState(prev => ({ ...prev, isGenerating: false }));
    }
  };

  const handleDownload = () => {
    if (!currentApp) return;
    const blob = new Blob([currentApp.htmlCode], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentApp.title.toLowerCase().replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePublish = () => {
    if (!currentApp) return;
    setApps(prev => prev.map(a => a.id === currentApp.id ? { ...a, published: true } : a));
    // Simulate publishing on Planet
    alert(`Success! "${currentApp.title}" is now published on Planet.\n\nSimulated Planet Link: https://planet.apper.io/apps/${currentApp.id}`);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Delete this app from Planet?")) {
      setApps(prev => prev.filter(a => a.id !== id));
      if (selectedAppId === id) setSelectedAppId(null);
    }
  };

  const handleNewApp = () => {
    setSelectedAppId(null);
  };

  return (
    <div className="flex h-screen w-full font-sans antialiased text-slate-200">
      <Sidebar 
        apps={apps} 
        selectedAppId={selectedAppId} 
        onSelectApp={setSelectedAppId} 
        onNewApp={handleNewApp}
        onDeleteApp={handleDelete}
      />

      <main className="flex-1 flex flex-col relative overflow-hidden bg-slate-950">
        {/* Toolbar */}
        <div className="h-16 bg-slate-900/50 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 shrink-0">
          <div className="flex items-center gap-4">
            {currentApp ? (
              <>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  {currentApp.title}
                  {currentApp.published && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">Published</span>
                  )}
                </h2>
              </>
            ) : (
              <h2 className="text-lg font-medium text-slate-400">Welcome to Apper</h2>
            )}
          </div>

          {currentApp && (
            <div className="flex items-center gap-3">
              <button 
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-all"
              >
                <i className="fas fa-download text-xs"></i>
                Download
              </button>
              <button 
                onClick={handlePublish}
                disabled={currentApp.published}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all shadow-lg ${
                  currentApp.published 
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20 active:scale-95'
                }`}
              >
                <i className="fas fa-globe-americas text-xs"></i>
                {currentApp.published ? 'Published' : 'Publish on Planet'}
              </button>
            </div>
          )}
        </div>

        {/* Workspace */}
        <AppPreview 
          htmlCode={currentApp?.htmlCode || ''} 
          title={currentApp?.title || 'Preview'} 
        />

        {/* Input Layer */}
        <PromptInput 
          onGenerate={handleGenerate} 
          isGenerating={genState.isGenerating}
          isEditing={!!currentApp}
        />

        {/* Initial Empty State Overlay */}
        {!currentApp && !genState.isGenerating && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center p-12 text-center">
            <div className="max-w-lg mb-48">
              <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest mb-6 border border-indigo-500/20">
                The App Economy, Free Forever
              </div>
              <h1 className="text-5xl font-extrabold text-white mb-6 leading-tight tracking-tight">
                Create Apps at the <span className="text-indigo-500">Speed of Thought.</span>
              </h1>
              <p className="text-slate-400 text-lg">
                No login, no complex setup. Just tell Apper what you want to build and publish it to the Planet in seconds.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
