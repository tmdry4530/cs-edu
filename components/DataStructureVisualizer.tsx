import React, { useState, useEffect } from 'react';
import { ArrowRight, Plus, Trash2, Link as LinkIcon } from 'lucide-react';
import { LinkedListNode } from '../types';

interface DataStructureVisualizerProps {
  onStateChange: (state: string) => void;
}

const DataStructureVisualizer: React.FC<DataStructureVisualizerProps> = ({ onStateChange }) => {
  const [nodes, setNodes] = useState<LinkedListNode[]>([
    { id: '1', value: '10', nextId: '2' },
    { id: '2', value: '20', nextId: '3' },
    { id: '3', value: '30', nextId: null },
  ]);
  const [newValue, setNewValue] = useState('');
  
  // Generate random ID
  const uuid = () => Math.random().toString(36).substr(2, 9);

  useEffect(() => {
    const values = nodes.map(n => n.value).join(' -> ');
    onStateChange(`현재 연결 리스트 상태: [Head] -> ${values} -> [NULL]. 총 노드 개수: ${nodes.length}`);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes]);

  const addHead = () => {
    if (!newValue) return;
    const newId = uuid();
    const newNode: LinkedListNode = { id: newId, value: newValue, nextId: nodes.length > 0 ? nodes[0].id : null };
    setNodes([newNode, ...nodes]);
    setNewValue('');
  };

  const addTail = () => {
    if (!newValue) return;
    const newId = uuid();
    const newNode: LinkedListNode = { id: newId, value: newValue, nextId: null };
    
    if (nodes.length === 0) {
      setNodes([newNode]);
    } else {
      const newNodes = [...nodes];
      newNodes[newNodes.length - 1].nextId = newId;
      newNodes.push(newNode);
      setNodes(newNodes);
    }
    setNewValue('');
  };

  const removeNode = (index: number) => {
    const newNodes = [...nodes];
    
    // If removing head
    if (index === 0) {
        setNodes(newNodes.slice(1));
        return;
    }

    // If removing middle/tail, update previous node's nextId
    const prevNode = newNodes[index - 1];
    const nodeToRemove = newNodes[index];
    prevNode.nextId = nodeToRemove.nextId;
    
    newNodes.splice(index, 1);
    setNodes(newNodes);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-4 w-full">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-emerald-400 mb-2">자료구조 (Data Structures)</h2>
        <p className="text-slate-400">
          데이터를 메모리에 어떻게 저장하느냐에 따라 프로그램의 속도가 달라집니다.<br/>
          배열과 달리 메모리 여기저기에 흩어져 서로를 가리키는 <strong>연결 리스트(Linked List)</strong>를 시각화했습니다.
        </p>
      </div>

      {/* Controls */}
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 w-full max-w-2xl flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
        <input 
            type="text" 
            value={newValue} 
            onChange={(e) => setNewValue(e.target.value)}
            placeholder="값 입력"
            className="bg-slate-700 text-white px-4 py-2 rounded-lg w-full sm:w-32 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            maxLength={4}
        />
        <div className="flex space-x-2 w-full sm:w-auto">
            <button 
                onClick={addHead}
                className="flex-1 sm:flex-none px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 flex items-center justify-center space-x-1"
            >
                <Plus className="w-4 h-4" /> <span>맨 앞에 추가</span>
            </button>
            <button 
                onClick={addTail}
                className="flex-1 sm:flex-none px-4 py-2 bg-slate-600 text-white rounded-lg hover:bg-slate-500 flex items-center justify-center space-x-1"
            >
                <Plus className="w-4 h-4" /> <span>맨 뒤에 추가</span>
            </button>
        </div>
      </div>

      {/* Visualizer */}
      <div className="w-full overflow-x-auto pb-8 px-4">
        <div className="flex items-center min-w-max mx-auto justify-center">
            {/* HEAD Label */}
            <div className="flex flex-col items-center mr-4">
                <span className="text-xs font-bold text-emerald-500 mb-1">HEAD</span>
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <div className="w-0.5 h-8 bg-emerald-500/50"></div>
            </div>

            {nodes.length === 0 ? (
                 <div className="text-slate-500 italic">리스트가 비어있습니다. (NULL)</div>
            ) : (
                nodes.map((node, idx) => (
                    <div key={node.id} className="flex items-center group">
                        {/* Node Box */}
                        <div className="relative">
                             <div className="w-24 h-16 bg-slate-800 border-2 border-emerald-500/50 rounded-lg flex">
                                {/* Value Part */}
                                <div className="w-2/3 flex items-center justify-center border-r border-slate-700 font-bold text-white text-lg">
                                    {node.value}
                                </div>
                                {/* Pointer Part */}
                                <div className="w-1/3 bg-slate-700/50 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                                </div>
                             </div>
                             
                             {/* Delete Button (Hover) */}
                             <button 
                                onClick={() => removeNode(idx)}
                                className="absolute -top-3 -right-3 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hover:scale-110"
                                title="삭제"
                             >
                                <Trash2 className="w-3 h-3" />
                             </button>
                             
                             {/* Address Label (Fake) */}
                             <div className="absolute -bottom-6 w-full text-center text-[10px] text-slate-500 font-mono">
                                0x{node.id.substring(0,4)}
                             </div>
                        </div>

                        {/* Arrow */}
                        <div className="mx-2 text-slate-500">
                            <ArrowRight className="w-6 h-6" />
                        </div>
                    </div>
                ))
            )}

            {/* NULL Termination */}
            <div className="flex flex-col items-center ml-2">
                 <div className="px-3 py-1 bg-slate-800 text-slate-400 text-xs rounded border border-slate-700 font-mono">
                    NULL
                 </div>
            </div>
        </div>
      </div>

       <div className="bg-slate-800/50 p-4 rounded-lg text-sm text-slate-300 max-w-lg text-center border border-slate-700">
        <p>
            <strong className="text-emerald-400">연결 리스트(Linked List)</strong>는 기차의 칸들처럼 서로 연결되어 있습니다. <br/>
            중간에 데이터를 추가하거나 삭제할 때, 배열처럼 데이터를 모두 밀어낼 필요 없이 <strong className="text-white">연결 고리(Pointer)</strong>만 바꾸면 되므로 효율적입니다.
        </p>
      </div>
    </div>
  );
};

export default DataStructureVisualizer;
