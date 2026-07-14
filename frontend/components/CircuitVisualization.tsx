'use client';
import React, { useEffect, useRef, useState } from 'react';

// Require the library only on the client side to avoid 'fs' errors
const QuantumCircuit = typeof window !== "undefined" ? require('quantum-circuit') : null;

export default function CircuitVisualization({ code }: { code: string | null }) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (code && containerRef.current && QuantumCircuit) {
            try {
                const circuit = new QuantumCircuit();

                // Import the OpenQASM 2.0 string
                circuit.importQASM(code, (err: any) => {
                    if (err) {
                        // Capture the specific 'multiplyScalar' or parsing error
                        setError(err.message || "Failed to parse quantum code.");
                        return;
                    }

                    setError(null);
                    containerRef.current!.innerHTML = '';
                    
                    // Export SVG with gate labels
                    const svg = circuit.exportSVG(true); 
                    containerRef.current!.innerHTML = svg;
                });
            } catch (e: any) {
                setError(e.message || "Visualization error occurred.");
            }
        }
    }, [code]);

    return (
        <div className="flex flex-col w-full h-full">
            {/* Simulation Error Message (Matches your reference image) */}
            {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-[11px] leading-tight">
                    <strong>Simulation failed:</strong> {error}
                </div>
            )}

            <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 relative overflow-hidden flex flex-col p-4 shadow-inner min-h-[300px]">
                {/* Qubit and Depth Badges */}
                {code && !error && (
                    <div className="flex gap-2 mb-4">
                        <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Qubits: 2</span>
                        <span className="bg-indigo-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Depth: 6</span>
                    </div>
                )}

                {/* SVG Circuit Container */}
                <div className="flex-1 flex items-center justify-center overflow-x-auto">
                    {!code ? (
                        <p className="text-slate-400 italic text-sm text-center">
                            Ask the bot to design a circuit to see the visualization...
                        </p>
                    ) : (
                        <div
                            ref={containerRef}
                            className="p-4 transition-all duration-500 qasm-svg-container"
                            style={{ transform: 'scale(1.1)' }}
                        />
                    )}
                </div>
            </div>
        </div>
    );
}