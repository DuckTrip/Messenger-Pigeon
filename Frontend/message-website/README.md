# Mockup/Implementation

![websiteUI](public/MessageUI.png)

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## Components

### Chat Box

<table>
  <tr>
    <td width="50%" valign="top">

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

</td>
    <td width="50%" valign="top">
      <img src="public/ChatBoxUI.png" alt="ChatBoxUI" width="100%"/>
    </td>
  </tr>
</table>
