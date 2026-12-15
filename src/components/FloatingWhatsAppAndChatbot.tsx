import React, { useEffect, useRef, useState } from 'react';
import { X, Send, ArrowRight } from 'lucide-react';
import { BRAND } from '../data/renovationData';

interface FloatingWhatsAppAndChatbotProps {
  onNavigateToPlanner: (prefillScope?: string) => void;
  onNavigateToTransforms: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionType?: 'planner' | 'transforms' | 'whatsapp';
  prefillScope?: string;
}

const QUICK_PROMPTS = [
  'Classroom & Wall Paint',
  'Robotics & Computer Lab',
  'How Custom Budget Works?',
  'Holiday Work Timeline',
];

function generateBotReply(input: string): Omit<ChatMessage, 'id' | 'sender'> {
  const q = input.toLowerCase();

  if (q.includes('robot') || q.includes('ai') || q.includes('stem') || q.includes('science')) {
    return {
      text: 'We design turnkey Robotics, AI, Computer, and Science Labs with anti-static flooring, safe 24V power drops, modular benches, and showcase glass corridors—customised completely to your school budget.',
      actionLabel: 'Plan Robotics / STEM Lab',
      actionType: 'planner',
      prefillScope: 'Robotics & AI Lab',
    };
  }

  if (q.includes('computer') || q.includes('digital') || q.includes('it lab')) {
    return {
      text: 'Our Computer Lab upgrades include concealed cable trunking, ergonomic dual-tone desks, glare-free 4000K lighting, and cooling ventilation tailored to your room size.',
      actionLabel: 'Plan Computer Lab',
      actionType: 'planner',
      prefillScope: 'Modern Computer Lab',
    };
  }

  if (q.includes('paint') || q.includes('facade') || q.includes('classroom') || q.includes('room')) {
    return {
      text: 'We transform classrooms and full school exteriors with zero-VOC washable paints, waterproof facade coatings, acoustic ceilings, LED lighting, and ergonomic student furniture.',
      actionLabel: 'Plan Classroom & Painting',
      actionType: 'planner',
      prefillScope: 'Classroom Renovation',
    };
  }

  if (q.includes('budget') || q.includes('price') || q.includes('cost') || q.includes('money')) {
    return {
      text: 'We never force fixed packages or rigid price tags! Tell us your school’s available budget and priority spaces—our architects engineer the highest-impact design within your exact resources.',
      actionLabel: 'Open Custom Budget Planner',
      actionType: 'planner',
    };
  }

  if (q.includes('holiday') || q.includes('time') || q.includes('days') || q.includes('when')) {
    return {
      text: 'All heavy civil work, painting, and fit-outs are phased around Summer Break, Winter Break, and weekends so your regular classes never stop.',
      actionLabel: 'Explore All School Upgrades',
      actionType: 'transforms',
    };
  }

  if (q.includes('whatsapp') || q.includes('call') || q.includes('contact') || q.includes('consult')) {
    return {
      text: 'You can connect directly with our school infrastructure team on WhatsApp or share your campus details in the consultation planner for a free 3D concept discussion.',
      actionLabel: 'Chat on WhatsApp',
      actionType: 'whatsapp',
    };
  }

  return {
    text: 'I can help you plan Classrooms, School Painting, Robotics & Computer Labs, Libraries, Washrooms, or Sports Courts—all tailored to your custom budget. Which space would you like to upgrade first?',
    actionLabel: 'See Everything We Upgrade',
    actionType: 'transforms',
  };
}

export const FloatingWhatsAppAndChatbot: React.FC<FloatingWhatsAppAndChatbotProps> = ({
  onNavigateToPlanner,
  onNavigateToTransforms,
}) => {
  const [chatOpen, setChatOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Namaste! Welcome to THE RENOVATIONS. Ask me about transforming classrooms, robotics/computer labs, school painting, or planning within your custom budget.',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, chatOpen]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = generateBotReply(trimmed);
    const botMsg: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: 'bot',
      ...reply,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleActionClick = (msg: ChatMessage) => {
    if (msg.actionType === 'planner') {
      setChatOpen(false);
      onNavigateToPlanner(msg.prefillScope);
    } else if (msg.actionType === 'transforms') {
      setChatOpen(false);
      onNavigateToTransforms();
    } else if (msg.actionType === 'whatsapp') {
      window.open(
        `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
          'Hello THE RENOVATIONS! We want to plan a custom-budget renovation for our school.'
        )}`,
        '_blank',
        'noopener'
      );
    }
  };

  return (
    <div className="no-print">
      {/* Floating Official WhatsApp Icon (Bottom Left, iOS safe-area aware) */}
      <a
        href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
          'Hello THE RENOVATIONS! We would like a free school renovation consultation.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-[#25D366]/35 transition-all duration-300 hover:-translate-y-1 hover:pr-5 hover:shadow-2xl sm:left-5"
      >
        {/* Crisp Official WhatsApp SVG Icon */}
        <svg viewBox="0 0 32 32" className="h-6 w-6 fill-current" aria-hidden="true">
          <path d="M16.01 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.67-1.75a12.74 12.74 0 0 0 6.24 1.62h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.64-3.75-9.05A12.7 12.7 0 0 0 16.01 3.2Zm7.44 18.2c-.31.88-1.82 1.68-2.52 1.78-.65.1-1.47.14-2.37-.15-.55-.17-1.25-.41-2.15-.8-3.78-1.63-6.24-5.44-6.43-5.7-.19-.25-1.53-2.04-1.53-3.89 0-1.85.97-2.76 1.31-3.14.34-.38.75-.47 1-.47h.72c.23 0 .54-.09.84.64.31.75 1.06 2.6 1.15 2.79.1.19.16.41.03.66-.13.25-.19.41-.38.63-.19.22-.4.49-.57.66-.19.19-.39.39-.17.77.22.38.98 1.61 2.1 2.61 1.44 1.29 2.66 1.69 3.04 1.88.38.19.6.16.82-.1.22-.25.94-1.1 1.19-1.47.25-.38.5-.31.84-.19.34.13 2.19 1.03 2.57 1.22.38.19.63.28.72.44.09.16.09.91-.22 1.79Z" />
        </svg>
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-bold transition-all duration-300 group-hover:max-w-xs">
          WhatsApp Us
        </span>
      </a>

      {/* Floating AI Chatbot Launcher (Bottom Right, iOS safe-area aware) */}
      {!chatOpen && (
        <button
          onClick={() => setChatOpen(true)}
          aria-label="Open AI School Renovation Assistant"
          className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2.5 rounded-full bg-[#142B49] py-2 pl-2 pr-3.5 text-white shadow-2xl shadow-[#142B49]/35 ring-2 ring-[#F28C28]/80 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1b3961] sm:right-5 sm:gap-3 sm:py-2.5 sm:pl-2.5 sm:pr-4 cursor-pointer"
        >
          <div className="relative">
            <img
              src="./images/ai-bot-avatar.jpg"
              alt="AI Campus Planner Avatar"
              className="h-9 w-9 rounded-full border-2 border-[#F28C28] object-cover transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
            />
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#142B49] bg-emerald-400" />
          </div>
          <div className="text-left">
            <p className="text-xs font-extrabold leading-none">AI Campus Planner</p>
            <p className="mt-1 hidden text-[10px] font-semibold text-[#F28C28] sm:block">
              Ask about school upgrades
            </p>
          </div>
        </button>
      )}

      {/* AI Chatbot Window (dvh & safe-area friendly for iPhone Safari) */}
      {chatOpen && (
        <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-[min(480px,74dvh)] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-3xl border border-[#142B49]/20 bg-white shadow-2xl sm:right-5">
          {/* Header */}
          <div className="flex items-center justify-between bg-[#142B49] px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <img
                src="./images/ai-bot-avatar.jpg"
                alt="THE RENOVATIONS AI"
                className="h-10 w-10 rounded-xl border border-[#F28C28] object-cover"
              />
              <div>
                <h3 className="text-sm font-bold leading-tight">THE RENOVATIONS AI</h3>
                <p className="text-[11px] text-emerald-300">● Online • Custom School Advisor</p>
              </div>
            </div>
            <button
              onClick={() => setChatOpen(false)}
              className="rounded-full bg-white/10 p-1.5 text-white transition hover:bg-white/20 cursor-pointer"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#F5F7FA] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`flex items-end gap-2 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  {msg.sender === 'bot' && (
                    <img
                      src="./images/ai-bot-avatar.jpg"
                      alt="AI"
                      className="h-6 w-6 shrink-0 rounded-full border border-[#F28C28]/60 object-cover"
                    />
                  )}
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                      msg.sender === 'user'
                        ? 'rounded-br-sm bg-[#142B49] text-white'
                        : 'rounded-bl-sm border border-slate-200 bg-white text-[#142B49]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
                {msg.actionLabel && (
                  <button
                    onClick={() => handleActionClick(msg)}
                    className="ml-8 mt-1.5 inline-flex items-center gap-1 rounded-xl bg-[#F28C28] px-3 py-1.5 text-[11px] font-bold text-white shadow transition hover:bg-[#df7b18] cursor-pointer"
                  >
                    {msg.actionLabel}
                    <ArrowRight className="h-3 w-3" />
                  </button>
                )}
              </div>
            ))}
          </div>

          {/* Quick Prompt Chips */}
          <div className="flex gap-1.5 overflow-x-auto border-t border-slate-200 bg-white px-3 py-2">
            {QUICK_PROMPTS.map((chip) => (
              <button
                key={chip}
                onClick={() => sendMessage(chip)}
                className="shrink-0 rounded-full border border-[#142B49]/15 bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold text-[#142B49] transition hover:border-[#F28C28] hover:bg-[#F28C28]/10 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about labs, paint, classrooms..."
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-base outline-none focus:border-[#F28C28] sm:text-xs"
            />
            <button
              type="submit"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#142B49] text-white transition hover:bg-[#F28C28] cursor-pointer"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
