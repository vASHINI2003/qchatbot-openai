'use client';
import { useState } from 'react';
import ChatBot from '../components/ChatBot';
import CircuitVisualization from '../components/CircuitVisualization';

export default function Home() {
    const [qasmCode, setQasmCode] = useState<string | null>(null);

    return (
        <main className="flex h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
            {/* LEFT COLUMN: QASM & Visualization (60% Width) */}
            <div className="w-[60%] flex flex-col p-6 gap-6 overflow-y-auto border-r border-slate-200 bg-white">

                {/* QASM Editor Block */}
                <section>
                    <h2 className="text-xl font-bold mb-4 text-slate-800">QASM Code</h2>
                    <div className="bg-[#1e1e1e] rounded-xl p-6 shadow-xl border border-slate-800 min-h-[250px]">
                        {qasmCode ? (
                            <pre className="font-mono text-emerald-400 text-sm leading-relaxed whitespace-pre-wrap">
                                {qasmCode}
                            </pre>
                        ) : (
                            <p className="text-slate-500 italic text-sm font-mono">No circuit generated yet...</p>
                        )}
                    </div>
                </section>

                {/* Circuit Visualization Block */}
                <section className="flex-1 flex flex-col min-h-0">
                    <h2 className="text-xl font-bold mb-4 text-slate-800">Circuit Visualization</h2>

                    {/* Main Visualizer Container */}
                    <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 relative overflow-hidden flex flex-col p-6 shadow-inner">
                        <CircuitVisualization code={qasmCode} />
                    </div>

                    {/* Action Button */}
                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl mt-4 transition-all shadow-md active:scale-[0.98]">
                        Run Simulation (1024 shots)
                    </button>
                </section>
            </div>

            {/* RIGHT COLUMN: ChatBot (40% Width) */}
            <div className="w-[40%] bg-slate-50 h-full border-l border-slate-200 shadow-lg z-10">
                <ChatBot onCodeGenerated={setQasmCode} />
            </div>
        </main>
    );
}