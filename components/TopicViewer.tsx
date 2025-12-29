import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';
import { RefreshCw, AlertTriangle, Terminal, ChevronRight } from 'lucide-react';
import { getLectureContent } from '../services/geminiService';

interface TopicViewerProps {
  week: string;
  topic: string;
  description: string;
  onStateChange: (state: string) => void;
}

const LOADING_STEPS = [
  "Initializing knowledge base...",
  "Querying engineering principles...",
  "Synthesizing mental models...",
  "Formatting technical article...",
  "Rendering final output..."
];

const TopicViewer: React.FC<TopicViewerProps> = ({ week, topic, description, onStateChange }) => {
  const [content, setContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  useEffect(() => {
    if (!isLoading) return;
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1200);
    return () => clearInterval(interval);
  }, [isLoading]);

  const fetchLecture = async (force: boolean = false) => {
    if (isLoading && !force) return;
    
    setIsLoading(true);
    setLoadingStep(0);
    setContent(''); 
    onStateChange(`${topic} 아티클 생성 중...`);

    try {
      const lecture = await getLectureContent(week, topic);
      setContent(lecture);
      onStateChange(`${topic} 아티클 준비 완료.`);
    } catch (e) {
      setContent("### Error\nFailed to load content.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    const initFetch = async () => {
        setIsLoading(true);
        setLoadingStep(0);
        const lecture = await getLectureContent(week, topic);
        if (isMounted) {
            setContent(lecture);
            setIsLoading(false);
        }
    };
    initFetch();
    return () => { isMounted = false; };
  }, [week, topic]);

  return (
    <div className="w-full max-w-4xl mx-auto space-y-12 pb-20">
      
      {/* Header Section */}
      <div className="space-y-6 pt-8 border-b border-white/10 pb-12">
        <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 uppercase tracking-widest">
            <span>{week.split(':')[0]}</span>
            <ChevronRight className="w-3 h-3 text-slate-600" />
            <span className="text-indigo-300">Technical Deep Dive</span>
        </div>
        
        <h1 className="text-5xl sm:text-7xl font-bold tracking-tighter text-white leading-[0.95]">
            {topic}
        </h1>
        
        <p className="text-xl text-slate-300 leading-relaxed font-light max-w-2xl">
            {description}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="min-h-[400px]">
        
        {/* Loading State: Terminal Style */}
        {isLoading && (
          <div className="flex flex-col items-start justify-center h-64 space-y-4 font-mono text-sm text-slate-400">
             <div className="flex items-center gap-2 text-indigo-400">
                <Terminal className="w-4 h-4" />
                <span>generate_article.sh</span>
             </div>
             <div className="space-y-1 pl-6 border-l border-white/10">
                {LOADING_STEPS.map((step, idx) => (
                    <div key={idx} className={`flex items-center gap-3 transition-opacity duration-300 ${idx === loadingStep ? 'text-white opacity-100' : idx < loadingStep ? 'text-emerald-500 opacity-50' : 'opacity-20'}`}>
                        <span className="text-[10px]">{idx < loadingStep ? '✓' : '>'}</span>
                        {step}
                    </div>
                ))}
             </div>
          </div>
        )}
        
        {/* Error State */}
        {!isLoading && !content && (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400 space-y-4">
                <AlertTriangle className="w-8 h-8 text-rose-500/80" />
                <p>Connection interrupted.</p>
                <button 
                    onClick={() => fetchLecture(true)} 
                    className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline underline-offset-4"
                >
                    Try again
                </button>
            </div>
        )}

        {/* Article Content */}
        <div className={`
            prose prose-invert prose-lg max-w-none 
            ${isLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-700
            
            /* Body Text */
            prose-p:text-slate-300 prose-p:leading-8 prose-p:font-light prose-p:mb-8
            
            /* Headings */
            prose-headings:text-white prose-headings:font-bold prose-headings:tracking-tight
            prose-h1:hidden
            prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:pb-4 prose-h2:border-b prose-h2:border-white/5 prose-h2:text-indigo-100
            prose-h3:text-xl prose-h3:mt-12 prose-h3:mb-4 prose-h3:text-indigo-300
            
            /* Lists */
            prose-ul:my-6 prose-ul:list-none prose-ul:pl-0
            prose-li:text-slate-300 prose-li:leading-7 prose-li:mb-2 prose-li:pl-6 prose-li:relative
            prose-li:before:content-[''] prose-li:before:absolute prose-li:before:left-0 prose-li:before:top-[0.6em] prose-li:before:w-1.5 prose-li:before:h-1.5 prose-li:before:bg-indigo-500 prose-li:before:rounded-full
            
            /* Strong/Bold */
            prose-strong:text-white prose-strong:font-semibold
            
            /* Code Blocks */
            prose-code:text-indigo-200 prose-code:bg-white/5 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:font-mono prose-code:text-[0.9em] prose-code:before:content-none prose-code:after:content-none
            prose-pre:bg-[#0f1115] prose-pre:border prose-pre:border-white/10 prose-pre:rounded-xl prose-pre:p-6 prose-pre:shadow-2xl prose-pre:overflow-x-auto
            
            /* Quotes/Callouts */
            prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-500/5 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-indigo-100 prose-blockquote:my-8
            
            /* Horizontal Rule */
            prose-hr:border-white/10 prose-hr:my-16
            
            /* Links */
            prose-a:text-indigo-400 prose-a:no-underline hover:prose-a:text-indigo-300 hover:prose-a:underline hover:prose-a:underline-offset-4
        `}>
           <ReactMarkdown>{content}</ReactMarkdown>
        </div>

        {/* Regenerate Action */}
        {!isLoading && content && (
            <div className="mt-20 pt-8 border-t border-white/5 flex justify-end">
                <button 
                    onClick={() => fetchLecture(true)}
                    className="flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-white transition-colors"
                >
                    <RefreshCw className="w-3 h-3" />
                    <span>REGENERATE_ARTICLE</span>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default TopicViewer;
