import React, { useState, useEffect, useRef } from 'react';
import { Search, ArrowRight, Play, RotateCcw } from 'lucide-react';

interface SearchVisualizerProps {
  onStateChange: (state: string) => void;
}

const SearchVisualizer: React.FC<SearchVisualizerProps> = ({ onStateChange }) => {
  const [array, setArray] = useState<number[]>([]);
  const [target, setTarget] = useState<number>(50);
  const [searchType, setSearchType] = useState<'linear' | 'binary'>('linear');
  const [isSearching, setIsSearching] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [binaryIndices, setBinaryIndices] = useState<{ low: number; mid: number; high: number } | null>(null);
  const [foundIndex, setFoundIndex] = useState<number | null>(null);
  
  const searchRef = useRef(false);

  const ARRAY_SIZE = 15;
  const DELAY_MS = 600;

  const generateArray = (sorted: boolean) => {
    searchRef.current = false;
    const newArr = Array.from({ length: ARRAY_SIZE }, () => Math.floor(Math.random() * 99) + 1);
    if (sorted) {
      newArr.sort((a, b) => a - b);
    }
    setArray(newArr);
    setFoundIndex(null);
    setCurrentIndex(null);
    setBinaryIndices(null);
    setIsSearching(false);
    onStateChange(sorted 
      ? "이진 탐색을 위해 정렬된 배열을 준비했습니다." 
      : "선형 탐색을 위한 무작위 배열을 준비했습니다.");
  };

  useEffect(() => {
    generateArray(searchType === 'binary');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchType]);

  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const linearSearch = async () => {
    setIsSearching(true);
    searchRef.current = true;
    setFoundIndex(null);
    onStateChange(`선형 탐색 시작: 숫자 ${target}을(를) 찾기 위해 처음부터 하나씩 확인합니다.`);

    for (let i = 0; i < array.length; i++) {
      if (!searchRef.current) break;
      setCurrentIndex(i);
      await sleep(DELAY_MS);

      if (array[i] === target) {
        setFoundIndex(i);
        onStateChange(`찾았습니다! 인덱스 ${i}에서 값 ${target}을(를) 발견했습니다.`);
        setIsSearching(false);
        return;
      }
    }

    if (searchRef.current) {
        onStateChange(`검색 종료: 배열에 ${target}이(가) 존재하지 않습니다.`);
    }
    setIsSearching(false);
  };

  const binarySearch = async () => {
    setIsSearching(true);
    searchRef.current = true;
    setFoundIndex(null);
    onStateChange(`이진 탐색 시작: 정렬된 배열의 중간을 확인하며 범위를 절반씩 줄여나갑니다.`);

    let low = 0;
    let high = array.length - 1;

    while (low <= high) {
      if (!searchRef.current) break;

      const mid = Math.floor((low + high) / 2);
      setBinaryIndices({ low, mid, high });
      setCurrentIndex(mid);
      await sleep(DELAY_MS * 1.5);

      if (array[mid] === target) {
        setFoundIndex(mid);
        onStateChange(`찾았습니다! ${mid}번째 칸에서 값 ${target}을(를) 발견했습니다. (탐색 횟수 획기적 감소)`);
        setIsSearching(false);
        return;
      } else if (array[mid] < target) {
        onStateChange(`${array[mid]} < ${target}: 중간값이 찾으려는 값보다 작으므로, 오른쪽 절반만 확인합니다.`);
        low = mid + 1;
      } else {
        onStateChange(`${array[mid]} > ${target}: 중간값이 찾으려는 값보다 크므로, 왼쪽 절반만 확인합니다.`);
        high = mid - 1;
      }
    }

    if (searchRef.current) {
        onStateChange(`검색 종료: 배열에 ${target}이(가) 존재하지 않습니다.`);
    }
    setIsSearching(false);
  };

  const handleSearch = () => {
    if (searchType === 'linear') linearSearch();
    else binarySearch();
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4 w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-amber-400 mb-2">검색 알고리즘 (Search)</h2>
        <p className="text-slate-400">
          원하는 데이터를 찾는 방법은 여러 가지가 있습니다.<br/>
          CS50 Week 0의 전화번호부 찢기 예제처럼, 효율적인 검색 방법을 알아보세요.
        </p>
      </div>

      {/* Control Panel */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 w-full max-w-3xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex space-x-2 bg-slate-900 p-1 rounded-lg">
          <button
            onClick={() => !isSearching && setSearchType('linear')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              searchType === 'linear' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
            disabled={isSearching}
          >
            선형 탐색 (Linear)
          </button>
          <button
            onClick={() => !isSearching && setSearchType('binary')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              searchType === 'binary' ? 'bg-amber-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
            disabled={isSearching}
          >
            이진 탐색 (Binary)
          </button>
        </div>

        <div className="flex items-center space-x-4">
            <span className="text-slate-300 font-medium">찾을 값:</span>
            <input 
                type="number" 
                value={target} 
                onChange={(e) => setTarget(Number(e.target.value))}
                className="bg-slate-700 text-white px-3 py-2 rounded-lg w-20 text-center focus:outline-none focus:ring-2 focus:ring-amber-500"
                disabled={isSearching}
            />
        </div>

        <div className="flex space-x-2">
            <button
                onClick={() => generateArray(searchType === 'binary')}
                disabled={isSearching}
                className="p-2 bg-slate-700 text-slate-300 rounded-lg hover:bg-slate-600 disabled:opacity-50"
            >
                <RotateCcw className="w-5 h-5" />
            </button>
            <button
                onClick={handleSearch}
                disabled={isSearching}
                className="px-6 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-500 disabled:opacity-50 flex items-center font-bold shadow-lg shadow-amber-900/40"
            >
                <Search className="w-4 h-4 mr-2" />
                검색 시작
            </button>
        </div>
      </div>

      {/* Visualization Area */}
      <div className="flex flex-wrap justify-center gap-2 max-w-4xl min-h-[100px]">
        {array.map((value, idx) => {
            let bgColor = 'bg-slate-700';
            let borderColor = 'border-slate-600';
            let opacity = 'opacity-100';

            if (foundIndex === idx) {
                bgColor = 'bg-green-500';
                borderColor = 'border-green-400';
            } else if (searchType === 'binary' && binaryIndices) {
                if (idx < binaryIndices.low || idx > binaryIndices.high) {
                    opacity = 'opacity-20'; // Gray out ignored areas
                } else if (idx === binaryIndices.mid) {
                    bgColor = 'bg-amber-500';
                    borderColor = 'border-amber-300';
                }
            } else if (currentIndex === idx) {
                bgColor = 'bg-amber-500';
                borderColor = 'border-amber-300';
            }

            return (
                <div key={idx} className={`relative flex flex-col items-center transition-all duration-300 ${opacity}`}>
                    <div className={`w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-lg border-2 text-lg sm:text-xl font-bold text-white shadow-md ${bgColor} ${borderColor}`}>
                        {value}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 font-mono">{idx}</div>
                    
                    {/* Markers for Binary Search */}
                    {searchType === 'binary' && binaryIndices && idx === binaryIndices.low && idx !== binaryIndices.mid && (
                        <div className="absolute -top-6 text-xs text-cyan-400 font-bold">L</div>
                    )}
                    {searchType === 'binary' && binaryIndices && idx === binaryIndices.high && idx !== binaryIndices.mid && (
                        <div className="absolute -top-6 text-xs text-cyan-400 font-bold">H</div>
                    )}
                     {searchType === 'binary' && binaryIndices && idx === binaryIndices.mid && (
                        <div className="absolute -top-6 text-xs text-amber-400 font-bold">M</div>
                    )}
                </div>
            );
        })}
      </div>

      {/* Explanation Box */}
      <div className="bg-slate-800/50 p-4 rounded-lg text-sm text-slate-300 max-w-lg text-center border border-slate-700 mt-8">
        {searchType === 'linear' ? (
            <p>
                <strong className="text-amber-400">선형 탐색 (O(n))</strong>: 책의 첫 페이지부터 한 장씩 넘기며 찾는 방식입니다. 자료가 정렬되어 있지 않아도 되지만, 데이터가 많아지면 매우 느려집니다.
            </p>
        ) : (
             <p>
                <strong className="text-amber-400">이진 탐색 (O(log n))</strong>: 전화번호부의 절반을 펼쳐 찾는 이름이 앞/뒤 어디에 있는지 확인하고 나머지 절반을 버리는 방식입니다. 반드시 <span className="underline decoration-wavy decoration-amber-500">정렬된 상태</span>여야 하지만 매우 빠릅니다.
            </p>
        )}
      </div>
    </div>
  );
};

export default SearchVisualizer;
