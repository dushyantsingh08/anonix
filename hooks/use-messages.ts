"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { getMessagesAction, sendMessageAction } from "@/app/message-actions"
import { useRealtime } from "@/lib/realtime-client"
import { useEffect } from "react"
import { Message } from "@/lib/schemas"
import { getStoredIdentity } from "@/lib/identity"

export function useMessages(roomId: string) {
  const queryClient = useQueryClient()
  
  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["messages", roomId],
    queryFn: () => getMessagesAction(roomId),
  })

  useRealtime({
    channels: [`chat:${roomId}`],
    events: ["chat.message"],
    onData: (event: any) => {
        console.log("Realtime event:", event);

        if (event.type === "chat.message") {
             const newMessage = event.data;
             queryClient.setQueryData(["messages", roomId], (old: Message[] = []) => {
                if (old.some(m => m.id === newMessage.id)) return old;
                return [...old, newMessage]
            })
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
