'use client'

import { Message } from "../lib/schemas";
import { parseMessage } from "@/lib/parse-message";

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

export function MessageBody({
  message,
  isMe,
}: {
  message: Message;
  isMe: boolean;
}) {
  const isSystem = message.sender === "System";

  if (isSystem) {
    return (
      <div className="flex justify-center my-2">
        <span className="text-xs text-orange-500/50 uppercase tracking-widest">
          {message.text}
        </span>
      </div>
    );
  }

  const colorClass = colorVariants[message.color] || colorVariants.emerald;

  return (
    <div
      className={`flex flex-col gap-1 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300 w-full ${isMe ? "items-end" : "items-start"}`}
    >
      <div
        className={`flex items-end gap-2 max-w-[80%] ${isMe ? "flex-row-reverse" : "flex-row"}`}
      >
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-500 shrink-0 ${isMe ? "order-1" : "order-0"}`}
        >
          {message.sender.substring(0, 2).toUpperCase()}
        </div>

        <div className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}>
          <span className="mx-1 mb-1 text-[10px] text-zinc-500 font-medium tracking-wide uppercase">
            {message.sender}
          </span>

          <div
            className={`
                        px-4 py-2 border shadow-sm backdrop-blur-sm
                        ${colorClass}
                        ${isMe ? "rounded-2xl rounded-br-sm" : "rounded-2xl rounded-bl-sm"}
                    `}
          >
            <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">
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
                      className="text-orange-300 underline hover:text-orange-200 break-all"
                    >
                      {part.value}
                    </a>
                  );
                }

                return <span key={i}>{part.value}</span>;
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
