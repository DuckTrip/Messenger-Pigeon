import ChatInputBox from "./ChatInputBox"
import MessageFeed from "./MessageFeed";

export default function ChatBox({ username }) {

  return (
    <div className="flex grow flex-col bg-neutral-800"> {/* Entire Chat Stream Wrapper */}
      <div className="flex items-center h-12 border-b border-neutral-950 px-4 bg-neutral-900"> {/* Header Box */}
        <div className="flex-auto font-bold text-white text-center"> {/* Center the header text */}
          Person 1 Chat Room
        </div>
      </div>
      <div className="h-1/2 grow flex flex-col"> {/* Chat Room Wrapper */}
        <MessageFeed />
        <ChatInputBox username={username} />
      </div>

    </div >
  )
}
