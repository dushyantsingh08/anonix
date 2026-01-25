"use client"

import { useState } from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"
import { useRoomActions } from "@/hooks/use-room-actions"

export function CreateRoomDialog() {
    const { createRoom, loading } = useRoomActions()

    return (
        <Dialog>
            <DialogTrigger className="px-10 py-4 border border-orange-500/40 text-orange-200 hover:text-white hover:border-orange-400 transition-all duration-300 uppercase tracking-widest text-sm cursor-pointer bg-transparent">
                Create Room
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-zinc-950 border-orange-500/20 text-orange-50 shadow-2xl shadow-orange-500/10">
                <DialogHeader>
                    <DialogTitle className="text-orange-100 text-xl font-bold tracking-tight">Start New Session</DialogTitle>
                    <DialogDescription className="text-orange-200/60">
                        Create a temporary, secure room. It will self-destruct in 10 minutes.
                    </DialogDescription>
                </DialogHeader>
                <div className="flex items-center space-x-2 py-6">
                    <div className="grid flex-1 gap-2">
                        <p className="text-sm text-zinc-400 leading-relaxed">
                            You are about to generate a unique, one-time link. Share it with others to start chatting anonymously.
                        </p>
                    </div>
                </div>
                <DialogFooter className="sm:justify-start gap-2">
                    <Button
                        type="button"
                        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors cursor-pointer"
                        onClick={createRoom}
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Creating...
                            </>
                        ) : (
                            "Launch Room"
                        )}
                    </Button>
                    <DialogClose className="w-full sm:w-auto px-4 py-2 rounded-md hover:bg-white/5 text-orange-200/50 hover:text-orange-200 cursor-pointer transition-colors text-sm font-medium">
                        Cancel
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

export function JoinRoomDialog() {
    const { joinRoom, loading } = useRoomActions()
    const [roomId, setRoomId] = useState("")
    const [error, setError] = useState("")

    const handleJoin = async () => {
        setError("");
        const result = await joinRoom(roomId);
        if (result?.error) {
            setError(result.error);
        }
    }

    return (
        <Dialog>
            <DialogTrigger className="px-10 py-4 border border-orange-500/20 text-orange-300/80 hover:text-white hover:border-orange-400 transition-all duration-300 uppercase tracking-widest text-sm cursor-pointer bg-transparent">
                Join Room
            </DialogTrigger>
            <DialogContent className="sm:max-w-md bg-zinc-950 border-orange-500/20 text-orange-50 shadow-2xl shadow-orange-500/10">
                <DialogHeader>
                    <DialogTitle className="text-orange-100 text-xl font-bold tracking-tight">Join Session</DialogTitle>
                    <DialogDescription className="text-orange-200/60">
                        Enter the Room ID to connect to an existing secure channel.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-6">
                    <div className="grid gap-2">
                        <Input
                            id="roomId"
                            value={roomId}
                            onChange={(e) => {
                                setRoomId(e.target.value);
                                setError("");
                            }}
                            placeholder="e.g. 9xa4b2c1"
                            className="bg-zinc-900/50 border-orange-500/30 text-orange-100 placeholder:text-zinc-600 focus-visible:ring-orange-500/50 h-11"
                            onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                        />
                        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
                    </div>
                </div>
                <DialogFooter className="sm:justify-start gap-2">
                    <Button
                        type="button"
                        className="w-full bg-zinc-800 hover:bg-zinc-700 text-orange-200 font-medium transition-colors border border-white/5 cursor-pointer"
                        onClick={handleJoin}
                        disabled={!roomId.trim() || loading}
                    >
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Connecting...
                            </>
                        ) : (
                            "Connect"
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
