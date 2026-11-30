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
