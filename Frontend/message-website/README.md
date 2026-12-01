# Mockup/Implementation

![websiteUI](public/WorkingPage.png)

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Components

<!-- toc:start -->
- [Components](#components)
  - [Chat Box](#chat-box)
  - [Chat Input Box](#chat-input-box)
  - [Contacts](#contacts)
  - [Message Feed](#message-feed)
<!-- toc:end -->

### Chat Box

  ```jsx
  import ChatInputBox from "./ChatInputBox"
  import MessageFeed from "./MessageFeed";

  export default function ChatBox({ username }) {

    return (
      <div className="flex grow flex-col bg-neutral-800"> {/*Entire Chat Stream Wrapper */}
        <div className="flex items-center h-12 border-b border-neutral-950 px-4 bg-neutral-900"> {/* Header Box */}
          <div className="flex-auto font-bold text-white text-center"> {/* Center the header text */}
            Person 1 Chat Room
          </div>
        </div>
        <div className="h-1/2 grow flex flex-col"> {/* Chat Room Wrapper*/}
          <MessageFeed />
          <ChatInputBox username={username} />
        </div>
      </div >
    )
  }
  ```

![ChatBoxUI](public/ChatBoxUI.png)

### Chat Input Box

```jsx
import { useState } from "react";
import { useSocket } from "./SocketContext";

export default function ChatInputBox({ username }) {

  const [text, setText] = useState(''); // text value starts as blank

  const { client, isConnected } = useSocket(); // load client

  // function that sends username and text to the processor
  const handleSend = async (e) => {
    e.preventDefault();

    if (!isConnected) return;

    // TEST
    // console.log("Payload", JSON.stringify({ username: username.username.username, message: text, }));

    // TODO: Send file to storage and get a url
    // TODO: Send files urls to processor for mongodo

    // Stomp client sending username and text
    client.publish({
      destination: "/app/chat.send", // where does this go to in the controller
      body: JSON.stringify({
        username: username,
        message: text,
      })
    });
    setText('');
  };

  return (
    <div className="p-4 bg-neutral-800">
      {/* Use the form input element to send info to a database */}
      <form onSubmit={handleSend} className="flex grow gap-0.5">
        {/* One-line textbox */}
        <input
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Message"
          className="w-full rounded-lg bg-neutral-700 px-4 py-2 text-sm text-gray-200 placeholder-gray-400 focus:outline-none"
        />
        {/* file attachent */}
        <label className="relative inline-flex items-center justify-center w-10 h-10 px-4 py-2 rounded-full bg-neutral-700 cursor-pointer hover:bg-neutral-800">
          +
          <input
            type="file"
            id="fileSelect"
            name="fileSelect"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </label>
      </form>
    </div>
  )
}
```

![InputBox](public/InputBar.png)

### Contacts

```jsx
export default function Contacts({ username, setUsername }) {
  const users = ['William', 'Angel', 'Keirwin'] // Temp array with users to test contacts component

  // Following three styles for tailwindcss depending on which user is selected
  const baseUser = "rounded flex-initial border-neutral-950 bg-neutral-800 p-2 font-medium cursor-pointer transition-all ";
  const activeUser = "text-white duration-500";
  const inactiveUser = "text-gray-400 hover:bg-neutral-800/50 transition duration-[0.1s,20s] hover:rounded-2xl hover:text-gray-200 active:bg-indigo-400";


  return (
    <div className="flex w-60 flex-col shrink-0 bg-neutral-900"> {/* Big rectangle to hold contacts and header */}
      <div className="flex h-12 items-center border-b border-neutral-950 px-4"> {/* Header box */}
        <div className="grow font-bold text-white text-center"> {/* Text style */}
          Chats
        </div>
        <div className="flex-initial" > {/* Shrinks but doesn't grow */}
          <img src="./Pigeon.drawio.svg" alt="Pigeon" className="w-12 h-12" />
        </div>
      </div>
      <div className="flex flex-col grow overflow-y-auto px-2 py-3 gap-1"> {/* Contact rectangles */}
        {/* Maps each user in the users array and stylizes depending on which button is selected*/}
        {users.map((user) => (
          <button
            key={user}
            onClick={() => setUsername(user)}
            className={[baseUser,
              username === user ? activeUser : inactiveUser,].join(" ")}>
            {user}
          </button>
        ))}
      </div>
    </div>
  )
}
```

![Contacts](public/Contacts.png)

### Message Feed

```jsx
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

```

![MessageFeed](public/Feed.png)
