'use client';
import { Atom, History, Settings, Zap } from 'lucide-react';

export default function LeftPanel() {
    return (
        <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col p-4">
            <div className="flex items-center gap-2 mb-8 px-2">
                <Atom className="text-blue-500 w-8 h-8" />
                <h1 className="font-bold text-lg tracking-tight">Quantum AI</h1>
            </div>

            <nav className="flex-1 space-y-2">
                <div className="flex items-center gap-3 p-3 bg-slate-800 rounded-lg text-blue-400 cursor-pointer">
                    <Zap size={20} />
                    <span className="text-sm font-medium">New Circuit</span>
                </div>
                <div className="flex items-center gap-3 p-3 text-slate-400 hover:bg-slate-800 rounded-lg cursor-pointer transition-colors">
                    <History size={20} />
                    <span className="text-sm font-medium">History</span>
                </div>
            </nav>

            <div className="pt-4 border-t border-slate-800 text-slate-500 flex items-center gap-3 p-3 cursor-pointer">
                <Settings size={20} />
                <span className="text-sm">Settings</span>
            </div>
        </div>
    );
}