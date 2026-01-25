import { Header } from "@/components/Header";
import { MessageInput } from "@/components/MessageInput";
import { RoomMessageList } from "@/components/RoomMessageList";
import { checkRoomStatus } from "@/app/actions";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Room({ params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;

    // Server-side check for room validity
    const { exists, createdAt, creatorId } = await checkRoomStatus(roomId);

    if (!exists) {
        redirect("/");
    }

    const expiresAt = createdAt + 600000;

    // Get identity for SSR
    const cookieStore = await cookies();
    const identityCookie = cookieStore.get('anonconf_identity');
    let currentUserName = null;
    let currentUserId = null;

    if (identityCookie?.value) {
        try {
            const identity = JSON.parse(identityCookie.value);
            currentUserName = identity.name;
            currentUserId = identity.id;
        } catch (e) {
            // valid JSON error ignore
        }
    }

    const isCreator = currentUserId === creatorId;

    return (
        <div className="h-screen w-full bg-black flex flex-col text-white isolate">
            {/*header*/}
            <Header
                currentUserName={currentUserName}
                roomId={roomId}
                expiresAt={expiresAt}
                isCreator={isCreator}
            />
            <RoomMessageList roomId={roomId} currentUserName={currentUserName} />
            {/*footer*/}
            <MessageInput roomId={roomId} />
        </div>
    );
}