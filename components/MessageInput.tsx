"use client"
import { useState } from "react";
import { Send } from "lucide-react";
export function MessageInput(){

    const [text, setText] = useState("");
    const handleSend = () => {
        if (!text.trim()) return;
        console.log("Sending message:", text);
        setText("");
    };
    
    return(
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black to-transparent">
                        <div className="mx-auto max-w-3xl w-full">
                            <div className="w-full flex items-center rounded-full shadow-sm bg-zinc-900/50 border border-zinc-800 p-1">
                                <input
                                    type="text"
                                    value={text}
                                    onChange={(e) => setText(e.target.value)}
                                    placeholder="Send a message..."
                                    className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-white placeholder:text-zinc-500 pl-4 min-w-0"
                                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!text.trim()}
                                    className={`ml-2 rounded-full w-9 h-9 flex items-center justify-center 
                    bg-[#F05800] text-white transition-opacity
                    ${text.trim() ? "hover:opacity-90" : "opacity-50 cursor-not-allowed"}`}
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
        </div>
    )
}