import { createContext, use, useEffect, useRef, useState } from "react";
import { Client } from "@stomp/stompjs";

// Create the context hook
const SocketContext = createContext(null);

// Makes a function to wrap all other components
export default function SocketProvider({ children }) {
  const [isConnected, setIsConnected] = useState(false);
  const clientRef = useRef(null);

  // connects client to Stomp
  useEffect(() => {
    const client = new Client({
      brokerURL: import.meta.env.VITE_SPRINGBOOT_URL,
      reconnectDelay: 5000,
      onConnect: () => {
        setIsConnected(true);
      },
      onDisconnect: () => {
        setIsConnected(false);
      },
    });
    client.activate();
    clientRef.current = client;

    // Unmounts client when not being used
    return () => {
      if (client.active) { client.deactivate(); }
    };
  }, []);

  return (
    <SocketContext value={{ client: clientRef.current, isConnected }}>
      {children}
    </SocketContext>
  );

}
// Exports this variabe which stores values from <SocketContext>
export const useSocket = () => use(SocketContext);
