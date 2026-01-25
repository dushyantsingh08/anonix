"use client";

import { useState, useEffect, useCallback } from "react";
import { Copy, Check, LucideBomb, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useRoomActions } from "../hooks/use-room-actions";

interface HeaderProps {
  roomId: string;
  expiresAt: number; // Expecting a Timestamp (Date.now() + 10 mins)
  currentUserName: string | null;
  isCreator: boolean;
}

export function Header({ roomId, expiresAt, currentUserName, isCreator }: HeaderProps) {
  const { destroyRoom } = useRoomActions();
  const router = useRouter();
  const [copied, setCopied] = useState(false);

  // Helper to calculate difference between NOW and Expiry
  const calculateTimeLeft = useCallback(() => {
    const now = Date.now();
    const difference = expiresAt - now;
    return Math.max(0, Math.floor(difference / 1000));
  }, [expiresAt]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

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

  const handleLeave = () => {
    router.replace("/");
  };

  useEffect(() => {
    // Check immediately if expired
    if (calculateTimeLeft() <= 0) {
      alert("Room expired");
      router.replace("/");
      return;
    }

    const timer = setInterval(() => {
      const remaining = calculateTimeLeft();
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        alert("Room expired");
        router.replace("/");
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft, router]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="p-4 flex justify-between bg-zinc-900 border-b border-zinc-800">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-sm">
          <span className="font-medium text-zinc-500 uppercase tracking-wider">
            Room ID
          </span>
          <span className="font-mono font-medium tracking-widest text-emerald-200/90 bg-zinc-800/80 border border-zinc-700/50 px-3 py-1.5 rounded-xl shadow-sm select-all">
            {roomId}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className={`h-8 px-3 flex items-center justify-center rounded-md transition-all duration-200 cursor-pointer border border-transparent ${copied
              ? "bg-orange-600 text-white scale-95"
              : "text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-zinc-700 active:scale-95"
            }`}
        >
          {copied ? (
            <div className="flex items-center gap-1.5 font-medium text-xs">
              <Check className="w-3.5 h-3.5 animate-pop" />
              <span>COPIED</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 font-medium text-xs">
              <Copy className="w-3.5 h-3.5" />
              <span>COPY</span>
            </div>
          )}
        </button>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 text-sm">
          <span className={`font-medium text-zinc-500 uppercase tracking-wider ${timeLeft < 60 ? "text-red-500 animate-pulse" : ""}`}>
            Self-Destruct
          </span>
          <span className={`
               font-mono font-medium tracking-widest px-3 py-1.5 rounded-xl shadow-sm border
               ${timeLeft < 60
              ? "text-red-200 bg-red-950/30 border-red-500/50 animate-pulse"
              : "text-emerald-200/90 bg-zinc-800/80 border-zinc-700/50"
            }
           `}>
            {formatTime(timeLeft)}
          </span>
        </div>

        {isCreator ? (
          <Button
            className="cursor-pointer gap-2 transition-all hover:bg-red-600 font-medium"
            onClick={handleDestroy}
          >
            <LucideBomb className="w-4 h-4" />
            DESTROY ROOM
          </Button>
        ) : (
          <Button
            variant="secondary"
            className="cursor-pointer gap-2 transition-all hover:bg-zinc-700 font-medium"
            onClick={handleLeave}
          >
            <LogOut className="w-4 h-4" />
            LEAVE
          </Button>
        )}
      </div>
    </div>
  );
}