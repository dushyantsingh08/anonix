"use client";
import { useState, useRef, useEffect } from "react";
import { Send, Smile } from "lucide-react";
import { useMessages } from "@/hooks/use-messages";
import EmojiPicker, { EmojiClickData , Theme } from "emoji-picker-react";

export function MessageInput({ roomId }: { roomId: string }) {
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const emojiRef = useRef<HTMLDivElement>(null);

  const { sendMessage, isSending: mutationIsSending } = useMessages(roomId);
  const [isAnimating, setIsAnimating] = useState(false);

  const isSending = mutationIsSending || isAnimating;

  // ✅ Hide emoji picker on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target as Node)) {
        setShowEmoji(false);
      }
    };

    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSend = () => {
    if (!text.trim() || isSending) return;

    setIsAnimating(true);

    sendMessage(text, {
      onSuccess: () => setText(""),
      onSettled: () => setIsAnimating(false),
    });
  };

  const onEmojiClick = (emojiData: EmojiClickData) => {
    setText((prev) => prev + emojiData.emoji);
    inputRef.current?.focus();
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black to-transparent z-50">
      <div className="mx-auto max-w-2xl w-full relative">
        {/* Emoji Picker */}
        {showEmoji && (
          <div ref={emojiRef} className="absolute bottom-16 left-4 z-50">
            <EmojiPicker
              theme={Theme.DARK}
              onEmojiClick={onEmojiClick}
              searchDisabled
              lazyLoadEmojis
            />
          </div>
        )}

        <div
          className="
            w-full flex items-center rounded-full shadow-lg 
            bg-zinc-800 border border-zinc-700/50 
            p-1.5 transition-all duration-300
            focus-within:ring-2 focus-within:ring-orange-500/20
          "
        >
          {/* Emoji Toggle Button */}
          <button
            type="button"
            onClick={() => setShowEmoji((v) => !v)}
            className="ml-2 text-zinc-400 hover:text-white transition"
          >
            <Smile className="w-5 h-5" />
          </button>

          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Send a message..."
            className="
              flex-1 bg-transparent border-none focus:ring-0 focus:outline-none 
              text-zinc-100 placeholder:text-zinc-400 
              px-3 min-w-0 font-medium
            "
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }

              if (e.key === " " && showEmoji) {
                setShowEmoji(false);
              }
            }}
            maxLength={500}
          />

          <div className="absolute right-14 text-[10px] text-zinc-500 font-mono pointer-events-none">
            {text.length}/500
          </div>

          <button
            onClick={handleSend}
            disabled={!text.trim() || isSending}
            className={`
              ml-2 rounded-full w-10 h-10 flex items-center justify-center 
              bg-[#F05800] text-white shadow-md
              transition-all duration-200
              ${
                text.trim()
                  ? "hover:bg-[#ff6a13] hover:scale-105 active:scale-90"
                  : "opacity-50 cursor-not-allowed"
              }
            `}
          >
            <Send
              className={`w-4 h-4 transition-transform duration-300 ${
                isSending ? "translate-x-1 -translate-y-1 opacity-0" : ""
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
