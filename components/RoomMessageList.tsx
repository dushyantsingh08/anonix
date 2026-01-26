"use client"

import { getStoredIdentity } from "@/lib/identity"
import { useMessages } from "@/hooks/use-messages"
import { MessageBody } from "@/components/MessageBody"
import { useRef, useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export function RoomMessageList({ roomId, currentUserName }: { roomId: string; currentUserName: string | null }) {
    const { messages, isLoading } = useMessages(roomId)
    const bottomRef = useRef<HTMLDivElement>(null)

    // Fallback to client-side identity if not provided by server
    const [userName, setUserName] = useState<string | null>(currentUserName);

    useEffect(() => {
        if (!userName) {
            const identity = getStoredIdentity();
            if (identity) setUserName(identity.name);
        }
    }, [userName]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages])



    if (isLoading) {
        return (
            <div className="flex-1 flex flex-col scrollbar-hide items-center justify-center p-4 space-y-4 min-h-[50vh]">
                <div className="relative">
                    <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full" />
                    <Loader2 className="w-8 h-8 text-emerald-500 animate-spin relative z-10" />
                </div>
                <div className="flex flex-col items-center gap-1">
                    <span className="text-zinc-500 text-xs font-mono animate-pulse tracking-widest">
                        DECRYPTING HISTORY
                    </span>
                    <span className="text-zinc-700 text-[10px] font-mono">
                        SYNCING KEYSHARDS...
                    </span>
                </div>
            </div>
        )
    }

    if (messages.length === 0) {
        return (
            <div className="flex-1 overflow-y-auto pb-24 p-4 space-y-4 flex items-center justify-center">
                <div className="text-zinc-500 text-sm text-center mt-10">
                    <span className="block mb-1 opacity-50">NO SIGNALS DETECTED</span>
                    <span className="text-xs text-orange-500/30">BE THE FIRST TO BROADCAST</span>
                </div>
            </div>
        )
    }



    return (
        <div className="flex-1 overflow-y-auto pb-24 p-4 space-y-4 scroll-smooth max-w-2xl mx-auto w-full scrollbar-hide">
            {messages.map((message) => (
                <MessageBody
                    key={message.id}
                    message={message}
                    isMe={message.sender === userName}
                />
            ))}
            <div ref={bottomRef} />
        </div>
    )
}
