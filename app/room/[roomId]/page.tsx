import { Header } from "@/components/Header";
import { MessageInput } from "@/components/MessageInput";
import { RoomMessageList } from "@/components/RoomMessageList";
import { checkRoomStatus } from "@/app/actions";
import { redirect } from "next/navigation";

export default async function Room({ params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;

    // Server-side check for room validity and fetching expiration
    const { exists, createdAt } = await checkRoomStatus(roomId);

    if (!exists) {
        redirect("/");
    }

    const expiresAt = createdAt + 600000; // 10 minutes from creation

    return (
        <div className="h-screen w-full bg-black flex flex-col text-white isolate">
            {/*header*/}
            <Header roomId={roomId} expiresAt={expiresAt} />
            <RoomMessageList roomId={roomId} />
            {/*footer*/}
            <MessageInput roomId={roomId} />
        </div>
    );
}