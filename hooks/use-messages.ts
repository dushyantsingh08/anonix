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
    onData: (message: any) => {

        console.log("Realtime msg:", message);

        if (message.type === "message") {
             queryClient.setQueryData(["messages", roomId], (old: Message[] = []) => {
                if (old.find(m => m.id === message.data.id)) return old;
                return [...old, message.data]
            })
        }
    }
  })


  
  const { mutate: sendMessage, isPending: isSending } = useMutation({
    mutationFn: async (text: string) => {
      const identity = getStoredIdentity()
      const sender = identity?.name || "Anonymous"
      return sendMessageAction(roomId, { sender, text })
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
