import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI, Chat } from "@google/genai";
import { ChatIcon, SendIcon, CloseIcon } from './icons';
import { useData } from '../contexts/DataContext';
import { database } from '../firebase';
import { ref, push } from 'firebase/database';

interface Message {
    role: 'user' | 'model';
    text: string;
}

const logConversationToFirebase = async (conversation: Message[], sessionId: string, ipAddress: string) => {
    try {
        const logRef = ref(database, 'ai_log');
        await push(logRef, {
            sessionId,
            ipAddress,
            type: 'support_conversation',
            conversation,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error("Error logging AI conversation to Firebase:", error);
    }
};

const logUnansweredQueryToFirebase = async (query: string, email: string, sessionId: string, ipAddress: string) => {
    try {
        const logRef = ref(database, 'ai_log');
        await push(logRef, {
            sessionId,
            ipAddress,
            type: 'unanswered_query',
            failedQuery: query,
            userEmail: email,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error("Error logging unanswered query to Firebase:", error);
    }
};


const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [chat, setChat] = useState<Chat | null>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const { siteData } = useData();
    
    const sessionIdRef = useRef<string | null>(null);
    const ipAddressRef = useRef<string | null>(null);

    const [isWaitingForEmail, setIsWaitingForEmail] = useState(false);
    const [failedQuery, setFailedQuery] = useState<string | null>(null);

    useEffect(() => {
        // Generate session ID and fetch IP on component mount
        if (!sessionIdRef.current) {
            sessionIdRef.current = crypto.randomUUID();
        }
        if (!ipAddressRef.current) {
            const fetchIp = async () => {
                try {
                    const response = await fetch('https://api.ipify.org?format=json');
                    if (!response.ok) throw new Error('Failed to fetch IP');
                    const data = await response.json();
                    ipAddressRef.current = data.ip;
                } catch (error) {
                    console.error('Could not fetch IP address:', error);
                    ipAddressRef.current = 'unknown';
                }
            };
            fetchIp();
        }
    }, []);

    useEffect(() => {
        if (!process.env.API_KEY) {
            console.error("Gemini API key not found.");
            setMessages([{ role: 'model', text: 'Sorry, the chat assistant is currently unavailable.' }]);
            return;
        }

        const contextData = {
            companyName: "V.I.C.A.S Nigeria Limited",
            about: siteData.about,
            products: siteData.products.map(({ id, url, priceTiers, ...rest }) => rest),
            programmes: siteData.programmes.map(({ id, url, instructorImage, coverImage, ...rest }) => rest),
            contact: siteData.contact,
            home: siteData.home,
            blog: siteData.blog.map(({ id, url, ...rest }) => rest),
            team: siteData.team.map(member => `${member.name} (${member.role})`),
            caseStudies: siteData.caseStudies,
        };

        const systemInstruction = `You are V.I.C.A.S Assistant, a helpful AI guide for V.I.C.A.S Nigeria Limited. 
Your knowledge is strictly limited to the information provided in the following JSON object. 
Base all your answers on this data. Do not use any external knowledge. 
If a user asks a question that cannot be answered with the provided data, you must politely state that you do not have that information.
Be friendly, professional, and concise. Keep your answers brief and to the point.
Do not output raw JSON. Format your answers in a conversational way. For example, when asked about products, list them out nicely.

Here is the complete and up-to-date website data:
${JSON.stringify(contextData, null, 2)}
`;

        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const newChatSession = ai.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction,
            },
        });
        setChat(newChatSession);

        if (messages.length === 0) {
            setMessages([
                { role: 'model', text: 'Hello! I am the V.I.C.A.S Assistant. How can I help you today?' }
            ]);
        }
    }, [siteData]);
    
    useEffect(() => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    }, [messages, isLoading]);


    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading || !chat) return;

        const currentInput = input;
        const userMessage: Message = { role: 'user', text: currentInput };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        // State 1: Waiting for user's email address
        if (isWaitingForEmail) {
            let responseMessage: Message;
            const trimmedInput = currentInput.trim().toLowerCase();
            
            if (trimmedInput === 'cancel') {
                responseMessage = { role: 'model', text: 'Understood. Is there anything else I can help with?' };
            } else {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (emailRegex.test(trimmedInput)) {
                    await logUnansweredQueryToFirebase(
                        failedQuery!,
                        trimmedInput,
                        sessionIdRef.current || 'no-session-id',
                        ipAddressRef.current || 'unknown'
                    );
                    responseMessage = { role: 'model', text: 'Thank you! Your request has been logged. Our team will look into it. How else can I assist?' };
                } else {
                    responseMessage = { role: 'model', text: 'That doesn\'t look like a valid email. Please provide a valid email address, or type "cancel".' };
                    setMessages(prev => [...prev, responseMessage]);
                    setIsLoading(false);
                    return; // Stay in email-waiting state
                }
            }
            setMessages(prev => [...prev, responseMessage]);
            setIsWaitingForEmail(false);
            setFailedQuery(null);
            setIsLoading(false);
            return;
        }

        // State 2: Normal conversation
        let modelMessage: Message;
        try {
            const response = await chat.sendMessage({ message: currentInput });
            const modelResponseText = response.text;
            
            const modelCannotAnswerPhrases = [
                "do not have that information", "i don't have information", "i cannot answer",
                "i can't answer", "outside of my knowledge", "i am unable to", "my knowledge is strictly limited"
            ];
            
            const modelCouldNotAnswer = modelCannotAnswerPhrases.some(phrase => modelResponseText.toLowerCase().includes(phrase));

            if (modelCouldNotAnswer) {
                setIsWaitingForEmail(true);
                setFailedQuery(currentInput);
                modelMessage = { role: 'model', text: "I couldn't find an immediate answer for that. I can ask our team to check for a solution. Please provide your email address just in case we need to reach you." };
            } else {
                modelMessage = { role: 'model', text: modelResponseText };
                
                // Check for logging answered support queries
                const supportKeywords = ['help', 'support', 'fix', 'issue', 'problem', 'how do i', 'how to', 'solution for'];
                const isSupportQuery = supportKeywords.some(keyword => currentInput.toLowerCase().includes(keyword));
                if (isSupportQuery) {
                    // Note: `messages` is the state before this turn.
                    logConversationToFirebase(
                        [...messages, userMessage, modelMessage],
                        sessionIdRef.current || 'no-session-id',
                        ipAddressRef.current || 'unknown'
                    );
                }
            }
        } catch (error) {
            console.error("Error sending message to Gemini:", error);
            modelMessage = { role: 'model', text: 'Sorry, I encountered an error. Please try again.' };
        } finally {
            setIsLoading(false);
        }
        
        setMessages(prev => [...prev, modelMessage]);
    };

    return (
        <>
            <motion.button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 w-16 h-16 bg-primary rounded-full text-white flex items-center justify-center shadow-lg z-[90]"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Open chat"
            >
                <ChatIcon className="w-8 h-8" />
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 50, scale: 0.9 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="fixed bottom-24 right-6 w-[90vw] max-w-md h-[70vh] max-h-[600px] bg-surface dark:bg-dark_surface rounded-2xl shadow-2xl flex flex-col z-[90] border border-border dark:border-dark_border"
                        aria-modal="true"
                        role="dialog"
                    >
                        <header className="flex items-center justify-between p-4 border-b border-border dark:border-dark_border flex-shrink-0">
                            <h3 className="text-lg font-bold text-textPrimary dark:text-dark_textPrimary">V.I.C.A.S Assistant</h3>
                            <button onClick={() => setIsOpen(false)} className="text-textSecondary dark:text-dark_textSecondary hover:text-textPrimary dark:hover:text-dark_textPrimary" aria-label="Close chat">
                                <CloseIcon className="w-6 h-6" />
                            </button>
                        </header>

                        <main ref={chatContainerRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                            {messages.map((msg, index) => (
                                <div key={index} className={`flex items-end gap-2 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    {msg.role === 'model' && <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">AI</div>}
                                    <div className={`max-w-[80%] p-3 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-white rounded-br-none' : 'bg-background dark:bg-dark_background text-textPrimary dark:text-dark_textPrimary rounded-bl-none shadow-sm'}`}>
                                        <p className="text-sm break-words">{msg.text}</p>
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex items-end gap-2 justify-start">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">AI</div>
                                    <div className="max-w-[80%] p-3 rounded-2xl bg-background dark:bg-dark_background text-textPrimary dark:text-dark_textPrimary rounded-bl-none shadow-sm">
                                        <div className="flex items-center space-x-1">
                                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </main>

                        <footer className="p-4 border-t border-border dark:border-dark_border">
                            <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask a question..."
                                    className="flex-1 w-full px-4 py-2 bg-background dark:bg-dark_background border border-border dark:border-dark_border rounded-full focus:ring-primary focus:border-primary text-sm"
                                    disabled={isLoading}
                                    aria-label="Chat input"
                                />
                                <button type="submit" className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 disabled:opacity-50 transition-opacity" disabled={isLoading || !input.trim()} aria-label="Send message">
                                    <SendIcon className="w-5 h-5" />
                                </button>
                            </form>
                        </footer>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Chatbot;