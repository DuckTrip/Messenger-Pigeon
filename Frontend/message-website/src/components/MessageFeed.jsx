import { useEffect, useState, useRef } from "react";
import { useSocket } from "./SocketContext";

export default function MessageFeed() {
  const { client, isConnected } = useSocket();
  const [messages, setMessages] = useState([]);

  // Using refs to calculate how far from the bottom of a container the client is
  const bottomRef = useRef(null);
  const scrollRef = useRef(null);
  const nearBottomRef = useRef(null);

  // This ref is used to start at the bottom of the chat room
  const initialMessages = useRef(true);

  /* Calculates how far from the bottom of a container the 
   * user is and determines if the container should scroll
   * down whenever a change happens to the messages State */
  const handleScroll = () => {
    const container = scrollRef.current;
    if (!container) return;

    const distFromBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight;

    nearBottomRef.current = distFromBottom < 100;
  }

  useEffect(() => {
    if (messages.length === 0) return;

    if (initialMessages.current) {
      bottomRef.current.scrollIntoView({ behavior: 'instant' });
      initialMessages.current = false;
    }
    if (nearBottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);


  // Connects to the processor to call chat log
  useEffect(() => {
    if (!isConnected || !client) return;

    // TODO: Hide subscribe destination
    const subscribtion = client.subscribe("/topic/messages", (frame) => {
      const messageList = JSON.parse(frame.body);
      setMessages(messageList);
    });

    client.publish({
      destination: "/app/chat.sync" // TODO: Hide destination path
    })
    return () => subscribtion.unsubscribe();

  }, [isConnected, client]);

  return (
    <div ref={scrollRef} onScroll={handleScroll} className="grow overflow-y-auto scrollbar-none p-4 justify-end gap-4"> {/* Sets this div as a prop for scrollRef and calls handleScroll */}
      {/* Maps messages */}
      {messages.map((msg, index) => (
        <div key={index} className="flex items-start py-2.5 gap-2">
          <div className="h-10 w-10 rounded-full bg-indigo-400 shrink-0" /> {/* TODO: Give different colors to different users */}
          <div>
            <div className="flex items-baseline gap-2"> {/* Align both username and timestamp*/}
              <span className="font-semibold text-white hover:underline cursor-pointer">{msg.username}</span> {/* TODO: Make the text clickable and goes to the user profile */}
              <span className="text-xs text-gray-400">{msg.timestamp}</span>
            </div>
            <p className="text-sm text-gray-300 text-left">{msg.message}</p>
          </div>
        </div>))}
      <div ref={bottomRef} />
    </div>
  )

}

