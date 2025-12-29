import React, { useState, useEffect } from 'react';
import { GateType, GateDefinition } from '../types';
import { Cpu, ArrowRight } from 'lucide-react';

interface LogicGateVisualizerProps {
  onStateChange: (state: string) => void;
}

const GATES: Record<GateType, GateDefinition> = {
  [GateType.AND]: {
    type: GateType.AND,
    description: "두 입력이 모두 1(True)일 때만 결과가 1이 됩니다.",
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 0 },
      { a: 1, b: 0, out: 0 },
      { a: 1, b: 1, out: 1 },
    ]
  },
  [GateType.OR]: {
    type: GateType.OR,
    description: "입력 중 하나라도 1(True)이면 결과가 1이 됩니다.",
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 1 },
    ]
  },
  [GateType.XOR]: {
    type: GateType.XOR,
    description: "두 입력이 서로 다를 때만 결과가 1이 됩니다.",
    truthTable: [
      { a: 0, b: 0, out: 0 },
      { a: 0, b: 1, out: 1 },
      { a: 1, b: 0, out: 1 },
      { a: 1, b: 1, out: 0 },
    ]
  },
  [GateType.NOT]: {
    type: GateType.NOT,
    description: "입력값을 반대로 뒤집습니다. (Inverter)",
    truthTable: [
      { a: 0, b: null, out: 1 },
      { a: 1, b: null, out: 0 },
    ]
  },
};

const LogicGateVisualizer: React.FC<LogicGateVisualizerProps> = ({ onStateChange }) => {
  const [selectedGate, setSelectedGate] = useState<GateType>(GateType.AND);
  const [inputA, setInputA] = useState<number>(0);
  const [inputB, setInputB] = useState<number>(0);
  
  const calculateOutput = () => {
    switch (selectedGate) {
      case GateType.AND: return inputA && inputB;
      case GateType.OR: return inputA || inputB;
      case GateType.XOR: return inputA ^ inputB;
      case GateType.NOT: return !inputA ? 1 : 0;
      default: return 0;
    }
  };

  const output = calculateOutput();

  useEffect(() => {
    onStateChange(`현재 게이트: ${selectedGate}, 입력A: ${inputA}, ${selectedGate !== GateType.NOT ? `입력B: ${inputB},` : ''} 결과: ${output}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedGate, inputA, inputB, output]);

  return (
    <div className="w-full mx-auto space-y-10">
      <div className="space-y-6 text-center sm:text-left">
         <div className="flex items-center justify-center sm:justify-start gap-3">
             <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400 uppercase tracking-widest backdrop-blur-sm">
                LOGIC GATES
             </span>
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-white">
            Computer Architecture Basics
        </h2>
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl font-light">
          Everything in computing is built on top of these simple gates. Explore how electricity becomes logic.
        </p>
      </div>

      {/* Gate Selector */}
      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
        {Object.values(GateType).map((type) => (
          <button
            key={type}
            onClick={() => setSelectedGate(type)}
            className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-200 border ${
              selectedGate === type
                ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'
                : 'bg-black/40 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
        {/* Interactive Playground (Circuit Board Style) */}
        <div className="bg-black/40 backdrop-blur-xl p-8 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
            
            <div className="flex items-center gap-4 sm:gap-12 z-10 w-full justify-center">
                {/* Inputs Column */}
                <div className="flex flex-col gap-12">
                    <InputNode label="A" value={inputA} onClick={() => setInputA(inputA ? 0 : 1)} />
                    {selectedGate !== GateType.NOT && (
                        <InputNode label="B" value={inputB} onClick={() => setInputB(inputB ? 0 : 1)} />
                    )}
                </div>

                {/* Circuit Lines (CSS Logic) */}
                <div className="flex flex-col justify-center h-40 w-16 relative opacity-80">
                    <svg className="absolute top-0 left-0 w-full h-full" overflow="visible">
                        <path 
                            d={selectedGate !== GateType.NOT ? "M0 10 C 20 10, 20 50, 60 60" : "M0 10 L 60 10"} 
                            fill="none" 
                            stroke={inputA ? "#818cf8" : "#334155"} 
                            strokeWidth="2" 
                            className="transition-colors duration-300"
                        />
                         {selectedGate !== GateType.NOT && (
                            <path 
                                d="M0 110 C 20 110, 20 70, 60 60" 
                                fill="none" 
                                stroke={inputB ? "#818cf8" : "#334155"} 
                                strokeWidth="2" 
                                className="transition-colors duration-300"
                            />
                         )}
                    </svg>
                </div>

                {/* Processing Unit (Gate) */}
                <div className="relative">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 bg-black/60 rounded-full border border-white/20 shadow-2xl flex flex-col items-center justify-center z-10 relative backdrop-blur-md">
                        <span className="text-[10px] text-slate-500 font-bold mb-1 tracking-widest">GATE</span>
                        <span className="text-2xl sm:text-3xl font-black text-white">{selectedGate}</span>
                    </div>
                </div>

                {/* Output Arrow */}
                <ArrowRight className={`w-6 h-6 ${output ? 'text-indigo-400' : 'text-slate-700'} transition-colors`} />

                {/* Output */}
                <div className="flex flex-col items-center gap-2">
                     <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-4xl font-black transition-all duration-300 border shadow-xl ${
                            output 
                            ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-[0_0_40px_rgba(99,102,241,0.3)]' 
                            : 'bg-black/60 border-white/10 text-slate-700'
                        }`}>
                        {output}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest">OUT</span>
                </div>
            </div>
            
            <div className="mt-12 px-6 py-3 bg-white/5 rounded-full border border-white/5 text-slate-300 text-xs text-center backdrop-blur-sm max-w-md">
                {GATES[selectedGate].description}
            </div>
        </div>

        {/* Truth Table */}
        <div className="bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 overflow-hidden flex flex-col">
            <div className="p-6 border-b border-white/5 bg-white/5">
                <h3 className="text-sm font-bold text-white tracking-widest uppercase flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mr-2"></span>
                    Truth Table
                </h3>
            </div>
            <div className="flex-1 p-0">
                <table className="w-full text-center border-collapse">
                    <thead>
                        <tr className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold border-b border-white/5">
                            <th className="py-4">Input A</th>
                            {selectedGate !== GateType.NOT && <th className="py-4">Input B</th>}
                            <th className="py-4 text-indigo-300">Output</th>
                        </tr>
                    </thead>
                    <tbody className="font-mono text-sm">
                        {GATES[selectedGate].truthTable.map((row, idx) => {
                             const isActive = row.a === inputA && (selectedGate === GateType.NOT || row.b === inputB);
                             return (
                                <tr key={idx} className={`transition-all duration-200 border-b border-white/5 last:border-0 ${
                                    isActive 
                                        ? 'bg-indigo-500/10 text-white font-bold' 
                                        : 'text-slate-500'
                                }`}>
                                    <td className="py-4">{row.a}</td>
                                    {selectedGate !== GateType.NOT && <td className="py-4">{row.b}</td>}
                                    <td className={`py-4 ${isActive ? 'text-indigo-400' : ''}`}>
                                        <span className={`inline-block w-6 py-0.5 rounded ${row.out ? 'bg-indigo-500/20 text-indigo-300' : 'bg-white/5 text-slate-600'}`}>
                                            {row.out}
                                        </span>
                                    </td>
                                </tr>
                             )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

const InputNode = ({ label, value, onClick }: { label: string, value: number, onClick: () => void }) => (
    <div className="flex items-center gap-3">
        <button 
            onClick={onClick}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-2xl font-bold transition-all duration-200 border active:scale-95 ${
                value 
                ? 'bg-indigo-500/20 border-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.3)]' 
                : 'bg-black/60 border-white/10 text-slate-600 hover:border-white/30 hover:text-slate-400'
            }`}
        >
            {value}
        </button>
        <span className="text-[10px] font-bold text-slate-500 tracking-wider writing-vertical hidden sm:block rotate-180">{label}</span>
    </div>
);

export default LogicGateVisualizer;