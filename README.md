![Anonymous Chat Banner](public/assets/project-banner.png)

#  Anonymous Real-Time Chat Application by faltu log

A secure, anonymous, and ephemeral chat application built with Next.js, Upstash Redis, and Realtime capabilities. Create temporary rooms, chat instantly with friends, and watch everything self-destruct when you leave.

##  Features

-   **Instant Room Creation**: Generate a unique, shareable room link with a single click.
-   **Real-Time Messaging**: Powered by Upstash Realtime for sub-second message delivery.
-   **Anonymous Identity**: No login required. Users are assigned random colorful identities (or can choose their own).
-   **Ephemeral & Secure**:
    -   Rooms automatically expire after 10 minutes (configurable).
    -   "Self-Destruct" button for room creators to nuke the chat instantly.
    -   Messages are stored in Redis with TTLs (Time-To-Live).
-   **Modern UI/UX**:
    -   Smooth animations (framer-motion like transitions).
    -   Responsive design.
    -   Glassmorphism effects.
    -   Auto-scrolling chat interface.
    -   Character limit enforcement (100 chars).

##  Architecture

This project uses a modern serverless architecture leveraging Next.js and the Upstash platform.

### Tech Stack

-   **Frontend**: Next.js 15 (App Router), React 19, Tailwind CSS v4
-   **State Management**: TanStack Query (React Query)
-   **Real-Time Engine**: Upstash Realtime (WebSocket/Server-Sent Events)
-   **Database**: Upstash Redis (Serverless Key-Value Store)
-   **Validation**: Zod
-   **Icons**: Lucide React
-   **Language**: TypeScript

### How It Works

1.  **Room Creation**:
    -   When a user clicks "Create Room", a Server Action generates a unique ID.
    -   A key is set in Redis (`room:{id}`) with an expiration time.

2.  **Messaging Flow**:
    -   **Sending**: Users send messages via a Server Action used by `useMutation`.
    -   **Storage**: The message is validated (Zod) and pushed to a Redis List (`room:{id}:messages`).
    -   **Broadcasting**: The server publishes the message to an Upstash Realtime channel (`chat:{id}`).
    -   **Receiving**: Clients connected to the channel via `useRealtime` hook receive the event and update the UI instantly without refreshing.

3.  **Data Persistence**:
    -   `@tanstack/react-query` is used to fetch initial message history and handle optimistic updates for a snappy feel.
    -   Real-time events update the React Query cache directly.

4.  **Destruction**:
    -   If the creator destroys the room or the TTL expires, a `chat.destroy` event is emitted.
    -   All connected clients are automatically redirected to the home page.

## 🛠️ Setup & Installation

Follow these steps to run the project locally.

### Prerequisites

-   Node.js 18+ installed.
-   An [Upstash](https://upstash.com/) account (for Redis and Realtime).

### 1. Clone the repository

```bash
git clone <repository-url>
cd project_0
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env.local` file in the root directory and add your Upstash credentials:

```env
# Upstash Redis REST URL and Token
UPSTASH_REDIS_REST_URL="https://your-db-url.upstash.io"
UPSTASH_REDIS_REST_TOKEN="your-secret-token"
```

*Note: The Realtime client typically uses the same Redis credentials or specific Realtime tokens depending on your Upstash configuration.*

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
├── app/
│   ├── api/            # API Routes (Realtime auth, etc.)
│   ├── room/[id]/      # Dynamic room page
│   ├── actions.ts      # Server Actions (Create, Destroy, Verify logic)
│   └── globals.css     # Global styles & Tailwind
├── components/         # React Components
│   ├── MessageInput.tsx    # Chat input with validation
│   ├── MessageBody.tsx     # Message bubble styling
│   ├── RoomMessageList.tsx # Main chat feed with scroll logic
│   └── ...
├── hooks/
│   ├── use-messages.ts     # Core logic for fetching & listening to messages
│   └── use-room-actions.ts # Room management hooks
├── lib/
│   ├── redis.ts        # Redis client configuration
│   ├── realtime.ts     # Realtime server configuration
│   └── schemas.ts      # Zod validation schemas
└── public/             # Static assets
```

##  Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

##  License

This project is open-source and available under the [MIT License](LICENSE).
