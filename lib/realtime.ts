import { Realtime, InferRealtimeEvents } from "@upstash/realtime"
import { redis } from "./redis"
import { realtimeSchema } from "./schemas"

export const realtime = new Realtime({  
 schema: realtimeSchema,
 redis,
 maxDurationSec : 300,
 history : {
  maxLength:50,
  expireAfterSec: 60,
 }})

export type RealtimeEvents = InferRealtimeEvents<typeof realtime>