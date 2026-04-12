import React from 'react';
import { Plus, MessageSquare, Clock, BarChart2, Star, Settings, HelpCircle, Zap, LogOut } from 'lucide-react';
import { useSelector } from 'react-redux';
import { UseAuth } from '../../Auth/hooks/useAuth.js';
import { useNavigate } from 'react-router-dom';

export const Sidebar = ({ chats, activeChatId, onSelectChat, onNewChat }) => {
    const user = useSelector((state) => state.auth.user);
    const { handleLogout } = UseAuth();
    const navigate = useNavigate();

    const onLogout = async () => {
        const success = await handleLogout();
        if (success) {
            navigate('/login');
        }
    };

    return (
        <aside className="w-64 h-full flex flex-col bg-white dark:bg-[#11121A] border-r border-gray-200 dark:border-white/5 transition-colors duration-200">
            {/* Logo Section */}
            <div className="p-6 pb-4">
                <div className="flex items-center gap-3 text-indigo-600 dark:text-white font-bold text-xl tracking-tight mb-8">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
                        <Zap size={20} fill="currentColor" />
                    </div>
                    Luminary AI
                </div>

                <button 
                    onClick={onNewChat}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600/20 dark:hover:bg-indigo-600/30 text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 group relative overflow-hidden"
                >
                    <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-indigo-500/0 via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
                    <Plus size={18} />
                    New Chat
                </button>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
                


                {chats && chats.length > 0 && (
                <div>
                    <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 px-2">Recent Chats</div>
                    <nav className="space-y-1">
                        {chats.slice(0, 5).map(chat => (
                            <button 
                                key={chat._id}
                                onClick={() => onSelectChat(chat._id)}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors truncate
                                    ${activeChatId === chat._id 
                                        ? 'bg-gray-100 dark:bg-white/5 text-gray-900 dark:text-white' 
                                        : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'}`}
                            >
                                <MessageSquare size={16} className="opacity-60 flex-shrink-0" />
                                <span className="truncate">{chat.title || 'New Chat'}</span>
                            </button>
                        ))}
                    </nav>
                </div>
                )}

            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-gray-200 dark:border-white/5 space-y-1">
                <nav className="space-y-1 mb-4">
                    <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-500 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white transition-colors">
                        <Settings size={18} />
                        Settings
                    </button>
                    <button onClick={onLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors">
                        <LogOut size={18} />
                        Logout
                    </button>
                </nav>
                
                {/* User Profile Card */}
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-white/5 transition-colors cursor-pointer border border-gray-100 dark:border-transparent">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 flex items-center justify-center text-white font-bold flex-shrink-0">
                        {user?.username ? user.username.substring(0, 2).toUpperCase() : 'U'}
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <div className="text-sm font-bold text-gray-900 dark:text-white truncate">{user?.username || 'User'}</div>
                    </div>
                </div>
            </div>
        </aside>
    );
};
