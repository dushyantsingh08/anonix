"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMessagesAction, sendMessageAction } from "@/app/message-actions";
import { useRealtime } from "@/lib/realtime-client";
import { Message } from "@/lib/schemas";
import { getStoredIdentity } from "@/lib/identity";
import { useRouter } from "next/navigation";

/* ------------------------------------------------------------------ */
/* Types */
/* ------------------------------------------------------------------ */
type ReactionPayload = {
  messageId: string;
  emoji: string;
};

export function useMessages(roomId: string) {
  const queryClient = useQueryClient();
  const router = useRouter();

  /* ---------------- Messages Query ---------------- */

  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["messages", roomId],
    queryFn: () => getMessagesAction(roomId),
  });

  /* ---------------- Realtime Events ---------------- */

  useRealtime({
    channels: [`chat:${roomId}`],
    events: ["chat.message", "chat.destroy", "chat.reaction"],
    onData: ({ event, data }) => {
      if (event === "chat.message") {
        const newMessage = data as Message;

        queryClient.setQueryData(
          ["messages", roomId],
          (old: Message[] = []) =>
            old.some((m) => m.id === newMessage.id)
              ? old
              : [...old, newMessage]
        );
      }

      if (event === "chat.reaction") {
        const { messageId, emoji, username, timestamp } = data as any;

        queryClient.setQueryData(
          ["messages", roomId],
          (old: Message[] = []) =>
            old.map((m) => {
              if (m.id !== messageId) return m;

              const reactions = m.reactions ?? [];
              const exists = reactions.some(
                (r) => r.emoji === emoji && r.username === username
              );

              return {
                ...m,
                reactions: exists
                  ? reactions.filter(
                      (r) =>
                        !(r.emoji === emoji && r.username === username)
                    )
                  : [...reactions, { emoji, username, timestamp }],
              };
            })
        );
      }

      if (event === "chat.destroy") {
        router.push("/");
      }
    },
  });

  /* ---------------- Send Message Mutation ---------------- */

  const { mutate: sendMessage, isPending: isSending } = useMutation({
    mutationFn: async (text: string) => {
      const identity = getStoredIdentity();
      return sendMessageAction(roomId, {
        sender: identity?.name || "Anonymous",
        color: identity?.color || "emerald",
        text,
      });
    },
    onSuccess: (newMessage) => {
      queryClient.setQueryData(
        ["messages", roomId],
        (old: Message[] = []) =>
          old.some((m) => m.id === newMessage.id)
            ? old
            : [...old, newMessage]
      );
    },
  });

  /* ---------------- Reaction Mutation ---------------- */

  const { mutate: toggleReaction } = useMutation({
    mutationFn: async ({ messageId, emoji }: ReactionPayload) => {
      
      const identity = getStoredIdentity();
      if (!identity) throw new Error("No identity");

      return {
        messageId,
        emoji,
        username: identity.name,
        timestamp: Date.now(),
      };
    },

    onMutate: ({ messageId, emoji }) => {
      const identity = getStoredIdentity();
      if (!identity) return;

      const username = identity.name;
      const timestamp = Date.now();
    
      queryClient.setQueryData(
        ["messages", roomId],
        (old: Message[] = []) =>
          old.map((m) => {
            if (m.id !== messageId) return m;            

            const reactions = m.reactions ?? [];
            const exists = reactions.some(
              (r) => r.emoji === emoji && r.username === username
            );

            return {
              ...m,
              reactions: exists
                ? reactions.filter(
                    (r) =>
                      !(r.emoji === emoji && r.username === username)
                  )
                : [...reactions, { emoji, username, timestamp }],
            };
          })
      );
    },
  });

  /* ---------------- API ---------------- */

  return {
    messages,
    isLoading,
    sendMessage,
    isSending,
    toggleReaction,
  };
}