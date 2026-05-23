import React, { useState } from 'react';
import Navigation from './components/Navigation';
import OsintSearch from './components/OsintSearch';
import IncidentLog from './components/IncidentLog';
import ReportGenerator from './components/ReportGenerator';
import IpTools from './components/IpTools';
import { ViewState, Incident } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [incidents, setIncidents] = useState<Incident[]>([]);

  const renderContent = () => {
    switch (view) {
      case ViewState.SEARCH:
        return <OsintSearch />;
      case ViewState.LOG_INCIDENT:
        return <IncidentLog incidents={incidents} setIncidents={setIncidents} />;
      case ViewState.GENERATE_REPORT:
        return <ReportGenerator incidents={incidents} />;
      case ViewState.IP_TOOLS:
        return <IpTools />;
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
            <div className="text-center py-12">
               <div className="inline-block p-4 rounded-full bg-blue-500/10 mb-6 relative">
                 <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
                 <svg className="w-16 h-16 text-blue-400 relative z-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                 </svg>
               </div>
               <h2 className="text-4xl font-bold text-white mb-4">Take Control of Your Digital Safety</h2>
               <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                 Monitor your digital footprint, document harassment incidents, and generate professional reports for law enforcement.
               </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                <div onClick={() => setView(ViewState.SEARCH)} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-500/10 group">
                    <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">OSINT Search</h3>
                    <p className="text-sm text-slate-400">Scan public databases for scam numbers, compromised accounts, and digital footprints.</p>
                </div>

                <div onClick={() => setView(ViewState.LOG_INCIDENT)} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-500/10 group">
                    <div className="w-12 h-12 bg-pink-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Log Incidents</h3>
                    <p className="text-sm text-slate-400">Securely record stalking, harassment, or fraud attempts with timestamps and evidence.</p>
                </div>

                <div onClick={() => setView(ViewState.GENERATE_REPORT)} className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 cursor-pointer transition-all hover:shadow-lg hover:shadow-blue-500/10 group">
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Legal Reports</h3>
                    <p className="text-sm text-slate-400">Automatically generate formatted complaints for police or legal counsel based on your logs.</p>
                </div>
            </div>

            <div className="mt-12 p-4 border border-yellow-500/20 bg-yellow-500/5 rounded-lg text-xs text-yellow-200/70 max-w-3xl mx-auto text-center">
                <strong>LEGAL DISCLAIMER:</strong> Sentinel uses standard Open Source Intelligence (OSINT) techniques. It does not hack, access private databases, or perform illegal surveillance. Users are responsible for using this tool in compliance with local laws. This tool is intended for defensive safety purposes only.
            </div>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      <Navigation currentView={view} setView={setView} />
      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;