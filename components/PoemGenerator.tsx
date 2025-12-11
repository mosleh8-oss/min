import React, { useState, useCallback } from 'react';
import { generateLovePoemStream } from '../services/geminiService';
import { PoetryState } from '../types';

const topics = [
  "你的眼睛", "我们的未来", "初次相遇", "温柔的你", "永恒的誓言"
];

const PoemGenerator: React.FC = () => {
  const [poetryState, setPoetryState] = useState<PoetryState>({
    isLoading: false,
    content: "",
    error: null
  });
  const [selectedTopic, setSelectedTopic] = useState<string>(topics[0]);

  const handleGenerate = useCallback(async () => {
    if (poetryState.isLoading) return;

    setPoetryState({
      isLoading: true,
      content: "",
      error: null
    });

    try {
      await generateLovePoemStream(selectedTopic, (textChunk) => {
        setPoetryState(prev => ({
          ...prev,
          content: prev.content + textChunk
        }));
      });
      setPoetryState(prev => ({ ...prev, isLoading: false }));
    } catch (e) {
      setPoetryState({
        isLoading: false,
        content: "",
        error: "Writing failed... but my love is real."
      });
    }
  }, [selectedTopic, poetryState.isLoading]);

  return (
    <div className="w-full max-w-2xl mx-auto bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-pink-100">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-serif-sc font-bold text-pink-700 mb-2">
          AI 灵感情诗
        </h3>
        <p className="text-gray-500 font-serif-sc">
          如果不善言辞，就让 AI 替我诉说对 农秋敏 的爱意
        </p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center mb-8">
        {topics.map(topic => (
          <button
            key={topic}
            onClick={() => setSelectedTopic(topic)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
              selectedTopic === topic
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg transform scale-105'
                : 'bg-white text-gray-600 hover:bg-pink-50 border border-gray-200'
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="relative min-h-[200px] flex flex-col items-center justify-center p-6 bg-pink-50/50 rounded-xl border border-pink-100 mb-8">
        {poetryState.content ? (
          <div className="font-handwriting text-2xl md:text-3xl text-gray-800 leading-loose whitespace-pre-wrap text-center animate-fade-in">
            {poetryState.content}
          </div>
        ) : (
          <div className="text-gray-400 italic font-serif-sc">
            {poetryState.isLoading ? "正在为你酝酿词句..." : "点击下方按钮，生成专属情诗"}
          </div>
        )}
        
        {poetryState.isLoading && (
          <div className="absolute bottom-4 flex gap-1">
             <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
             <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
             <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        )}
      </div>

      <div className="text-center">
        <button
          onClick={handleGenerate}
          disabled={poetryState.isLoading}
          className="group relative inline-flex items-center justify-center px-8 py-3 text-lg font-bold text-white transition-all duration-300 bg-gradient-to-r from-pink-500 via-red-500 to-pink-500 bg-size-200 bg-pos-0 hover:bg-pos-100 rounded-full shadow-lg hover:shadow-pink-300/50 disabled:opacity-70 disabled:cursor-not-allowed"
          style={{ backgroundSize: '200% 100%' }}
        >
          <span className="mr-2">✨</span> 
          {poetryState.isLoading ? "创作中..." : "为秋敏写诗"}
        </button>
      </div>
    </div>
  );
};

export default PoemGenerator;