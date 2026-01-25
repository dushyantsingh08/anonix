"use server"

import { redis } from "@/lib/redis";
import { realtime } from "@/lib/realtime";
import { Message, messageSchema, CreateMessageBody } from "@/lib/schemas";

export async function getMessagesAction(roomId: string): Promise<Message[]> {
  const key = `room:${roomId}:messages`;
  const rawMessages = await redis.lrange(key, 0, -1);
  return rawMessages.map((msg) => {
      if (typeof msg === 'object') return msg;
      try {
          return JSON.parse(msg as string);
      } catch (e) {
          return null; 
      }
  }).filter(Boolean) as Message[];
}

export async function sendMessageAction(roomId: string, messageData: CreateMessageBody) {
  const message: Message = {
    id: crypto.randomUUID(),
    color: messageData.color,
    roomId,
    sender: messageData.sender,
    text: messageData.text,
    timestamp: Date.now(),
  };

  const key = `room:${roomId}:messages`;
 
  await redis.rpush(key, JSON.stringify(message));
  await redis.expire(key, 600);
  
  await realtime.channel(`chat:${roomId}`).emit("chat.message", message); 

  return message;
}
