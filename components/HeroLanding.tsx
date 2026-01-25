"use client"

import { useRouter } from "next/navigation"
import { CreateRoomDialog, JoinRoomDialog } from "@/components/RoomDialog"

export function HeroLanding() {
  const router = useRouter()

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black overflow-hidden">
  
      <div className="absolute inset-0 bg-radial-gradient from-orange-500/10 via-transparent to-transparent" />

      <div className="relative z-10 text-center max-w-6xl mx-auto px-4 sm:px-6">
      
        <div className="mb-12 sm:mb-16">
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.9] mb-6">
            <span className="bg-gradient-to-b from-orange-300 via-orange-500 to-orange-700 bg-clip-text text-transparent">
              Anonix
            </span>
          </h1>

          <h2 className="text-sm sm:text-base md:text-lg lg:text-xl font-light text-orange-200/80 tracking-[0.25em] uppercase">
            Ephemeral · Secure · Private
          </h2>

          <div className="w-24 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent mx-auto mt-6" />
        </div>

     
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-orange-100/60 font-light max-w-3xl mx-auto mb-14 leading-relaxed">
          Private, self-destructing chat rooms that disappear after 10 minutes.
          No accounts. No history. Just secure conversations.
        </p>

       
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <CreateRoomDialog />
          <JoinRoomDialog />
        </div>

      
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-orange-500/20">
          <div>
            <h3 className="text-sm font-semibold text-orange-200 mb-2">
              Self-Destructing
            </h3>
            <p className="text-xs text-orange-100/60">
              Rooms expire automatically after 10 minutes
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-orange-200 mb-2">
              No Accounts
            </h3>
            <p className="text-xs text-orange-100/60">
              Jump straight into conversations
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-orange-200 mb-2">
              Real-Time
            </h3>
            <p className="text-xs text-orange-100/60">
              Instant delivery with live presence
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
