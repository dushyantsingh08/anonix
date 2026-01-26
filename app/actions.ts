"use server"

import { redis } from "@/lib/redis";
import { realtime } from "@/lib/realtime";

import { cookies } from "next/headers";

export async function createRoomAction() {
  const roomId = Math.random().toString(36).substring(2, 11);
  const roomKey = `room:${roomId}`;
  
  const cookieStore = await cookies();
  const identity = cookieStore.get('anonconf_identity');
  let creatorId = null;
  
  if (identity) {
      try {
          creatorId = JSON.parse(identity.value).id;
      } catch (e) {}
  }

  await redis.set(roomKey, { createdAt: Date.now(), creatorId }, { ex: 600 });
  
  return roomId;
}

export async function destroyRoomAction (roomId : string){
  try {
    const roomKey = `room:${roomId}`;
    await redis.del(roomKey);
    await realtime.channel(`chat:${roomId}`).emit("chat.destroy", { isDestroyed: true });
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
    const data = await redis.get(`room:${roomId}`) as { createdAt: number; creatorId?: string } | null;
    
    if (!data) {
        return { exists: false, timeLeft: 0, createdAt: 0, creatorId: null };
    }

    const { createdAt, creatorId } = data;
    const now = Date.now();
    const elapsed = (now - createdAt) / 1000;
    const timeLeft = Math.max(0, 600 - elapsed); 

    return { exists: true, timeLeft, createdAt, creatorId: creatorId || null };
}

