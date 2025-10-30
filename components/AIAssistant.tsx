import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, FunctionDeclaration, Type } from '@google/genai';
import { useData } from '../contexts/DataContext';
import { useNavigate } from 'react-router-dom';
import { AIAssistantIcon, CloseIcon } from './icons';
import { ChatMessage } from '../types';
import { database } from '../firebase';
import { ref, get, set as firebaseSet } from 'firebase/database';

// Helper functions for cookies
function setCookie(name: string, value: string, days: number) {
    let expires = "";
    if (days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        expires = "; expires=" + date.toUTCString();
    }
    // Added SameSite=Lax and Secure for better security practices
    document.cookie = name + "=" + (value || "")  + expires + "; path=/; SameSite=Lax; Secure";
}

function getCookie(name: string): string | null {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for(let i=0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}


const AIAssistant: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [userInput, setUserInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chatUid, setChatUid] = useState<string | null>(null);
    const { siteData } = useData();
    const navigate = useNavigate();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Generate a unique, persistent user ID (UID) and store it in a cookie.
        // This allows chat history to be retrieved across browser sessions.
        let uid = getCookie('vicas-ai-uid');
        if (!uid) {
            uid = `uid-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
            setCookie('vicas-ai-uid', uid, 365); // Store for 1 year
        }
        setChatUid(uid);
    }, []);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    // Load chat history from Firebase when the assistant is opened
    useEffect(() => {
        const loadHistory = async () => {
            if (!chatUid) return;
            const chatRef = ref(database, `aiAssistantChats/${chatUid}`);
            const snapshot = await get(chatRef);
            if (snapshot.exists()) {
                setMessages(snapshot.val());
            } else {
                setMessages([
                    { role: 'assistant', content: "Hello! I'm Becky, your assistant. How can I help you today?" }
                ]);
            }
        };

        if (isOpen) {
            loadHistory();
        }
    }, [isOpen, chatUid]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || !chatUid) return;

        const newMessages: ChatMessage[] = [...messages, { role: 'user', content: userInput }];
        setMessages(newMessages);
        setUserInput('');
        setIsLoading(true);

        let assistantMessage: ChatMessage = { role: 'assistant', content: '' };

        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

            const navigateFunctionDeclaration: FunctionDeclaration = {
                name: 'navigate',
                parameters: {
                    type: Type.OBJECT,
                    description: 'Navigates the user to a specific page on the website.',
                    properties: {
                        path: {
                            type: Type.STRING,
                            description: "The path to navigate to. Must be one of: '/', '/products', '/programmes', '/about', '/blog', '/contact'."
                        }
                    },
                    required: ['path']
                }
            };

            const dataSummary = {
                companyName: "V.I.C.A.S Nigeria Limited",
                description: "A cutting-edge software development and technology consulting firm specializing in bespoke solutions for fintech, healthtech, logistics, and e-governance.",
                products: siteData.products.map(p => ({ name: p.name, tagline: p.tagline, category: p.category })),
                programmes: siteData.programmes.map(p => ({ title: p.title, category: p.category, level: p.level })),
                about: siteData.about,
                contact: siteData.contact,
            };

            const systemInstruction = `You are Becky, a helpful assistant for the V.I.C.A.S Nigeria Limited website. Your goal is to assist users by answering their questions about the company and its services, and to help them navigate the website.

            You have access to the following information about the website's content:
            ${JSON.stringify(dataSummary)}

            You also have the ability to navigate the user to different pages using the 'navigate' function. The available pages are:
            - Home: '/'
            - Products: '/products'
            - Programmes: '/programmes'
            - About Us: '/about'
            - Blog: '/blog'
            - Contact: '/contact'

            When a user asks to go to a specific page (e.g., "show me your products", "take me to the contact page"), you MUST call the 'navigate' function with the correct path.

            For all other questions, use the provided site content to give a helpful and concise answer. Be friendly and professional. If you don't know the answer from the provided context, say so politely. Do not make up information.`;

            const conversationHistory = newMessages.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'model',
                parts: [{ text: msg.content }]
            }));
            
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: conversationHistory,
                config: {
                    systemInstruction,
                    tools: [{ functionDeclarations: [navigateFunctionDeclaration] }]
                },
            });

            if (response.functionCalls && response.functionCalls.length > 0) {
                const functionCall = response.functionCalls[0];
                if (functionCall.name === 'navigate') {
                    const path = functionCall.args.path as string;
                    const pageName = path.substring(1) || 'home';
                    const navigationMessage = `Of course! Taking you to the ${pageName} page now.`;
                    assistantMessage = { role: 'assistant', content: navigationMessage };
                    navigate(path);
                    setIsOpen(false);
                } else {
                     assistantMessage = { role: 'assistant', content: "I encountered an unexpected function call." };
                }
            } else {
                assistantMessage = { role: 'assistant', content: response.text };
            }

        } catch (error) {
            console.error("Assistant Error:", error);
            assistantMessage = { role: 'assistant', content: "I'm sorry, I seem to be having some technical difficulties. Please wait a moment, and someone will attend to you shortly." };
        } finally {
            setIsLoading(false);
            const finalMessages = [...newMessages, assistantMessage];
            setMessages(finalMessages);
            if (chatUid) {
                const chatRef = ref(database, `aiAssistantChats/${chatUid}`);
                await firebaseSet(chatRef, finalMessages);
            }
        }
    };
    
    const avatarUrl = "https://picsum.photos/seed/becky-avatar/40/40";

    return (
        <>
            <motion.button
                onClick={() => setIsOpen(true)}
                className="ai-assistant-fab"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Open Assistant"
            >
                <AIAssistantIcon className="w-8 h-8" />
            </motion.button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="ai-assistant-window"
                    >
                        <header className="ai-assistant-header">
                            <div className="flex items-center gap-3">
                                <img src={avatarUrl} alt="Becky's Avatar" className="w-10 h-10 rounded-full object-cover" />
                                <h3 className="text-lg font-bold text-primary dark:text-primary">Becky</h3>
                            </div>
                            <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="text-primary dark:text-primary"><CloseIcon className="w-6 h-6" /></button>
                        </header>
                        <div className="ai-assistant-messages">
                            {messages.map((msg, index) => (
                                <div key={index} className={`message-bubble-wrapper ${msg.role}`}>
                                    {msg.role === 'assistant' && (
                                        <img src={avatarUrl} alt="Becky's avatar" className="assistant-avatar" />
                                    )}
                                    <div className="message-bubble">{msg.content}</div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="message-bubble-wrapper assistant">
                                    <img src={avatarUrl} alt="Becky's avatar" className="assistant-avatar" />
                                    <div className="message-bubble typing-indicator">
                                        <span></span><span></span><span></span>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                        <form onSubmit={handleSendMessage} className="ai-assistant-form">
                            <input
                                type="text"
                                value={userInput}
                                onChange={(e) => setUserInput(e.target.value)}
                                placeholder="Ask me anything..."
                                disabled={isLoading}
                                className="ai-assistant-input"
                            />
                            <button type="submit" disabled={isLoading || !userInput.trim()} className="ai-assistant-send-btn">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" /></svg>
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default AIAssistant;