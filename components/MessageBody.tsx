import { Message } from "../lib/schemas";
import { getStoredIdentity } from "@/lib/identity";

export function MessageBody({ message }: { message: Message }) {
   
    const isSystem = message.sender === "System";

    if (isSystem) {
        return (
            <div className="flex justify-center my-2">
                <span className="text-xs text-orange-500/50 uppercase tracking-widest">{message.text}</span>
            </div>
        )
    }

    return (
        <div className="flex flex-col gap-1 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-end gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xs font-bold text-zinc-500 shrink-0">
                    {message.sender.substring(0, 2).toUpperCase()}
                </div>

                <div className="flex flex-col max-w-[80%]">
                    <span className="ml-1 mb-1 text-[10px] text-zinc-500 font-medium tracking-wide uppercase">{message.sender}</span>
                    <div className="px-4 py-2 bg-emerald-900/40 border border-emerald-500/20 text-emerald-100 rounded-2xl rounded-bl-sm shadow-sm backdrop-blur-sm">
                        <p className="text-sm leading-relaxed">{message.text}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}