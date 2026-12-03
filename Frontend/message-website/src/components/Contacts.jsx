export default function Contacts({ username, setUsername }) {
  const users = ['William', 'Angel', 'Keirwin'] // Temp array with users to test contacts component

  // Following three styles for tailwindcss depending on which user is selected
  const baseUser = "rounded flex-initial border-neutral-950 bg-neutral-800 p-2 font-medium cursor-pointer transition-all ";
  const activeUser = "text-white duration-500";
  const inactiveUser = "text-gray-400 hover:bg-neutral-800/50 transition duration-[0.1s,20s] hover:rounded-2xl hover:text-gray-200 active:bg-indigo-400";


  return (
    <div className="flex w-1/4 lg:w-1/5 xl:w-1/6 flex-col shrink-0 bg-neutral-900"> {/* Big rectangle to hold contacts and header */}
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
