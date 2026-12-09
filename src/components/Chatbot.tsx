'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { X, Send, User } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
}

const QUICK_PROMPTS = [
  'Tell me about Dr. Owl',
  'What are her main skills?',
  'What is Saola AI Labs?',
  'How to contact Apeksha?',
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hi! ♡ I'm Moon, Apeksha's AI Assistant. Ask me anything about her projects, startup (Saola AI Labs), skills, education, or internship availability!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: query }),
      });
      const data = await res.json();

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: data.reply || "Sorry, I couldn't understand that. Please try asking about Apeksha's projects or skills!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: "I'm having trouble connecting right now. Feel free to email Apeksha directly at Apekshadave22@gmail.com!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center space-x-2.5 pl-2 pr-4 py-2 rounded-full bg-[#5C3B88] hover:bg-[#4B2E73] dark:bg-[#9B7CE3] dark:hover:bg-[#B89CF8] text-white dark:text-[#14101D] font-semibold shadow-xl shadow-lavender-500/25 hover:scale-105 active:scale-95 transition-all duration-200 border border-white/25"
        aria-label="Ask Moon AI"
      >
        <div className="relative w-8 h-8 rounded-full overflow-hidden border-2 border-white/70 dark:border-[#14101D]/40">
          <Image
            src="/images/cat-bow.jpg"
            alt="Moon AI Mascot"
            fill
            className="object-cover"
            sizes="32px"
          />
          <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-[#5C3B88]" />
        </div>
        <span className="text-xs font-display font-bold tracking-wide">Ask Moon 🌙</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-96 h-[500px] max-h-[80vh] z-50 flex flex-col rounded-3xl bg-white dark:bg-[#1D172B] border border-[#E9E0FA] dark:border-[#34284D] shadow-2xl shadow-lavender-500/20 overflow-hidden font-sans">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#F3ECFF] to-[#FFF2F8] dark:from-[#261D3A] dark:to-[#2D1F3C] border-b border-[#E9E0FA] dark:border-[#34284D] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-[#9B7CE3] flex-shrink-0">
                <Image
                  src="/images/cat-bow.jpg"
                  alt="Moon"
                  fill
                  className="object-cover"
                  sizes="36px"
                />
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#2E2042] dark:text-[#F5F0FF] flex items-center space-x-1.5">
                  <span>Moon — AI Assistant ♡</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </h3>
                <p className="text-[11px] text-[#695B82] dark:text-[#B6ABD0]">
                  Ask about projects, skills &amp; bio
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-[#695B82] hover:text-[#2E2042] dark:text-[#B6ABD0] dark:hover:text-white hover:bg-white/60 dark:hover:bg-[#34284D] transition-colors"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Prompt Chips */}
          <div className="p-2.5 bg-[#FAF8FF] dark:bg-[#181224] border-b border-[#E9E0FA] dark:border-[#2E2442] flex items-center space-x-1.5 overflow-x-auto no-scrollbar">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="whitespace-nowrap text-[11px] font-medium px-3 py-1 rounded-full bg-white dark:bg-[#261D3A] border border-[#E4D9FA] dark:border-[#3A2E54] text-[#4C3570] dark:text-[#D8C7FC] hover:bg-[#EDE4FD] dark:hover:bg-[#34284D] transition-colors flex-shrink-0"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#FCF9FF] dark:bg-[#14101D]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start space-x-2 ${
                  msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                {msg.sender === 'user' ? (
                  <div className="w-7 h-7 rounded-full bg-[#EAE0FA] dark:bg-[#2E2442] text-[#5C3B88] dark:text-[#D8C7FC] flex items-center justify-center flex-shrink-0">
                    <User className="w-3.5 h-3.5" />
                  </div>
                ) : (
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#C4B5FD] flex-shrink-0">
                    <Image
                      src="/images/cat-bow.jpg"
                      alt="Moon"
                      fill
                      className="object-cover"
                      sizes="28px"
                    />
                  </div>
                )}

                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#5C3B88] text-white dark:bg-[#9B7CE3] dark:text-[#14101D] rounded-tr-none'
                      : 'bg-white dark:bg-[#221A33] text-[#2E2042] dark:text-[#F5F0FF] border border-[#EAE0FA] dark:border-[#34284D] shadow-sm rounded-tl-none'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className="block text-[9px] opacity-70 mt-1 text-right">{msg.timestamp}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2">
                <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#C4B5FD] flex-shrink-0">
                  <Image
                    src="/images/cat-bow.jpg"
                    alt="Moon"
                    fill
                    className="object-cover"
                    sizes="28px"
                  />
                </div>
                <div className="p-3 rounded-2xl bg-white dark:bg-[#221A33] border border-[#EAE0FA] dark:border-[#34284D] flex items-center space-x-1.5 rounded-tl-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B7CE3] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B7CE3] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9B7CE3] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-[#1D172B] border-t border-[#E9E0FA] dark:border-[#34284D] flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Apeksha's work..."
              className="flex-1 px-4 py-2 text-xs rounded-full bg-[#F8F5FF] dark:bg-[#261D3A] border border-[#E4D9FA] dark:border-[#3A2E54] text-[#2E2042] dark:text-[#F5F0FF] placeholder-[#8E7FA8] focus:outline-none focus:border-[#9B7CE3] font-sans"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-full bg-[#5C3B88] text-white dark:bg-[#9B7CE3] dark:text-[#14101D] disabled:opacity-40 hover:opacity-90 transition-opacity flex-shrink-0"
              aria-label="Send message"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
