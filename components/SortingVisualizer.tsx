import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw } from 'lucide-react';

interface SortingVisualizerProps {
  onStateChange: (state: string) => void;
}

const SortingVisualizer: React.FC<SortingVisualizerProps> = ({ onStateChange }) => {
  const [array, setArray] = useState<number[]>([]);
  const [isSorting, setIsSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<[number, number] | null>(null);
  const [sortedIndices, setSortedIndices] = useState<number[]>([]);
  
  // Use a ref to break the sort loop if reset occurs
  const sortingRef = useRef(false);

  const ARRAY_SIZE = 15;
  const DELAY_MS = 300;

  const resetArray = () => {
    sortingRef.current = false;
    const newArray = Array.from({ length: ARRAY_SIZE }, () => Math.floor(Math.random() * 80) + 10);
    setArray(newArray);
    setIsSorting(false);
    setActiveIndices(null);
    setSortedIndices([]);
    onStateChange("정렬 준비 완료. 데이터를 무작위로 섞었습니다.");
  };

  useEffect(() => {
    resetArray();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const bubbleSort = async () => {
    setIsSorting(true);
    sortingRef.current = true;
    const arr = [...array];
    const n = arr.length;
    onStateChange("버블 정렬 시작: 인접한 두 막대의 높이를 비교하여 큰 것을 뒤로 보냅니다.");

    for (let i = 0; i < n - 1; i++) {
      if (!sortingRef.current) break;
      
      for (let j = 0; j < n - i - 1; j++) {
        if (!sortingRef.current) break;

        setActiveIndices([j, j + 1]);
        
        // Highlight comparison
        await sleep(DELAY_MS);

        if (arr[j] > arr[j + 1]) {
          // Swap
          const temp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = temp;
          setArray([...arr]);
        }
      }
      // Element at n-i-1 is sorted
      setSortedIndices((prev) => [...prev, n - i - 1]);
    }
    // Last element is also sorted
    setSortedIndices((prev) => [...prev, 0]);
    
    setActiveIndices(null);
    setIsSorting(false);
    sortingRef.current = false;
    onStateChange("정렬 완료! 모든 막대가 높이 순서대로 정렬되었습니다.");
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4 w-full">
       <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-rose-400 mb-2">알고리즘 (Sorting)</h2>
        <p className="text-slate-400">
          컴퓨터는 데이터를 어떻게 순서대로 정리할까요?<br/>
          가장 기초적인 '버블 정렬' 알고리즘을 시각적으로 확인해보세요.
        </p>
      </div>

      {/* Bars Container */}
      <div className="h-64 w-full max-w-2xl bg-slate-800 rounded-xl border border-slate-700 p-4 flex items-end justify-center space-x-1 sm:space-x-2">
        {array.map((value, idx) => {
          let colorClass = 'bg-slate-500';
          if (sortedIndices.includes(idx)) colorClass = 'bg-green-500';
          else if (activeIndices && activeIndices.includes(idx)) colorClass = 'bg-rose-500';

          return (
            <div
              key={idx}
              className={`w-full max-w-[2rem] rounded-t-md transition-all duration-200 ${colorClass}`}
              style={{ height: `${value}%` }}
            >
              <div className="hidden sm:block text-xs text-center text-slate-900 font-bold -mt-4 opacity-50">
                {value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <div className="flex space-x-4">
        <button
          onClick={resetArray}
          disabled={isSorting}
          className="flex items-center px-6 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          초기화
        </button>
        <button
          onClick={bubbleSort}
          disabled={isSorting || sortedIndices.length === ARRAY_SIZE}
          className="flex items-center px-6 py-3 bg-rose-600 text-white rounded-lg hover:bg-rose-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-rose-900/50 transition-all font-bold"
        >
          <Play className="w-5 h-5 mr-2 fill-current" />
          {isSorting ? '정렬 중...' : '정렬 시작'}
        </button>
      </div>

      <div className="bg-slate-800/50 p-4 rounded-lg text-sm text-slate-300 max-w-lg text-center border border-slate-700">
        <strong className="text-rose-400">버블 정렬(Bubble Sort)</strong>: 인접한 두 원소를 비교하여 큰 값을 뒤로 보내는 과정을 반복합니다. 마치 거품이 수면 위로 올라오는 모습과 비슷합니다.
      </div>
    </div>
  );
};

export default SortingVisualizer;
