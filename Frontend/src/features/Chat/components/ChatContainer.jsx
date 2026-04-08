import React, { useRef, useEffect } from 'react';
import { Sparkles, Code2 } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { useSelector } from 'react-redux';

export const ChatContainer = ({ messages = [], isLoading }) => {
    const bottomRef = useRef(null);
    const user = useSelector(state => state.auth.user);

    const hour = new Date().getHours();
    let greeting = 'Good evening';
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 18) greeting = 'Good afternoon';

    useEffect(() => {
        if (bottomRef.current) {
            bottomRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    if (!messages.length && !isLoading) {
        return (
            <div className="flex-1 overflow-y-auto px-6 py-12 flex flex-col pt-24 items-center">
                <div className="w-full max-w-3xl">
                    <div className="text-center">
                        <h2 className="text-4xl font-bold text-gray-900 dark:text-white tracking-tight mb-3">
                            {greeting}, {user?.username || 'there'}.
                        </h2>
                        <p className="text-xl text-gray-500 dark:text-gray-400 mb-12">
                            How can I assist you today?
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto px-6 py-8 pb-32 flex flex-col items-center">
            <div className="w-full max-w-3xl flex flex-col gap-6">
                {messages.map((msg, idx) => (
                    <MessageBubble key={msg._id || idx} message={msg} />
                ))}
                {isLoading && (
                    <div className="flex justify-start mb-8 w-full mt-4">
                        <div className="bg-white dark:bg-[#181A22] border border-gray-100 dark:border-white/5 rounded-2xl px-6 py-5 shadow-sm flex items-center gap-3">
                            <div className="flex gap-1.5">
                                <div className="w-2 h-2 rounded-full bg-indigo-600/60 animate-bounce [animation-delay:-0.3s]"></div>
                                <div className="w-2 h-2 rounded-full bg-indigo-600/60 animate-bounce [animation-delay:-0.15s]"></div>
                                <div className="w-2 h-2 rounded-full bg-indigo-600/60 animate-bounce"></div>
                            </div>
                            <span className="text-sm text-gray-500 font-medium">Lumina is thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={bottomRef} className="h-4" />
            </div>
        </div>
    );
};
