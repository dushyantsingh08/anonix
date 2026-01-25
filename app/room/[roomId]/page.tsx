"use client";

import { useState, use } from "react";
import { Header } from "@/components/Header";
import {MessageInput} from "@/components/MessageInput";
export default function Room({ params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = use(params);
 
    return (
        <div className="h-screen w-full bg-black flex flex-col text-white isolate">
            {/*header*/}
            <Header roomId={roomId} initialTimeLeft={600} />
            {/*body*/}
            <div className="flex-1 overflow-y-auto pb-24 p-4 space-y-4">
                <div className="text-zinc-500 text-sm text-center mt-10">No messages yet...</div>
            </div>
            {/*footer*/}
            <MessageInput />
        </div>
    );
}       