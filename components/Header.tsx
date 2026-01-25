
"use client";

import { useState, useEffect } from "react";
import { Copy, Check, LucideBomb } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useRoomActions } from "../hooks/use-room-actions";

export function Header({ roomId, initialTimeLeft }: { roomId: string, initialTimeLeft: number }) {
  const {destroyRoom} = useRoomActions();
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  
  
  const [timeLeft, setTimeLeft] = useState(initialTimeLeft);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(roomId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch (e) {
      console.error("Copy failed");
    }
  };

  const handleDestroy = async () => {
      await destroyRoom(roomId);
      router.replace("/");
  };


  useEffect(() => {
    if (timeLeft <= 0) {
        alert("Room expired");
        router.replace("/");
        return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, router]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="p-4 flex justify-between bg-zinc-900 border-b border-zinc-800">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-2 text-sm">
  <span className="font-medium uppercase tracking-wider">
    Room ID
  </span>
  <span className="font-mono font-medium tracking-widest text-emerald-200/90 bg-zinc-800/80 border border-zinc-700/50 px-2 py-1 rounded-2xl shadow-sm select-all">
    {roomId}
  </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`w-20 h-8 flex items-center justify-center rounded-md transition-all duration-200 ${
            copied
              ? "bg-[#F05800] text-white scale-95"
              : "text-zinc-400 hover:text-white hover:bg-zinc-800 active:scale-95"
          }`}
        >
          {copied ? (
            <div className="flex items-center gap-1"><Check className="w-4 h-4 animate-pop" /> <div>COPIED</div></div>
          ) : (
            <div className="flex items-center gap-1"><Copy className="w-4 h-4" /> <div>COPY</div></div>
          )}
        </button>
      </div>
      
      <div className="flex items-center gap-4">
        <span className={`font-medium text-sm ${timeLeft < 60 ? "text-red-500 animate-pulse" : "text-white"}`}>
             SELF-DESTRUCT : {formatTime(timeLeft)}
        </span>
        <Button
          size="lg"
          className="cursor-pointer gap-2 transition-all "
          onClick={handleDestroy}
        >
          <LucideBomb className="w-4 h-4" />
           DESTROY ROOM
        </Button>
      </div>
    </div>
  );
}