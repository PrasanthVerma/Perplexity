import React, { useEffect, useState } from 'react';
import { useChat } from '../hooks/useChat.js';
import { Sidebar } from '../components/Sidebar.jsx';
import { Header } from '../components/Header.jsx';
import { ChatContainer } from '../components/ChatContainer.jsx';
import { InputBar } from '../components/InputBar.jsx';

const Dashboard = () => {
    const {
        initializeSocketConnection,
        chats,
        messages,
        activeChatId,
        setActiveChatId,
        isLoading,
        isSending,
        fetchChats,
        fetchMessages,
        handleSendMessage,
        clearChat
    } = useChat();

    // Toggle sidebar on mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        // initializeSocketConnection(); // Keeping if backend supports it
        fetchChats();
    }, [fetchChats, initializeSocketConnection]);

    useEffect(() => {
        if (activeChatId) {
            fetchMessages(activeChatId);
        }
    }, [activeChatId, fetchMessages]);

    const handleSelectChat = (id) => {
        setActiveChatId(id);
        setIsSidebarOpen(false); // Close sidebar on mobile
    };

    const handleNewChat = () => {
        clearChat();
        setIsSidebarOpen(false);
    };

    return (
        <div className="flex h-screen bg-[#F5F7FB] dark:bg-[#0B0B0F] overflow-hidden text-gray-900 dark:text-white transition-colors duration-200">
            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-20 md:hidden"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar Container */}
            <div className={`fixed inset-y-0 left-0 z-30 transform md:relative md:translate-x-0 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <Sidebar 
                    chats={chats}
                    activeChatId={activeChatId}
                    onSelectChat={handleSelectChat}
                    onNewChat={handleNewChat}
                />
            </div>

            {/* Main Content Container */}
            <div className="flex-1 flex flex-col min-w-0 relative h-full">
                {/* Mobile Header toggle */}
                <div className="md:hidden flex items-center px-4 pt-4 shrink-0 absolute top-0 left-0 z-10">
                    <button 
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 bg-white dark:bg-[#181A22] rounded-lg shadow-sm border border-gray-100 dark:border-white/5"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>

                <Header />
                
                <ChatContainer 
                    messages={messages}
                    isLoading={isLoading}
                />

                <div className="absolute flex flex-col justify-end bottom-0 left-0 right-0 z-10 pointer-events-none">
                     <div className="pointer-events-auto">
                         <InputBar 
                             onSend={handleSendMessage}
                             isSending={isSending}
                         />
                     </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
