// import React, { useState, useContext } from "react";
// import AuthContext from "../../providers/AuthContext";
// import axios from "axios";

// const MessageInput = ({ selectedUser, setMessages, messages }) => {
//   const [text, setText] = useState("");
//   const { user } = useContext(AuthContext);

//   const handleSendMessage = async (e) => {
//     e.preventDefault();
//     if (!text.trim()) return;

//     try {
//       const res = await axios.post(
//         `http://localhost:8000/api/v1/messages/send/${selectedUser.uid}`,
//         {
//           text,
//           senderId: user.uid,
//         },
//       );

//       // Optimistically update the UI
//       setMessages([...messages, res.data]);
//       setText("");
//     } catch (error) {
//       console.error("Failed to send message:", error);
//     }
//   };

//   return (
//     <div className="p-4 w-full">
//       <form onSubmit={handleSendMessage} className="flex items-center gap-2">
//         <div className="flex-1 flex gap-2">
//           <input
//             type="text"
//             className="w-full input input-bordered rounded-lg input-sm sm:input-md"
//             placeholder="Type a message..."
//             value={text}
//             onChange={(e) => setText(e.target.value)}
//           />
//         </div>
//         <button
//           type="submit"
//           className="btn btn-primary btn-sm sm:btn-md"
//           disabled={!text.trim()}
//         >
//           Send
//         </button>
//       </form>
//     </div>
//   );
// };

// export default MessageInput;

import React, { useState, useContext } from "react";
import AuthContext from "../../providers/AuthContext";
import axios from "axios";

const MessageInput = ({ selectedUser, setMessages, messages }) => {
  const [text, setText] = useState("");
  const { user, socket } = useContext(AuthContext); // Get socket from context

  const handleTyping = () => {
    if (socket && selectedUser) {
      socket.emit("typing", {
        receiverId: selectedUser.uid,
        senderId: user.uid,
      });
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      const res = await axios.post(
        `http://localhost:8000/api/v1/messages/send/${selectedUser.uid}`,
        {
          text,
          senderId: user.uid,
        },
      );
      setMessages([...messages, res.data]);
      setText("");
      // Stop typing indicator after sending
      socket.emit("stopTyping", { receiverId: selectedUser.uid });
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  return (
    <div className="p-4 w-full">
      <form onSubmit={handleSendMessage} className="flex items-center gap-2">
        <input
          type="text"
          className="w-full input input-bordered rounded-lg"
          placeholder="Type a message..."
          value={text}
          onKeyDown={handleTyping} // EMIT TYPING EVENT
          onChange={(e) => setText(e.target.value)}
        />
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!text.trim()}
        >
          Send
        </button>
      </form>
    </div>
  );
};

export default MessageInput;
