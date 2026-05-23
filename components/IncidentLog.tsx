import React, { useState, useEffect } from 'react';
import { Incident, IncidentType } from '../types';

interface IncidentLogProps {
  incidents: Incident[];
  setIncidents: React.Dispatch<React.SetStateAction<Incident[]>>;
}

const IncidentLog: React.FC<IncidentLogProps> = ({ incidents, setIncidents }) => {
  const [newIncident, setNewIncident] = useState<Partial<Incident>>({
    type: IncidentType.HARASSMENT,
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    description: '',
    evidence: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIncident.description) return;

    const incident: Incident = {
      id: Date.now().toString(),
      date: newIncident.date || '',
      time: newIncident.time || '',
      type: newIncident.type || IncidentType.OTHER,
      description: newIncident.description,
      evidence: newIncident.evidence
    };

    setIncidents(prev => [incident, ...prev]);
    setNewIncident({
        type: IncidentType.HARASSMENT,
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
        description: '',
        evidence: ''
    });
  };

  const deleteIncident = (id: string) => {
    setIncidents(prev => prev.filter(i => i.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-slate-900 border border-slate-700 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Log New Incident</h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Type</label>
              <select
                value={newIncident.type}
                onChange={(e) => setNewIncident({ ...newIncident, type: e.target.value as IncidentType })}
                className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
              >
                {Object.values(IncidentType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Date</label>
                <input
                  type="date"
                  value={newIncident.date}
                  onChange={(e) => setNewIncident({ ...newIncident, date: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Time</label>
                <input
                  type="time"
                  value={newIncident.time}
                  onChange={(e) => setNewIncident({ ...newIncident, time: e.target.value })}
                  className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Description</label>
              <textarea
                value={newIncident.description}
                onChange={(e) => setNewIncident({ ...newIncident, description: e.target.value })}
                placeholder="Describe what happened..."
                rows={4}
                className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1">Evidence (Phone #, IP, URL)</label>
              <input
                type="text"
                value={newIncident.evidence}
                onChange={(e) => setNewIncident({ ...newIncident, evidence: e.target.value })}
                placeholder="e.g. +1-555-0123"
                className="w-full bg-slate-800 border border-slate-700 rounded px-3 py-2 text-sm text-white focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded font-medium text-sm transition-colors"
            >
              Add Entry
            </button>
          </form>
        </div>
      </div>

      <div className="lg:col-span-2">
         <div className="bg-slate-900 border border-slate-700 rounded-xl overflow-hidden flex flex-col h-full min-h-[500px]">
            <div className="p-4 border-b border-slate-700 bg-slate-800/50 flex justify-between items-center">
                <h3 className="font-semibold text-white">Incident History</h3>
                <span className="text-xs bg-blue-500/20 text-blue-300 px-2 py-1 rounded-full">{incidents.length} Records</span>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {incidents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full text-slate-500">
                        <svg className="w-12 h-12 mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                        </svg>
                        <p className="text-sm">No incidents logged yet.</p>
                    </div>
                ) : (
                    incidents.map((incident) => (
                        <div key={incident.id} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4 hover:border-blue-500/30 transition-all group relative">
                            <button 
                                onClick={() => deleteIncident(incident.id)}
                                className="absolute top-2 right-2 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                title="Delete"
                            >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                            <div className="flex items-center gap-3 mb-2">
                                <span className={`text-xs font-bold px-2 py-1 rounded border ${
                                    incident.type === IncidentType.THREAT 
                                        ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                                        : 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                }`}>
                                    {incident.type}
                                </span>
                                <span className="text-xs text-slate-400 font-mono">
                                    {incident.date} @ {incident.time}
                                </span>
                            </div>
                            <p className="text-sm text-slate-200 mb-2">{incident.description}</p>
                            {incident.evidence && (
                                <div className="text-xs text-slate-500 bg-slate-950/50 px-2 py-1 rounded inline-block font-mono border border-slate-800">
                                    REF: {incident.evidence}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
         </div>
      </div>
    </div>
  );
};

export default IncidentLog;