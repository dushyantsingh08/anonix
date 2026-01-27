"use client"

import { useState } from "react"
import { Loader2, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRoomActions } from "@/hooks/use-room-actions"

export function CreateRoomDialog() {
  const { createRoom, loading } = useRoomActions()

  return (
    <Dialog>
      <DialogTrigger className="px-10 py-4 border border-orange-500/40 text-orange-200 hover:text-white hover:border-orange-400 transition-all duration-300 uppercase tracking-widest text-sm cursor-pointer bg-transparent">
        Create Room
      </DialogTrigger>

      <DialogContent
        bottomStickOnMobile={true}
        className="
          group
          sm:max-w-md md:max-w-lg lg:max-w-xl
          w-full
          px-6 py-8
          bg-zinc-950
          border-gray-500/20
          text-orange-50
          shadow-2xl shadow-orange-900/10
          [&_[data-slot=\dialog-close\]]:text-orange-400
          [&_[data-slot=\dialog-close\]]:opacity-0
          group-hover:[&_[data-slot=\dialog-close\]]:opacity-100
          transition-all
        "
      >
        {/* Hover-only X */}
        <DialogClose className="absolute top-4 right-4 hover:text-orange-100">
          <X className="h-5 w-5" />
        </DialogClose>

        <DialogHeader>
          <DialogTitle className="text-white text-2xl text-center font-bold tracking-wider">
            START NEW SESSION
          </DialogTitle>
          <DialogDescription className="text-orange-200/60 text-center mt-2">
            Create a temporary, secure room. It will self-destruct in 10 minutes.
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center space-x-2 py-6">
          <div className="grid flex-1 gap-2">
            <p className="text-sm text-center text-zinc-400 leading-relaxed">
              You are about to generate a unique, one-time link. Share it with others to start chatting anonymously.
            </p>
          </div>
        </div>

        <DialogFooter className="sm:justify-start gap-2 bg-transparent border-none">
          <Button
            type="button"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors cursor-pointer py-3"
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
      <DialogTrigger className="px-10 py-4 border border-orange-500/40 text-orange-200 hover:text-white hover:border-orange-400 transition-all duration-300 uppercase tracking-widest text-sm cursor-pointer bg-transparent">
        Join Room
      </DialogTrigger>

      <DialogContent
        bottomStickOnMobile={true}
        className="
          group
          sm:max-w-md md:max-w-lg lg:max-w-xl
          w-full
          px-6 py-8
          bg-zinc-950
          border-gray-500/20
          text-orange-50
          shadow-2xl shadow-orange-900/10
          [&_[data-slot=\dialog-close\]]:text-orange-400
          [&_[data-slot=\dialog-close\]]:opacity-0
          group-hover:[&_[data-slot=\dialog-close\]]:opacity-100
          transition-all
        "
      >
        {/* Hover-only X */}
        <DialogClose className="absolute top-4 right-4 hover:text-orange-100">
          <X className="h-5 w-5" />
        </DialogClose>

        <DialogHeader>
          <DialogTitle className="text-white text-2xl text-center font-bold tracking-wider">
            JOIN SESSION
          </DialogTitle>
          <DialogDescription className="text-orange-200/60 text-center mt-2">
            Enter the Room ID to connect to an existing secure channel.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-6">
          <Input
            id="roomId"
            value={roomId}
            autoComplete="off"
            onChange={(e) => {
              setRoomId(e.target.value)
              setError("")
            }}
            placeholder="e.g. 9xa4b2c1"
            onKeyDown={(e) => e.key === "Enter" && handleJoin()}
            className="
              h-12 px-2
              bg-zinc-900/50 
              border-orange-500/30 
              text-orange-100 
              placeholder:text-zinc-600 
              focus-visible:ring-orange-500/50 py-2
              focus-visible:ring-offset-0
              
              /* FIX FOR WHITE BACKGROUND BUG ON AUTOFILL/TYPE */
              [&:-webkit-autofill]:bg-zinc-900/50
              [&:-webkit-autofill]:shadow-[0_0_0_100px_#27272a_inset] 
              [&:-webkit-autofill]:-webkit-text-fill-color:theme('colors.orange.100')
            "
          />
          {error && <p className="text-red-500 text-xs mt-1 text-center">{error}</p>}
        </div>

        <DialogFooter className="sm:justify-start gap-2 bg-transparent border-none">
          <Button
            type="button"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-semibold transition-colors cursor-pointer py-3"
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
