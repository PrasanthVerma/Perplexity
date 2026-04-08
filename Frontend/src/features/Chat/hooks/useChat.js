import { useState, useCallback, useEffect, useRef } from "react";
import { initializeSocketConnection } from "../service/chat.socket.js";
import { getChats, getMessages } from "../service/chat.api.js";

export const useChat = () => {
    const [chats, setChats] = useState([]);
    const [messages, setMessages] = useState([]);
    const [activeChatId, setActiveChatId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isSending, setIsSending] = useState(false);

    const fetchChats = useCallback(async () => {
        try {
            const data = await getChats();
            setChats(data.chats || []);
        } catch (error) {
            console.error("Failed to fetch chats:", error);
        }
    }, []);

    const fetchMessages = useCallback(async (chatId) => {
        if (!chatId) return;
        setIsLoading(true);
        try {
            const data = await getMessages(chatId);
            setMessages(data.messages || []);
            setActiveChatId(chatId);
        } catch (error) {
            console.error("Failed to fetch messages:", error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Keep a ref of activeChatId to avoid stale closures in socket events without re-binding
    const activeChatIdRef = useRef(activeChatId);
    useEffect(() => {
        activeChatIdRef.current = activeChatId;
    }, [activeChatId]);

    useEffect(() => {
        const socket = initializeSocketConnection();

        const onAck = (data) => {
            if (data.chatId && !activeChatIdRef.current) {
                setActiveChatId(data.chatId);
                fetchChats();
            }
            setMessages(prev => prev.map(m => 
                m._id === data.tempMessageId ? data.userMessage : m
            ));
        };

        const onChunk = (data) => {
            setMessages(prev => {
                const existing = prev.find(m => m.tempId === data.tempMessageId);
                if (existing) {
                    return prev.map(m => m.tempId === data.tempMessageId ? { ...m, content: m.content + data.chunk } : m);
                } else {
                    return [...prev, { role: 'ai', content: data.chunk, tempId: data.tempMessageId, _id: data.tempMessageId }];
                }
            });
        };

        const onComplete = (data) => {
            setIsSending(false);
            setMessages(prev => prev.map(m => 
                m.tempId === data.tempMessageId ? data.aiMessage : m
            ));
        };

        const onError = (err) => {
            console.error("Socket error", err);
            setIsSending(false);
        };

        socket.on("message-acknowledged", onAck);
        socket.on("chunk-received", onChunk);
        socket.on("message-complete", onComplete);
        socket.on("error", onError);

        return () => {
            socket.off("message-acknowledged", onAck);
            socket.off("chunk-received", onChunk);
            socket.off("message-complete", onComplete);
            socket.off("error", onError);
        };
    }, [fetchChats]);

    const handleSendMessage = useCallback((content) => {
        if (!content.trim()) return;

        const tempMessageId = "temp_" + Date.now().toString();
        const optimisticMessage = { role: 'user', content, _id: tempMessageId };
        
        setMessages((prev) => [...prev, optimisticMessage]);
        setIsSending(true);

        const socket = initializeSocketConnection();
        socket.emit("sendMessage", {
            message: content,
            chat: activeChatId,
            tempMessageId
        });
    }, [activeChatId]);
    const clearChat = useCallback(() => {
        setMessages([]);
        setActiveChatId(null);
    }, []);

    return {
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
    };
};
