"use client";

import { Message } from "../lib/schemas";
import { parseMessage } from "@/lib/parse-message";
import { useMessages } from "@/hooks/use-messages";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const EMOJIS = ["👍", "❤️", "😂", "😮", "😢", "🎉", "👏"];

// Map for safe tailwind classes
const colorVariants: Record<string, string> = {
  emerald: "bg-emerald-500/20 border-emerald-500/30 text-emerald-100",
  amber: "bg-amber-500/20 border-amber-500/30 text-amber-100",
  blue: "bg-blue-500/20 border-blue-500/30 text-blue-100",
  orange: "bg-orange-500/20 border-orange-500/30 text-orange-100",
  violet: "bg-violet-500/20 border-violet-500/30 text-violet-100",
  indigo: "bg-indigo-500/20 border-indigo-500/30 text-indigo-100",
  green: "bg-green-500/20 border-green-500/30 text-green-100",
  rose: "bg-rose-500/20 border-rose-500/30 text-rose-100",
  teal: "bg-teal-500/20 border-teal-500/30 text-teal-100",
  cyan: "bg-cyan-500/20 border-cyan-500/30 text-cyan-100",
  lime: "bg-lime-500/20 border-lime-500/30 text-lime-100",
  fuchsia: "bg-fuchsia-500/20 border-fuchsia-500/30 text-fuchsia-100",
  yellow: "bg-yellow-500/20 border-yellow-500/30 text-yellow-100",
  purple: "bg-purple-500/20 border-purple-500/30 text-purple-100",
  pink: "bg-pink-500/20 border-pink-500/30 text-pink-100",
  stone: "bg-stone-500/20 border-stone-500/30 text-stone-100",
};

// Simple logo component
const Logo = () => (
  <div className="flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500">
    <span className="text-xs font-bold text-white">C</span>
  </div>
);

export function MessageBody({
  message,
  isMe,
}: {
  message: Message;
  isMe: boolean;
}) {
  const isSystem = message.sender === "System";
  const textRef = useRef<HTMLDivElement>(null);
  const [textDimensions, setTextDimensions] = useState({ width: 0, height: 0 });
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [showReactionsPopup, setShowReactionsPopup] = useState(false);

  useEffect(() => {
    if (textRef.current) {
      const { width, height } = textRef.current.getBoundingClientRect();
      setTextDimensions({ width, height });
    }
  }, [message.text]);

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="px-4 py-2 bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-full flex items-center gap-2">
          <Logo />
          <span className="text-xs text-zinc-400 uppercase tracking-wider">
            {message.text}
          </span>
        </div>
      </div>
    );
  }

  const colorClass = colorVariants[message.color] || colorVariants.emerald;
  const { toggleReaction } = useMessages(message.roomId);

  // Get stored identity for current user
  const getCurrentUsername = () => {
    if (typeof window === 'undefined') return null;
    const identity = localStorage.getItem('chat-identity');
    return identity ? JSON.parse(identity).name : null;
  };

  const currentUser = getCurrentUsername();

  // Group reactions by emoji with count and users
  const groupedReactions = (message.reactions || []).reduce((acc, reaction) => {
    if (!acc[reaction.emoji]) {
      acc[reaction.emoji] = {
        count: 0,
        users: [],
        emoji: reaction.emoji
      };
    }
    acc[reaction.emoji].count++;
    if (!acc[reaction.emoji].users.includes(reaction.username)) {
      acc[reaction.emoji].users.push(reaction.username);
    }
    return acc;
  }, {} as Record<string, { count: number; users: string[]; emoji: string }>);

  const reactionsList = Object.values(groupedReactions);
  
  // Check if current user has reacted with any emoji
  const getUserReaction = () => {
    if (!currentUser) return null;
    return (message.reactions || []).find(r => r.username === currentUser);
  };

  const userReaction = getUserReaction();

  const handleEmojiClick = (emoji: string) => {
    toggleReaction({ messageId: message.id, emoji });
    setShowEmojiBar(false);
  };

  const handleTextClick = (e: React.MouseEvent) => {
    // Only show emoji bar on text click, not on link clicks
    if ((e.target as HTMLElement).tagName !== 'A') {
      setShowEmojiBar(!showEmojiBar);
    }
  };

  // Calculate emoji bar position to stay within bounds
  const calculateBarPosition = () => {
    const barWidth = 280; // Approximate width of emoji bar
    const barHeight = 48; // Approximate height of emoji bar
    const padding = 20; // Safe padding from edges
    
    let top = textDimensions.height / 2 - barHeight / 2;
    let left = 0;
    
    if (isMe) {
      // For own messages, align to left of text
      left = -barWidth - padding;
    } else {
      // For others' messages, align to right of text
      left = textDimensions.width + padding;
    }
    
    // Ensure bar stays within viewport bounds (simplified check)
    return { top, left };
  };

  const barPosition = calculateBarPosition();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex flex-col mb-6 w-full ${isMe ? "items-end" : "items-center"}`}
    >
      <div className={`flex items-center gap-3 max-w-[85%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
        {/* Avatar */}
        <div className={`relative shrink-0 ${isMe ? "order-0" : "order-1"}`}>
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${
            isMe 
              ? "from-orange-500 to-amber-500" 
              : "from-blue-500 to-cyan-500"
          } flex items-center justify-center text-sm font-bold text-white shadow-lg border-2 border-white/20`}>
            {message.sender.substring(0, 1).toUpperCase()}
          </div>
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isMe ? "items-end" : "items-start"} flex-1`}>
          {/* Sender Name */}
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-medium text-zinc-300">
              {message.sender}
            </span>
            <span className="text-[10px] text-zinc-500">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          {/* Message Bubble */}
          <div className="relative" ref={textRef}>
            <div
              className={`
                relative px-4 py-3 border shadow-lg backdrop-blur-md
                ${colorClass}
                ${isMe ? "rounded-2xl rounded-br-sm" : "rounded-2xl rounded-bl-sm"}
                transition-all duration-200
                cursor-pointer
              `}
              onClick={handleTextClick}
            >
              {/* Message Text */}
              <div className="relative">
                <p className="text-sm leading-relaxed whitespace-pre-wrap break-words pr-8">
                  {parseMessage(message.text).map((part, i) => {
                    if (part.type === "link") {
                      const href = part.value.startsWith("http")
                        ? part.value
                        : `https://${part.value}`;

                      return (
                        <a
                          key={i}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 underline"
                        >
                          {part.value}
                        </a>
                      );
                    }

                    return (
                      <span key={i} className="text-zinc-100">
                        {part.value}
                      </span>
                    );
                  })}
                </p>
                
              </div>

              {/* Reactions - Classic style */}
              {reactionsList.length > 0 && (
                <div 
                  className={`absolute ${isMe ? '-left-2' : '-right-2'} -bottom-2 flex items-center gap-1 cursor-pointer z-10`}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent triggering text click
                    setShowReactionsPopup(true);
                  }}
                >
                  <div className="flex items-center border border-zinc-700/50 rounded-full px-3 mt-5 h-6 gap-2 shadow-md">
                    <div className="flex items-center gap-1">
                      {reactionsList.slice(0, 2).map((reaction, index) => (
                        <div key={index} className="flex items-center gap-1">
                          <span className="text-sm">{reaction.emoji}</span>
                          {reaction.count > 1 && (
                            <span className="text-xs text-zinc-300">{reaction.count}</span>
                          )}
                        </div>
                      ))}
                    </div>
                    {reactionsList.length > 2 && (
                      <span className="text-xs text-zinc-400">+{reactionsList.length - 2}</span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Emoji Bar */}
            <AnimatePresence>
              {showEmojiBar && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{
                    position: 'absolute',
                    top: `${barPosition.top}px`,
                    left: `${barPosition.left}px`,
                  }}
                  className="z-50"
                >
                  <div className="flex items-center bg-zinc-900 border border-zinc-700 rounded-full px-3 py-2 shadow-xl">
                    <div className="flex gap-1">
                      {EMOJIS.map((emoji) => (
                        <button
                          key={emoji}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEmojiClick(emoji);
                          }}
                          className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-zinc-800 transition-all hover:scale-110"
                        >
                          <span className="text-lg">{emoji}</span>
                        </button>
                      ))}
                    </div>
                    {userReaction && (
                      <div className="ml-2 pl-2 border-l border-zinc-700">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleReaction({ messageId: message.id, emoji: userReaction.emoji });
                            setShowEmojiBar(false);
                          }}
                          className="text-xs text-zinc-400 hover:text-red-400 px-2 py-1 hover:bg-red-500/10 rounded transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Reactions Modal */}
      <AnimatePresence>
        {showReactionsPopup && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60"
              onClick={() => setShowReactionsPopup(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-80 max-w-[90vw]"
            >
              <div className="bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="p-4 border-b border-zinc-800 bg-zinc-900/90">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Logo />
                      <h3 className="text-base font-medium text-zinc-200">Reactions</h3>
                    </div>
                    <button
                      onClick={() => setShowReactionsPopup(false)}
                      className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-zinc-300"
                    >
                      ✕
                    </button>
                  </div>
                  <p className="text-xs text-zinc-400 mt-1">All reactions on this message</p>
                </div>
                
                {/* Reactions List */}
                <div className="p-4 max-h-64 overflow-y-auto">
                  {reactionsList.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">😶</div>
                      <p className="text-sm text-zinc-400">No reactions yet</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {reactionsList.map((reaction, index) => {
                        const isUserReaction = userReaction?.emoji === reaction.emoji;
                        return (
                          <div 
                            key={index} 
                            className="flex items-center justify-between p-3 rounded-lg bg-zinc-800/30 border border-zinc-700/30"
                          >
                            <div className="flex items-center gap-3">
                              <div className="relative">
                                <span className="text-2xl">{reaction.emoji}</span>
                                {isUserReaction && (
                                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full flex items-center justify-center">
                                    <span className="text-[8px] text-white">✓</span>
                                  </div>
                                )}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-zinc-200">
                                  {reaction.count} {reaction.count === 1 ? 'reaction' : 'reactions'}
                                </div>
                                <div className="text-xs text-zinc-400">
                                  {reaction.users.slice(0, 2).join(', ')}
                                  {reaction.users.length > 2 && ` +${reaction.users.length - 2}`}
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                handleEmojiClick(reaction.emoji);
                                if (isUserReaction) {
                                  setShowReactionsPopup(false);
                                }
                              }}
                              className={`px-3 py-1 text-xs rounded-md transition-colors ${
                                isUserReaction
                                  ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                  : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
                              }`}
                            >
                              {isUserReaction ? 'Remove' : 'React'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Quick React Footer */}
                <div className="p-4 border-t border-zinc-800 bg-zinc-900/90">
                  <p className="text-xs text-zinc-400 mb-2">Quick react</p>
                  <div className="flex gap-2">
                    {EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => {
                          handleEmojiClick(emoji);
                          setShowReactionsPopup(false);
                        }}
                        className={`w-10 h-10 flex items-center justify-center rounded-lg transition-all ${
                          userReaction?.emoji === emoji
                            ? 'bg-amber-500/20 border border-amber-500/30'
                            : 'bg-zinc-800 hover:bg-zinc-700 border border-zinc-700'
                        }`}
                      >
                        <span className="text-xl">{emoji}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}