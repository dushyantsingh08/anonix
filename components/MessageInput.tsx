"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { useMessages } from "@/hooks/use-messages";

export function MessageInput({ roomId }: { roomId: string }) {
  const [text, setText] = useState("");
  const { sendMessage, isSending: mutationIsSending } = useMessages(roomId);
  const [isAnimating, setIsAnimating] = useState(false);

  const isSending = mutationIsSending || isAnimating;

  const handleSend = () => {
    if (!text.trim() || isSending) return;

    setIsAnimating(true);

    sendMessage(text, {
      onSuccess: () => {
        setText("");
      },
      onSettled: () => {
        setIsAnimating(false);
      }
    });
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black to-transparent z-50">
      <div className="mx-auto max-w-2xl w-full">
        <div className="
            w-full flex items-center rounded-full shadow-lg 
            bg-zinc-800 border border-zinc-700/50 
            p-1.5 transition-all duration-300
            focus-within:ring-2 focus-within:ring-orange-500/20 focus-within:border-orange-500/50
        ">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Send a message..."
            className="
                flex-1 bg-transparent border-none focus:ring-0 focus:outline-none 
                text-zinc-100 placeholder:text-zinc-400 
                pl-4 min-w-0 font-medium
            "
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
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
                transition-all duration-200 ease-in-out
                ${text.trim()
                ? "hover:bg-[#ff6a13] hover:scale-105 active:scale-90 cursor-pointer"
                : "opacity-50 cursor-not-allowed grayscale"
              }
            `}
          >
            <Send
              className={`w-4 h-4 transition-transform duration-300 ease-out ${isSending ? "translate-x-1 -translate-y-1 opacity-0" : ""
                }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}