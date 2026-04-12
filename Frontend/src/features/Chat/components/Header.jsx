import React, { useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Settings, MoreVertical } from 'lucide-react';

export const Header = () => {
    const [activeModel, setActiveModel] = useState('GPT-4o');
    const models = ['GPT-4o', 'Claude 3.5', 'Gemini Pro'];

    return (
        <header className="h-16 flex items-center justify-between px-6 border-b border-gray-200 dark:border-white/5 bg-[#F5F7FB] dark:bg-[#0B0B0F] transition-colors duration-200 shrink-0">
            <div className="flex items-center gap-6 h-full">
                <h1 className="text-lg font-bold text-gray-900 dark:text-white">Luminary Chat</h1>
            </div>

            <div className="flex items-center gap-2">
                <ThemeToggle />
                <button className="p-2 rounded-full transition-colors text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <Settings size={20} />
                </button>
                <button className="p-2 rounded-full transition-colors text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
                    <MoreVertical size={20} />
                </button>
            </div>
        </header>
    );
};
