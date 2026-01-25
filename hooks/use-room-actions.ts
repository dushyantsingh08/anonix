"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createRoomAction, verifyRoomAction ,destroyRoomAction } from "@/app/actions";
import { generateAnonymousUser } from "@/lib/identity";
import { toast } from "sonner" ; 

export function useRoomActions() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const createRoom = async () => {
    try {
      setLoading(true);
      // Ensure identity exists before entering
      generateAnonymousUser();
      
      const roomId = await createRoomAction();
      router.push(`/room/${roomId}`);
    } catch (error) {
      console.error("Failed to create room", error);
      // Fallback
    } finally {
      // Don't unset loading to prevent flicker before nav
      // setLoading(false); 
    }
  };

  const joinRoom = async (roomId: string) => {
    if (!roomId.trim()) return;
    
    try {
      setLoading(true);
      const exists = await verifyRoomAction(roomId.trim());
      
      if (exists) {
        generateAnonymousUser();
        router.push(`/room/${roomId.trim()}`);
      } else {
        // Handle error (alert for now if no toast)
        setLoading(false);
        return { error: "Room not found or expired" };
      }
    } catch (error) {
      setLoading(false);
      return { error: "Failed to join room" };
    }
  };

  const destroyRoom = async (roomId : string) => {
    try {
      setLoading(true);
   await destroyRoomAction(roomId)
   router.replace("/")
   router.refresh();
    } catch (error) {
      
    } finally {
      setLoading(false);
    }
  }

  return {
    createRoom,
    joinRoom,
    destroyRoom,
    loading
  };
}
