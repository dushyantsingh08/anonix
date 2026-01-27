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
      <DialogTrigger
        className="
          relative px-8 sm:px-10 py-3.5 sm:py-4
          rounded-full
          border border-orange-500/40
          text-orange-200 text-xs sm:text-sm
          uppercase tracking-[0.3em]
          bg-black/40 backdrop-blur
          hover:text-white hover:border-orange-400
          hover:shadow-[0_0_35px_-10px_rgba(249,115,22,0.6)]
          transition-all duration-300
        "
      >
        Create Room
      </DialogTrigger>

      <DialogContent
        className="
          w-[95vw] sm:max-w-md
          bg-zinc-950/90 backdrop-blur-xl
          border border-orange-500/20
          text-orange-50
          rounded-2xl
          p-5 sm:p-6
          shadow-[0_0_70px_-20px_rgba(249,115,22,0.4)]
        "
      >
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-lg sm:text-xl font-semibold text-orange-100">
            Start New Session
          </DialogTitle>
          <DialogDescription className="text-sm text-orange-200/60 leading-relaxed">
            Create a temporary, secure room. It self-destructs in 10 minutes.
          </DialogDescription>
        </DialogHeader>

        <div className="py-5">
          <p className="text-sm text-zinc-400 leading-relaxed">
            A unique, one-time link will be generated. Share it securely to start
            chatting anonymously.
          </p>
        </div>

        <DialogFooter className="flex-col gap-3">
          <Button
            type="button"
            onClick={createRoom}
            disabled={loading}
            className="
              w-full h-11
              rounded-lg
              bg-gradient-to-br from-orange-500 to-orange-600
              hover:from-orange-400 hover:to-orange-500
              text-white font-semibold
              shadow-lg shadow-orange-500/30
              hover:shadow-orange-500/50
              transition-all
            "
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creating…
              </>
            ) : (
              "Launch Room"
            )}
          </Button>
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
    setError("")
    const result = await joinRoom(roomId)
    if (result?.error) setError(result.error)
  }

  return (
    <Dialog>
      <DialogTrigger
        className="
          relative px-8 sm:px-10 py-3.5 sm:py-4
          rounded-full
          border border-orange-500/25
          text-orange-300/80 text-xs sm:text-sm
          uppercase tracking-[0.3em]
          bg-black/40 backdrop-blur
          hover:text-white hover:border-orange-400
          hover:shadow-[0_0_35px_-10px_rgba(249,115,22,0.5)]
          transition-all
        "
      >
        Join Room
      </DialogTrigger>

      <DialogContent
        className="
          w-[95vw] sm:max-w-md
          bg-zinc-950/90 backdrop-blur-xl
          border border-orange-500/20
          text-orange-50
          rounded-2xl
          p-5 sm:p-6
          shadow-[0_0_70px_-20px_rgba(249,115,22,0.4)]
        "
      >
        <DialogHeader className="space-y-2">
          <DialogTitle className="text-lg sm:text-xl font-semibold text-orange-100">
            Join Session
          </DialogTitle>
          <DialogDescription className="text-sm text-orange-200/60">
            Enter a valid Room ID to connect securely.
          </DialogDescription>
        </DialogHeader>

        <div className="py-5 space-y-2">
          <Input
            value={roomId}
            onChange={(e) => {
              setRoomId(e.target.value)
              setError("")
            }}
            placeholder="e.g. 9xa4b2c1"
            className="
              h-11
              rounded-lg
              bg-zinc-900/60 backdrop-blur
              border border-orange-500/30
              text-orange-100
              placeholder:text-zinc-600
              focus-visible:ring-orange-500/50
              focus-visible:border-orange-400
            "
            onKeyDown={(e) => e.key === "Enter" && handleJoin()}
          />
          {error && (
            <p className="text-xs text-red-500">{error}</p>
          )}
        </div>

        <DialogFooter>
          <Button
            onClick={handleJoin}
            disabled={!roomId.trim() || loading}
            className="
              w-full h-11
              rounded-lg
              bg-zinc-900
              border border-orange-500/30
              text-orange-200 font-medium
              hover:bg-zinc-800 hover:text-orange-100
              transition-all
            "
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Connecting…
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
