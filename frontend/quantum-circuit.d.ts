declare module 'quantum-circuit' {
    class QuantumCircuit {
        constructor(numQubits?: number);
        importQASM(qasm: string, callback: (error: Error | null) => void): void;
        exportSVG(labels?: boolean): string;
    }
    export = QuantumCircuit;
}