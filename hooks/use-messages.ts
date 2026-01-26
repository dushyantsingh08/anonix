"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getMessagesAction, sendMessageAction } from "@/app/message-actions"
import { useRealtime } from "@/lib/realtime-client"
import { useEffect } from "react"
import { Message } from "@/lib/schemas"
import { getStoredIdentity } from "@/lib/identity"
import { useRouter } from "next/navigation"

export function useMessages(roomId: string) {
  const queryClient = useQueryClient()
  
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["messages", roomId],
    queryFn: () => getMessagesAction(roomId),
  })

  const router = useRouter()

  useRealtime({
    channels: [`chat:${roomId}`],
    events: ["chat.message", "chat.destroy"],
    onData: ({ event, data }) => {
        console.log("Realtime event:", event, data);

        if (event === "chat.message") {
             const newMessage = data;
             queryClient.setQueryData(["messages", roomId], (old: Message[] = []) => {
                if (old.some(m => m.id === newMessage.id)) return old;
                return [...old, newMessage]
            })
        }
        
        if (event === "chat.destroy") {
            router.push("/")
        }
    }
  })


  
  const { mutate: sendMessage, isPending: isSending } = useMutation({
    mutationFn: async (text: string) => {
      const identity = getStoredIdentity()
      const sender = identity?.name || "Anonymous"
      const color = identity?.color || "emerald"
      return sendMessageAction(roomId, { sender, text, color })
    },
    onSuccess: (newMessage) => {

       queryClient.setQueryData(["messages", roomId], (old: Message[] = []) => {
             if (old.find(m => m.id === newMessage.id)) return old;
             return [...old, newMessage]
       })
    },
  })

  return {
    messages,
    isLoading,
    sendMessage,
    isSending,
  }
}
