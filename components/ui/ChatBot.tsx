"use client";

import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane, FaTimes } from "react-icons/fa"; 
import Image from 'next/image';
import axios from 'axios';

const primaryButtonColor = '#63CFBF';
const chatbotImage = '/images/angie-avatar.png'; 

// const BACKEND_URL = 'http://localhost:3000'; // Commented out unused variable

// Initial conversation state
const initialMessages = [
    { type: 'bot', text: "Hello! I'm Angie. How can I assist you today? 😊" },
];

// Function to handle non-scripted greetings/questions
const handleChitChat = (text: string): string | null => {
    const normalizedText = text.toLowerCase().trim();

    // Responses for "How are you?"
    if (normalizedText.includes('how are you') || normalizedText.includes('how are things')) {
        return "I'm doing well, thank you for asking! Since I'm an AI, I don't really have feelings, but I'm fully operational and ready to help you with your inquiry. What subject would you like to discuss?";
    }
    
    // Responses for Greetings
    if (normalizedText === 'hi' || normalizedText === 'hello' || normalizedText === 'hey') {
        return "Hello there! I'm Angie. To best assist you and connect you with our team, please tell me the subject of your inquiry.";
    }

    // Return null if it's not a chitchat phrase
    return null;
};


export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState('');
    const [step, setStep] = useState(0); 
    const [isHidden, setIsHidden] = useState(false); // New state to control widget visibility

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSend = () => {
        if (input.trim() === '') return;

        const userText = input.trim();
        const newMessage = { type: 'user', text: userText };
        
        setMessages(prev => [...prev, newMessage]);
        setInput('');

        setTimeout(() => {
            let botResponse = '';
            let nextStep = step;

            // 1. Check for ChitChat first (only if step is 0 or 1, before collecting data)
            const chitChatResponse = handleChitChat(userText);

            if (chitChatResponse && step < 2) {
                // If it's chitchat, respond with the custom message and maintain the current step
                botResponse = chitChatResponse;
                nextStep = step; // Keep the step the same to return to the data collection prompt if needed
            } else if (step === 0) {
                // If not chitchat, proceed with the first scripted step (asking for subject)
                botResponse = "I'm happy to help with that. Could you please let me know the **subject** you would like to discuss with our team?";
                nextStep = 1;
            } else if (step === 1) {
                // User provided subject, now ask for contact info
                botResponse = "Got it! Now, could you provide me with your **full name, email, and phone number**? Once I have that, we'll be all set for your consultation. 😉";
                nextStep = 2;
            } else if (step === 2) {
                // User provided contact info, finalize
                botResponse = "Thank you! I've logged your request and contact information. Our team will reach out to you shortly to schedule your call. Have a great day!";
                nextStep = 3; 
            } else {
                botResponse = "I've completed my task. Please refresh the page if you need to start a new inquiry!";
            }
            
            setMessages(prev => [...prev, { type: 'bot', text: botResponse }]);
            setStep(nextStep);
        }, 800);
    };
    
    const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') {
            handleSend();
        }
    };

    // Message Bubble Component
    const MessageBubble = ({ message }: { message: { type: string, text: string } }) => (
        <div className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'} mb-3`}>
            {message.type === 'bot' && (
                <Image 
                    src={chatbotImage} 
                    alt="Angie" 
                    width={30} 
                    height={30} 
                    className="rounded-full mr-2 self-start" 
                    unoptimized 
                />
            )}
            <div 
                className={`max-w-xs p-3 rounded-lg text-sm font-sans ${
                    message.type === 'user' 
                        ? 'bg-gray-700 text-white rounded-br-none' 
                        : 'bg-gray-100 text-black rounded-tl-none'
                }`}
            >
                <span dangerouslySetInnerHTML={{ __html: message.text.replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') }} />
            </div>
        </div>
    );

    // Hide the whole component if isHidden is true
    if (isHidden) {
        // Render a small, temporary button to bring the widget back (optional, but good practice)
        return (
            <div className="fixed bottom-4 right-4 z-50">
                <button 
                    onClick={() => setIsHidden(false)}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg transition-transform hover:scale-105"
                    style={{ backgroundColor: primaryButtonColor }}
                    aria-label="Re-open Chatbot"
                >
                    <FaPaperPlane size={20} />
                </button>
            </div>
        );
    }


    return (
        <div className="fixed bottom-4 right-4 z-50">
            {/* --- Chat Button (Closed State - LARGE AVATAR) --- */}
            {!isOpen && (
                <div className="relative"> {/* Added relative wrapper for absolute positioning */}
                    
                    {/* NEW: Minimize button for the large avatar */}
                    <button 
                        onClick={(e) => {
                            e.stopPropagation(); // Prevents the main button from opening the chat
                            setIsHidden(true); // Hides the whole widget
                        }}
                        className="absolute top-2 right-2 z-10 p-2 text-gray-500 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                        aria-label="Hide Chatbot"
                    >
                        <FaTimes size={16} />
                    </button>


                    <button 
                        onClick={() => setIsOpen(true)}
                        className="bg-white border border-gray-300 rounded-xl shadow-2xl overflow-hidden w-60 h-87 flex flex-col justify-items center transform hover:scale-[1.02] transition-transform duration-200"
                        style={{ 
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' 
                        }}
                    >
                        {/* AVATAR AND TEXT CONTAINER */}
                        <div className="flex-1 relative p-4 flex flex-col items-center justify-between">
                            {/* Avatar Text (Fixed top-left) */}
                            <div className="absolute top-5 w-full text-center opacity-100 animate-in fade-in-0 slide-in-from-top-4 duration-500">
                                <p className="font-sans text-lg text-gray-800 font-medium">Chat with</p>
                                <p className="font-serif text-4xl font-light text-black">Angie</p>
                            </div>
                            
                            {/* Large Avatar Image */}
                            <div className="absolute inset-0 pt-20 flex justify-center items-end">
                                <Image 
                                    src={chatbotImage} 
                                    alt="Angie Illustration" 
                                    width={240} 
                                    height={240} 
                                    className="object-cover w-full h-50" 
                                    unoptimized 
                                />
                            </div>
                        </div>
                        
                        {/* Let's Chat Button */}
                        <div 
                            className="w-full text-black font-sans text-base py-3 transition-colors flex items-center justify-center"
                            style={{ backgroundColor: primaryButtonColor }}
                        >
                            Let's Chat!
                        </div>
                    </button>
                </div>
            )}

            {/* --- Chat Window (Open State) --- */}
            {isOpen && (
                <div 
                    className="bg-white border border-gray-300 rounded-xl shadow-2xl overflow-hidden flex flex-col w-80 h-[450px]"
                    style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
                >
                    {/* Header */}
                    <div className="p-4 border-b border-gray-200 flex justify-between items-center" style={{ backgroundColor: primaryButtonColor }}>
                        <div>
                            <p className="font-sans text-sm text-white">Chat with</p>
                            <p className="font-serif text-xl font-light text-white">Angie</p>
                        </div>
                        {/* This is the close button for the open window */}
                        <button onClick={() => setIsOpen(false)} className="text-white hover:text-gray-200 p-1">
                            <FaTimes size={18} />
                        </button>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto bg-white">
                        {messages.map((msg, index) => (
                            <MessageBubble key={index} message={msg} />
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Field */}
                    <div className="p-4 border-t border-gray-200 text-black">
                        {step < 3 ? (
                            <div className="flex items-center">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder={step === 1 ? "Enter subject..." : step === 2 ? "Enter contact info..." : "Type a message..."}
                                    className="flex-1 border border-gray-300 rounded-lg py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#63CFBF]"
                                />
                                <button
                                    onClick={handleSend}
                                    className="ml-3 p-3 rounded-full text-white transition-colors"
                                    style={{ backgroundColor: primaryButtonColor }}
                                >
                                    <FaPaperPlane size={14} />
                                </button>
                            </div>
                        ) : (
                            <p className="text-center text-sm text-gray-500">Chat conversation complete.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}