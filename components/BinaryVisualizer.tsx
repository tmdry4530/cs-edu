import React, { useState, useEffect } from 'react';
import { Power, Cpu } from 'lucide-react';

interface BinaryVisualizerProps {
  onStateChange: (state: string) => void;
}

const BinaryVisualizer: React.FC<BinaryVisualizerProps> = ({ onStateChange }) => {
  // 8-bit array state, initialized to 0
  const [bits, setBits] = useState<number[]>(Array(8).fill(0));

  const toggleBit = (index: number) => {
    const newBits = [...bits];
    newBits[index] = newBits[index] === 0 ? 1 : 0;
    setBits(newBits);
  };

  const decimalValue = bits.reduce((acc, bit, index) => {
    return acc + bit * Math.pow(2, 7 - index);
  }, 0);

  const hexValue = decimalValue.toString(16).toUpperCase().padStart(2, '0');
  const asciiChar = (decimalValue >= 33 && decimalValue <= 126) 
    ? String.fromCharCode(decimalValue) 
    : 'N/A';

  useEffect(() => {
    onStateChange(`현재 이진수 상태: ${bits.join('')} (2진수), ${decimalValue} (10진수), ${hexValue} (16진수)`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bits]);

  return (
    <div className="w-full mx-auto space-y-10">
       <div className="space-y-6 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-3">
             <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-slate-400 uppercase tracking-widest backdrop-blur-sm">
                BINARY VISUALIZATION
             </span>
        </div>
        
        <h2 className="text-4xl font-bold tracking-tight text-white">
            Binary & Data Representation
        </h2>
        
        <p className="text-lg text-slate-400 leading-relaxed max-w-2xl font-light">
          Computers speak in 0s and 1s. Manipulate the bits below to see how they translate into human-readable numbers and characters.
        </p>
      </div>

      {/* Glass Card */}
      <div className="w-full rounded-3xl border border-white/10 bg-black/40 backdrop-blur-2xl p-8 sm:p-12 shadow-2xl">
        
        {/* Bits Display */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-4 mb-12">
            {bits.map((bit, index) => {
            const power = 7 - index;
            const value = Math.pow(2, power);
            const isOn = bit === 1;

            return (
                <div key={index} className="flex flex-col items-center space-y-3">
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider">2^{power}</span>
                    
                    <button
                        onClick={() => toggleBit(index)}
                        className={`
                            relative w-full aspect-[3/5] sm:w-20 sm:h-32 rounded-xl flex flex-col items-center justify-between py-4 transition-all duration-300 group
                            border
                            ${isOn 
                                ? 'bg-indigo-500/20 border-indigo-500/50 shadow-[0_0_30px_rgba(99,102,241,0.2)]' 
                                : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'}
                        `}
                    >
                        {/* Glow Effect Element */}
                        {isOn && <div className="absolute inset-0 bg-indigo-500/10 blur-xl rounded-xl"></div>}

                        {/* Top Indicator */}
                        <div className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${isOn ? 'bg-indigo-400 shadow-[0_0_8px_#818cf8]' : 'bg-slate-700'}`}></div>

                        {/* Icon */}
                        <div className={`transition-all duration-300 ${isOn ? 'text-indigo-400 scale-110 drop-shadow-[0_0_5px_rgba(99,102,241,0.8)]' : 'text-slate-600'}`}>
                            <Power className="w-6 h-6 sm:w-8 sm:h-8" strokeWidth={2} />
                        </div>

                        {/* Digit */}
                        <span className={`text-2xl sm:text-3xl font-mono font-bold transition-colors duration-300 ${isOn ? 'text-white' : 'text-slate-600'}`}>
                            {bit}
                        </span>
                    </button>
                </div>
            );
            })}
        </div>

        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard label="Decimal (10진수)" value={decimalValue} subLabel="Human Readable" />
            <StatCard label="Hexadecimal (16진수)" value={`0x${hexValue}`} subLabel="Memory Address" highlight />
            <StatCard label="ASCII (문자)" value={asciiChar} subLabel="Text Encoding" />
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ label, value, subLabel, highlight }: { label: string, value: string | number, subLabel: string, highlight?: boolean }) => (
    <div className="bg-white/5 rounded-2xl p-6 border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group hover:bg-white/10 transition-colors">
        <span className="text-slate-500 text-[10px] font-bold tracking-widest uppercase mb-2">{label}</span>
        <span className={`text-4xl sm:text-5xl font-mono font-bold tracking-tighter drop-shadow-md my-2 ${highlight ? 'text-indigo-300' : 'text-white'}`}>{value}</span>
        <span className="text-slate-600 text-xs font-mono">{subLabel}</span>
    </div>
);

export default BinaryVisualizer;