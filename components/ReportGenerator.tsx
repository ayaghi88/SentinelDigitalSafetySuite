import React, { useState } from 'react';
import { Incident } from '../types';
import { generatePoliceReport } from '../services/geminiService';

interface ReportGeneratorProps {
  incidents: Incident[];
}

const ReportGenerator: React.FC<ReportGeneratorProps> = ({ incidents }) => {
  const [victimName, setVictimName] = useState('');
  const [context, setContext] = useState('');
  const [generatedReport, setGeneratedReport] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!victimName || incidents.length === 0) {
      alert("Please enter a name and ensure there is at least one incident logged.");
      return;
    }
    setLoading(true);
    try {
      const report = await generatePoliceReport(incidents, victimName, context);
      setGeneratedReport(report);
    } catch (e) {
      alert("Failed to generate report.");
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = () => {
    const blob = new Blob([generatedReport], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `incident_report_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-slate-900 border border-slate-700 p-8 rounded-xl">
        <h2 className="text-2xl font-bold text-white mb-2">Legal Report Generator</h2>
        <p className="text-slate-400 text-sm mb-6">
          Compile your incident logs into a formal document suitable for filing with law enforcement, HR, or legal counsel.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Your Full Name</label>
            <input
              type="text"
              value={victimName}
              onChange={(e) => setVictimName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Additional Context / Suspect Info</label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={1}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Known suspect details, ongoing case number..."
            />
          </div>
        </div>

        <div className="flex items-center gap-4 border-t border-slate-800 pt-6">
           <button
            onClick={handleGenerate}
            disabled={loading || incidents.length === 0}
            className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
             {loading ? 'Drafting...' : 'Generate Report'}
             {!loading && (
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                 </svg>
             )}
          </button>
          
          <div className="text-sm text-slate-500">
             Includes {incidents.length} incident(s) from your log.
          </div>
        </div>
      </div>

      {generatedReport && (
        <div className="bg-white text-slate-900 p-8 rounded-xl shadow-2xl animate-fade-in relative">
          <div className="absolute top-4 right-4 flex gap-2">
            <button 
                onClick={downloadReport}
                className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded text-sm flex items-center gap-2"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-serif text-sm leading-relaxed border-l-4 border-slate-300 pl-6">
            {generatedReport}
          </pre>
        </div>
      )}
    </div>
  );
};

export default ReportGenerator;