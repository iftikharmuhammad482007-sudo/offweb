
import React, { useState } from 'react';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isGenerating: boolean;
  isEditing: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onGenerate, isGenerating, isEditing }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onGenerate(prompt.trim());
      setPrompt('');
    }
  };

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6">
      <form 
        onSubmit={handleSubmit}
        className="bg-slate-900/90 backdrop-blur-xl border border-slate-700 p-2 rounded-2xl shadow-2xl flex items-center gap-2 ring-1 ring-white/5"
      >
        <div className="pl-4 pr-2 text-indigo-400">
          <i className={`fas ${isEditing ? 'fa-wand-sparkles' : 'fa-terminal'}`}></i>
        </div>
        <input 
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={isEditing ? "Modify your app... (e.g. 'Make the buttons red')" : "What app should I build on Planet? (e.g. 'A futuristic weather app')"}
          className="flex-1 bg-transparent border-none outline-none text-slate-200 placeholder-slate-500 text-sm py-3"
          disabled={isGenerating}
        />
        <button 
          type="submit"
          disabled={!prompt.trim() || isGenerating}
          className={`h-10 px-6 rounded-xl font-medium transition-all flex items-center gap-2 ${
            isGenerating 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-95'
          }`}
        >
          {isGenerating ? (
            <>
              <i className="fas fa-spinner animate-spin"></i>
              Building...
            </>
          ) : (
            <>
              <span>{isEditing ? 'Apply' : 'Create'}</span>
              <i className="fas fa-arrow-right text-xs"></i>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default PromptInput;
