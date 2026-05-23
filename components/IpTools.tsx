import React, { useState } from 'react';
import { analyzeIpAddress } from '../services/geminiService';

const IpTools: React.FC = () => {
    const [ipInput, setIpInput] = useState('');
    const [analysis, setAnalysis] = useState('');
    const [loading, setLoading] = useState(false);

    const handleAnalyze = async () => {
        if (!ipInput) return;
        setLoading(true);
        try {
            const result = await analyzeIpAddress(ipInput);
            setAnalysis(result);
        } catch (e) {
            setAnalysis("Error analyzing IP address.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-slate-900 border border-slate-700 p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                    <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    IP & Network Intelligence
                </h2>
                <p className="text-slate-400 text-sm mb-6">
                    Analyze suspicious IP addresses found in email headers or server logs. Determine ISP, general location, and check for known botnet activity.
                </p>

                <div className="flex gap-4 mb-6">
                    <input 
                        type="text" 
                        value={ipInput}
                        onChange={(e) => setIpInput(e.target.value)}
                        placeholder="e.g. 192.168.1.1 or example.com"
                        className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:outline-none font-mono"
                    />
                    <button 
                        onClick={handleAnalyze}
                        disabled={loading || !ipInput}
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Scanning...' : 'Trace'}
                    </button>
                </div>

                {analysis && (
                    <div className="bg-slate-950 rounded-lg p-6 border-l-4 border-blue-500 font-mono text-sm text-blue-100 shadow-inner">
                        <pre className="whitespace-pre-wrap">{analysis}</pre>
                    </div>
                )}
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                 <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                    <h3 className="font-semibold text-white mb-2">How to find an IP?</h3>
                    <ul className="list-disc list-inside text-sm text-slate-400 space-y-2">
                        <li><strong>Emails:</strong> Check "Show Original" or "View Headers" and look for "Received: from".</li>
                        <li><strong>Server Logs:</strong> Check your website access logs.</li>
                        <li><strong>Note:</strong> You cannot find an IP from a standard SMS or phone call.</li>
                    </ul>
                 </div>
                 <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                     <h3 className="font-semibold text-white mb-2">Safety Warning</h3>
                     <p className="text-sm text-slate-400">
                         IP geolocation is approximate (City/Region level). It rarely provides a precise street address. Never attempt to "hack back" or attack an IP address.
                     </p>
                 </div>
            </div>
        </div>
    );
};

export default IpTools;