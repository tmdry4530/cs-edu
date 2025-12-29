import React, { useState } from 'react';
import { ModuleType, CurriculumItem } from './types';
import BinaryVisualizer from './components/BinaryVisualizer';
import LogicGateVisualizer from './components/LogicGateVisualizer';
import SortingVisualizer from './components/SortingVisualizer';
import SearchVisualizer from './components/SearchVisualizer';
import DataStructureVisualizer from './components/DataStructureVisualizer';
import StackQueueVisualizer from './components/StackQueueVisualizer';
import TopicViewer from './components/TopicViewer';
import GeminiExplainer from './components/GeminiExplainer';
import { 
  Cpu, Binary, ListOrdered, Menu, Search, Network, 
  Layers, Database, Globe, Lock,
  GitBranch, Server, Box, Activity
} from 'lucide-react';

const App: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.BINARY);
  const [contextData, setContextData] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleStateChange = (stateDescription: string) => {
    setContextData(stateDescription);
  };

  const curriculum: CurriculumItem[] = [
    { id: ModuleType.BINARY, level: 'Level 1: CS 기초', title: '이진수와 데이터 표현', description: '비트, 바이트, 그리고 인코딩의 원리', icon: Binary, hasVisualizer: true },
    { id: ModuleType.LOGIC_GATES, level: 'Level 1: CS 기초', title: '컴퓨터 구조(논리 게이트)', description: 'CPU가 연산을 수행하는 하드웨어 원리', icon: Cpu, hasVisualizer: true },
    { id: ModuleType.TOPIC_MEMORY_POINTERS, level: 'Level 1: CS 기초', title: '메모리 & 포인터', description: 'Stack vs Heap, 참조 타입의 이해', icon: Box, hasVisualizer: false },
    { id: ModuleType.TOPIC_BIG_O, level: 'Level 2: 자료구조 & 알고리즘', title: '알고리즘 복잡도 (Big O)', description: '시간 복잡도와 공간 복잡도 분석', icon: Activity, hasVisualizer: false },
    { id: ModuleType.DATA_STRUCTURES, level: 'Level 2: 자료구조 & 알고리즘', title: '연결 리스트 (Linked List)', description: '메모리 동적 할당과 노드 연결', icon: Network, hasVisualizer: true },
    { id: ModuleType.STACK_QUEUE, level: 'Level 2: 자료구조 & 알고리즘', title: '스택 & 큐', description: 'LIFO/FIFO와 실제 활용 사례', icon: Layers, hasVisualizer: true },
    { id: ModuleType.SEARCH, level: 'Level 2: 자료구조 & 알고리즘', title: '검색 알고리즘', description: '이진 탐색의 효율성', icon: Search, hasVisualizer: true },
    { id: ModuleType.SORTING, level: 'Level 2: 자료구조 & 알고리즘', title: '정렬 알고리즘', description: '데이터 정렬 원리와 성능 차이', icon: ListOrdered, hasVisualizer: true },
    { id: ModuleType.TOPIC_HASH_TABLES, level: 'Level 2: 자료구조 & 알고리즘', title: '해시 테이블 (Hash Maps)', description: 'O(1) 조회의 마법과 충돌 처리', icon: Database, hasVisualizer: false },
    { id: ModuleType.TOPIC_TREES, level: 'Level 2: 자료구조 & 알고리즘', title: '트리 (Trees)', description: '이진 탐색 트리와 DOM 구조', icon: GitBranch, hasVisualizer: false },
    { id: ModuleType.TOPIC_GRAPHS, level: 'Level 2: 자료구조 & 알고리즘', title: '그래프 (Graphs)', description: '네트워크 연결과 최단 경로 탐색', icon: Network, hasVisualizer: false },
    { id: ModuleType.TOPIC_PROCESS_THREAD, level: 'Level 3: 운영체제 & 시스템', title: '프로세스 & 스레드', description: '멀티스레딩, 동시성 이슈, 교착 상태(Deadlock)', icon: Cpu, hasVisualizer: false },
    { id: ModuleType.TOPIC_NETWORKING, level: 'Level 3: 운영체제 & 시스템', title: '네트워크 & HTTP', description: 'TCP/IP 4계층, DNS, HTTPS 핸드셰이크', icon: Globe, hasVisualizer: false },
    { id: ModuleType.TOPIC_DB_DESIGN, level: 'Level 4: 소프트웨어 엔지니어링', title: 'DB 설계 & SQL', description: '정규화, 인덱싱, 트랜잭션(ACID)', icon: Database, hasVisualizer: false },
    { id: ModuleType.TOPIC_API_DESIGN, level: 'Level 4: 소프트웨어 엔지니어링', title: 'API 디자인 (REST/GraphQL)', description: '좋은 API 설계 원칙과 상태 코드', icon: Server, hasVisualizer: false },
    { id: ModuleType.TOPIC_AUTH, level: 'Level 4: 소프트웨어 엔지니어링', title: '인증 & 보안', description: 'Session vs JWT, OAuth, 보안 취약점', icon: Lock, hasVisualizer: false },
    { id: ModuleType.TOPIC_GIT_DEVOPS, level: 'Level 4: 소프트웨어 엔지니어링', title: 'Git & DevOps', description: 'Git Flow, CI/CD, 컨테이너(Docker)', icon: Box, hasVisualizer: false },
  ];

  const currentItem = curriculum.find(item => item.id === activeModule) || curriculum[0];

  const renderContent = () => {
    if (activeModule === ModuleType.BINARY) return <BinaryVisualizer onStateChange={handleStateChange} />;
    if (activeModule === ModuleType.LOGIC_GATES) return <LogicGateVisualizer onStateChange={handleStateChange} />;
    if (activeModule === ModuleType.SEARCH) return <SearchVisualizer onStateChange={handleStateChange} />;
    if (activeModule === ModuleType.SORTING) return <SortingVisualizer onStateChange={handleStateChange} />;
    if (activeModule === ModuleType.DATA_STRUCTURES) return <DataStructureVisualizer onStateChange={handleStateChange} />;
    if (activeModule === ModuleType.STACK_QUEUE) return <StackQueueVisualizer onStateChange={handleStateChange} />;
    
    return (
        <TopicViewer 
            week={currentItem.level}
            topic={currentItem.title}
            description={currentItem.description}
            onStateChange={handleStateChange}
        />
    );
  };

  const groupedCurriculum = curriculum.reduce((acc, item) => {
    if (!acc[item.level]) acc[item.level] = [];
    acc[item.level].push(item);
    return acc;
  }, {} as Record<string, CurriculumItem[]>);

  return (
    <div className="flex h-screen overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200 font-sans">
      
      {/* Mobile Header */}
      <div className="sm:hidden fixed top-0 left-0 right-0 bg-black/80 backdrop-blur-md p-4 border-b border-white/10 flex justify-between items-center z-50">
        <span className="font-bold text-sm text-white tracking-widest uppercase">CS Insight</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
            <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed sm:relative z-40 w-full sm:w-72 h-full bg-[#050505] border-r border-white/5 flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full sm:translate-x-0'}
        pt-[60px] sm:pt-0
      `}>
        <div className="p-8 hidden sm:block sticky top-0 bg-[#050505] z-10">
          <h1 className="text-sm font-bold text-white tracking-[0.2em] uppercase flex items-center gap-3">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            CS Insight
          </h1>
        </div>

        <div className="flex-1 px-6 space-y-10 mt-2 pb-20 overflow-y-auto custom-scrollbar">
            {Object.entries(groupedCurriculum).map(([level, items]) => (
                <div key={level}>
                    <h3 className="text-[10px] font-mono text-slate-600 uppercase tracking-widest mb-4 pl-2">
                        {level.split(':')[0]}
                    </h3>
                    
                    <div className="space-y-1 border-l border-white/5 ml-2">
                        {items.map((item) => {
                            const isActive = activeModule === item.id;
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveModule(item.id);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className={`w-full flex items-center justify-between px-4 py-2 text-sm transition-all duration-300 relative group
                                        ${isActive ? 'text-white font-medium' : 'text-slate-500 hover:text-slate-300'}
                                    `}
                                >
                                    <span className="truncate">{item.title}</span>
                                    {isActive && (
                                        <div className="absolute left-[-1px] top-1/2 -translate-y-1/2 w-[3px] h-full bg-indigo-500 shadow-[0_0_10px_#6366f1]"></div>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex flex-col bg-[#050505]">
        {/* Subtle Ambient Light */}
        <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-indigo-900/10 to-transparent pointer-events-none"></div>
        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
            <div className="max-w-6xl mx-auto py-12 px-6 sm:px-12 sm:py-20">
                <div className="animate-fadeIn">
                    {renderContent()}
                </div>
            </div>
        </div>
      </main>

      <GeminiExplainer 
        currentModule={currentItem.title}
        contextData={contextData} 
      />

    </div>
  );
};

export default App;
