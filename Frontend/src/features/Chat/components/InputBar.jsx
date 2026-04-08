import React, { useState } from 'react';
import { Paperclip, Mic, Send } from 'lucide-react';

export const InputBar = ({ onSend, isSending }) => {
    const [message, setMessage] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !isSending) {
            onSend(message);
            setMessage('');
        }
    };

    return (
        <div className="w-full flex justify-center p-6 bg-gradient-to-t from-[#F5F7FB] via-[#F5F7FB] to-transparent dark:from-[#0B0B0F] dark:via-[#0B0B0F] transition-colors border-t border-transparent shrink-0">
            <div className="w-full max-w-3xl relative group">
                {/* Glow effect on hover */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full blur opacity-0 group-hover:opacity-20 transition duration-500"></div>
                
                <form 
                    onSubmit={handleSubmit}
                    className="relative flex items-center w-full bg-white dark:bg-[#11121A] border border-gray-200 dark:border-white/10 rounded-full shadow-sm pr-2 pl-4 py-2 transition-colors focus-within:ring-2 ring-indigo-500/50"
                >
                    <button type="button" className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                        <Paperclip size={20} />
                    </button>
                    
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Ask anything..."
                        disabled={isSending}
                        className="flex-1 bg-transparent px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none disabled:opacity-50"
                    />
                    
                    <div className="flex items-center gap-1">
                        <button type="button" className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors">
                            <Mic size={20} />
                        </button>
                        
                        <button 
                            type="submit"
                            disabled={!message.trim() || isSending}
                            className="p-2 ml-1 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 disabled:shadow-none hover:scale-105 active:scale-95"
                        >
                            <Send size={18} className={isSending ? 'animate-pulse' : ''} />
                        </button>
                    </div>
                </form>
                <div className="mt-2 text-center text-xs text-gray-400 dark:text-gray-500">
                    <span className="inline-block mr-1">ℹ</span> Luminary can make mistakes. Verify important information.
                </div>
            </div>
        </div>
    );
};
