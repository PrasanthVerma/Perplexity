import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Zap } from 'lucide-react';

// A styled card for structure blocks inside the response
export const AIResponseCard = ({ number, title, description }) => {
    return (
        <div className="flex bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-xl p-5 mb-4 hover:shadow-md transition-shadow">
            <div className="font-bold text-4xl text-gray-200 dark:text-white/10 mr-5 select-none font-sans shrink-0">
                {number}
            </div>
            <div>
                <h4 className="text-gray-900 dark:text-white font-bold text-[15px] mb-1">{title}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{description}</p>
            </div>
        </div>
    );
};

export const MessageBubble = ({ message }) => {
    const isAi = message.role === 'ai' || message.role === 'assistant';

    if (!isAi) {
        return (
            <div className="flex justify-end mb-8 w-full">
                <div className="max-w-[75%] md:max-w-[60%] lg:max-w-2xl">
                    <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 text-white rounded-2xl rounded-tr-sm px-6 py-4 shadow-sm text-[15px] leading-relaxed break-words">
                        {message.content}
                    </div>
                    {message.createdAt && (
                         <div className="text-right text-xs text-gray-400 mt-2 mr-2">
                             {new Date(message.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                         </div>
                    )}
                </div>
            </div>
        );
    }

    return (
        <div className="flex justify-start mb-8 w-full">
            <div className="max-w-[85%] md:max-w-[75%] lg:max-w-3xl">
                {/* AI Label */}
                <div className="flex items-center gap-2 mb-3 px-1">
                    <div className="w-5 h-5 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Zap size={10} fill="currentColor" />
                    </div>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 tracking-widest uppercase">
                        Lumina Intelligence
                    </span>
                </div>

                {/* AI Response Block */}
                <div className="bg-white dark:bg-[#181A22] border border-gray-100 dark:border-white/5 rounded-2xl rounded-tl-sm p-6 lg:p-8 shadow-sm">
                    <div className="prose prose-sm dark:prose-invert prose-indigo max-w-none text-[15px] leading-relaxed text-gray-700 dark:text-gray-300">
                        <ReactMarkdown>
                            {message.content}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    );
};
