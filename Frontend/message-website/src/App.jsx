import { useState } from "react";
import Contacts from "./components/Contacts"
import ChatBox from "./components/ChatBox"
import SocketProvider from "./components/SocketContext"
// Using tailwind formating
function App() {
  const [username, setUsername] = useState('William'); // Initialize username to William
  return (
    // SocketProvider wraps other components so all
    // other components can use SocketContext values
    // no matter how many layers are between
    <SocketProvider>
      <div className="flex h-dvh w-full overflow-hidden font-sans text-gray-200 antialiased">
        <Contacts username={username} setUsername={setUsername} />
        <ChatBox username={username} />
      </div>
    </SocketProvider>
  );
}

export default App
