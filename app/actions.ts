"use server"

import { redis } from "@/lib/redis";

export async function createRoomAction() {
  const roomId = Math.random().toString(36).substring(2, 11);
  const roomKey = `room:${roomId}`;
  
  await redis.set(roomKey, { createdAt: Date.now() }, { ex: 600 });
  
  return roomId;
}

export async function destroyRoomAction (roomId : string){
  try {
    const roomKey = `room:${roomId}`;
    await redis.del(roomKey);
    return true;
  } catch (error) {
    console.error("Error destroying room:", error);
    return false;
  } 
}

export async function verifyRoomAction(roomId: string) {
  const roomKey = `room:${roomId}`;
  const exists = await redis.exists(roomKey);
  return exists === 1;
}

export async function checkRoomStatus(roomId: string) {
    const data = await redis.get(`room:${roomId}`) as { createdAt: number } | null;
    
    if (!data) {
        return { exists: false, timeLeft: 0, createdAt: 0 };
    }

    const { createdAt } = data;
    const now = Date.now();
    const elapsed = (now - createdAt) / 1000;
    const timeLeft = Math.max(0, 600 - elapsed); 

    return { exists: true, timeLeft, createdAt };
}

