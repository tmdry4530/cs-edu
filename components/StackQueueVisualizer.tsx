import React, { useState, useEffect } from 'react';
import { Layers, List, Plus, LogOut, RotateCcw } from 'lucide-react';

interface StackQueueVisualizerProps {
  onStateChange: (state: string) => void;
}

const StackQueueVisualizer: React.FC<StackQueueVisualizerProps> = ({ onStateChange }) => {
  const [mode, setMode] = useState<'stack' | 'queue'>('stack');
  const [items, setItems] = useState<number[]>([]);
  const [inputValue, setInputValue] = useState('');
  
  useEffect(() => {
    const typeName = mode === 'stack' ? '스택(Stack)' : '큐(Queue)';
    const desc = mode === 'stack' 
        ? 'LIFO (Last In, First Out) - 나중에 들어온 것이 먼저 나갑니다.' 
        : 'FIFO (First In, First Out) - 먼저 들어온 것이 먼저 나갑니다.';
    onStateChange(`${typeName} 시각화 중. 현재 아이템: [${items.join(', ')}]. ${desc}`);
  }, [items, mode, onStateChange]);

  const pushItem = () => {
    if (!inputValue) return;
    const num = parseInt(inputValue);
    if (isNaN(num)) return;
    
    setItems(prev => [...prev, num]);
    setInputValue('');
  };

  const popItem = () => {
    if (items.length === 0) return;
    
    if (mode === 'stack') {
        // Stack: Remove last element
        setItems(prev => prev.slice(0, prev.length - 1));
    } else {
        // Queue: Remove first element
        setItems(prev => prev.slice(1));
    }
  };

  const reset = () => setItems([]);

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4 w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-orange-400 mb-2">스택 & 큐 (Stack & Queue)</h2>
        <p className="text-slate-400">
          데이터를 쌓거나(Stack) 줄을 세우는(Queue) 방식입니다.<br/>
          Push(추가)와 Pop(제거)이 어디서 일어나는지 확인해보세요.
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex space-x-4 bg-slate-800 p-1.5 rounded-xl border border-slate-700">
        <button
          onClick={() => { setMode('stack'); setItems([]); }}
          className={`px-6 py-2 rounded-lg font-bold flex items-center transition-all ${
            mode === 'stack' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4 mr-2" /> 스택 (LIFO)
        </button>
        <button
          onClick={() => { setMode('queue'); setItems([]); }}
          className={`px-6 py-2 rounded-lg font-bold flex items-center transition-all ${
            mode === 'queue' ? 'bg-orange-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
          }`}
        >
          <List className="w-4 h-4 mr-2" /> 큐 (FIFO)
        </button>
      </div>

      {/* Input Controls */}
      <div className="flex space-x-2">
        <input 
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && pushItem()}
            placeholder="숫자"
            className="w-20 px-3 py-2 bg-slate-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-orange-500 text-center"
        />
        <button 
            onClick={pushItem}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-green-400 font-bold rounded-lg flex items-center"
        >
            <Plus className="w-4 h-4 mr-1" /> Push
        </button>
        <button 
            onClick={popItem}
            disabled={items.length === 0}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-red-400 font-bold rounded-lg flex items-center disabled:opacity-50"
        >
            <LogOut className="w-4 h-4 mr-1" /> Pop
        </button>
         <button 
            onClick={reset}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg"
        >
            <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Visualization Area */}
      <div className="w-full max-w-2xl min-h-[300px] bg-slate-800/50 rounded-xl border-2 border-dashed border-slate-700 p-8 flex items-center justify-center relative overflow-hidden">
        
        {items.length === 0 && (
            <div className="text-slate-600 font-mono">Empty {mode === 'stack' ? 'Stack' : 'Queue'}</div>
        )}

        {mode === 'stack' ? (
            // STACK VISUALIZATION (Vertical)
            <div className="flex flex-col-reverse gap-2 w-32">
                {items.map((item, idx) => (
                    <div 
                        key={idx}
                        className="h-12 w-full bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-lg animate-fadeInDown border-b-4 border-orange-700"
                    >
                        {item}
                    </div>
                ))}
            </div>
        ) : (
             // QUEUE VISUALIZATION (Horizontal)
             <div className="flex gap-2 items-center flex-wrap justify-center">
                 {/* Queue Entry Point */}
                 <div className="text-xs text-slate-500 font-bold mr-2 uppercase tracking-widest">IN →</div>
                 
                 {items.map((item, idx) => (
                    <div 
                        key={idx}
                        className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center font-bold text-white text-lg shadow-lg animate-fadeInRight border-r-4 border-orange-700"
                    >
                        {item}
                    </div>
                ))}

                {/* Queue Exit Point */}
                <div className="text-xs text-slate-500 font-bold ml-2 uppercase tracking-widest">→ OUT</div>
             </div>
        )}
      </div>
      
      <div className="bg-slate-800 p-5 rounded-xl text-base text-slate-200 border border-slate-700 shadow-md max-w-lg text-center leading-relaxed">
        {mode === 'stack' ? (
            <p>
                <strong className="text-orange-400 text-lg block mb-1">스택(Stack)</strong>
                프링글스 통을 생각하세요. <br/>가장 <span className="text-orange-300 font-semibold underline decoration-wavy">마지막에 넣은</span> 감자칩을 가장 먼저 꺼내먹습니다. <br/>(활용: 웹 브라우저 뒤로 가기, 함수 호출 등)
            </p>
        ) : (
            <p>
                <strong className="text-orange-400 text-lg block mb-1">큐(Queue)</strong>
                맛집 줄서기를 생각하세요. <br/><span className="text-orange-300 font-semibold underline decoration-wavy">가장 먼저 온</span> 사람이 가장 먼저 들어갑니다. <br/>(활용: 프린터 인쇄 대기열, 키보드 입력 등)
            </p>
        )}
      </div>
    </div>
  );
};

export default StackQueueVisualizer;
