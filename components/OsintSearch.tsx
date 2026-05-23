import React, { useState } from 'react';
import { performOsintSearch } from '../services/geminiService';

const OsintSearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; grounding: any[] } | null>(null);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const data = await performOsintSearch(query);
      setResult(data);
    } catch (err) {
      setError('Search failed. Please try again or check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
        
        <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          Deep Public Record Search
        </h2>
        <p className="text-slate-400 text-sm mb-6">
          Search for phone numbers, emails, or usernames against public scam databases, business registries, and open web sources. 
          <br/>
          <span className="text-yellow-500/80 text-xs mt-1 block">Note: Accesses only legal, publicly available information (OSINT). Does not access private encrypted data.</span>
        </p>

        <form onSubmit={handleSearch} className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Name, Phone Number, Email, or Username..."
            className="w-full bg-slate-950 border border-slate-700 rounded-lg py-4 pl-4 pr-32 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-500 text-white px-6 rounded-md font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Scanning
              </>
            ) : (
              'Search'
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg text-sm">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h3 className="text-lg font-semibold text-blue-300 mb-4 border-b border-slate-700 pb-2">Intelligence Summary</h3>
            <div className="prose prose-invert prose-sm max-w-none">
                <p className="whitespace-pre-line leading-relaxed text-slate-300">
                    {result.text}
                </p>
            </div>
          </div>

          {result.grounding && result.grounding.length > 0 && (
             <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Verified Sources</h3>
                <div className="grid gap-3 sm:grid-cols-2">
                    {result.grounding.map((chunk, idx) => {
                         // Extract URL from chunk if available (Gemini structure varies, handling generic chunk access)
                         // Usually chunk.web.uri or similar.
                         const uri = chunk.web?.uri;
                         const title = chunk.web?.title;
                         if (!uri) return null;

                         return (
                            <a 
                                key={idx} 
                                href={uri} 
                                target="_blank" 
                                rel="noreferrer"
                                className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50 hover:bg-slate-700 transition-colors border border-slate-700/50 hover:border-blue-500/30 group"
                            >
                                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center flex-shrink-0 text-slate-500 group-hover:text-blue-400">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                    </svg>
                                </div>
                                <div className="overflow-hidden">
                                    <h4 className="text-sm font-medium text-blue-400 truncate group-hover:text-blue-300">{title || 'Source Link'}</h4>
                                    <p className="text-xs text-slate-500 truncate">{uri}</p>
                                </div>
                            </a>
                         )
                    })}
                </div>
             </div>
          )}
        </div>
      )}
    </div>
  );
};

export default OsintSearch;