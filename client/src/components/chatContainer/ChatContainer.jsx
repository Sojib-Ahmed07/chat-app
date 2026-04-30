import React, { useEffect, useState, useContext, useRef } from "react";
import AuthContext from "../../providers/AuthContext";
import axios from "axios";
import MessageInput from "../messageInput/MessageInput";
import toast from "react-hot-toast";

const ChatContainer = ({ selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const { user, socket } = useContext(AuthContext); // Use the global socket from AuthContext
  const scrollRef = useRef(null);

  // 1. Fetch Message History
  useEffect(() => {
    const getMessages = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8000/api/v1/messages/${selectedUser.uid}?myId=${user.uid}`,
        );
        setMessages(res.data);
      } catch (error) {
        console.error("Error fetching messages:", error);
      } finally {
        setLoading(false);
      }
    };

    if (selectedUser?.uid) getMessages();
  }, [selectedUser?.uid, user.uid]);

  // 2. Real-time Socket Listeners
  useEffect(() => {
    if (!socket) return;

    // Listen for New Messages
    socket.on("newMessage", (newMessage) => {
      // If the message is from the user we are currently chatting with, add to list
      if (newMessage.senderId === selectedUser.uid) {
        setMessages((prev) => [...prev, newMessage]);
      } else {
        // OPTIONAL: Show a notification if someone else texts you
        toast(`New message from another contact!`, { icon: "💬" });
      }
    });

    // Listen for Typing Indicators
    socket.on("displayTyping", (senderId) => {
      if (senderId === selectedUser.uid) setIsTyping(true);
    });

    socket.on("hideTyping", () => {
      setIsTyping(false);
    });

    // Cleanup listeners on unmount or user change
    return () => {
      socket.off("newMessage");
      socket.off("displayTyping");
      socket.off("hideTyping");
    };
  }, [socket, selectedUser.uid]);

  // 3. Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]); // Also scroll when typing starts

  if (loading)
    return (
      <div className="flex-1 flex justify-center items-center">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );

  return (
    <div className="flex-1 flex flex-col overflow-auto bg-base-100">
      {/* Header */}
      <div className="p-4 border-b border-base-300 flex items-center gap-3">
        <div className="avatar">
          <div className="w-10 rounded-full">
            <img src={selectedUser.avatar} alt="avatar" />
          </div>
        </div>
        <div>
          <h3 className="font-bold">{selectedUser.username}</h3>
          <p className="text-xs text-success italic">online</p>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`chat ${msg.senderId === user.uid ? "chat-end" : "chat-start"}`}
          >
            <div className="chat-image avatar">
              <div className="w-10 rounded-full">
                <img
                  src={
                    msg.senderId === user.uid
                      ? user.dbData?.avatar
                      : selectedUser.avatar
                  }
                  alt="profile"
                />
              </div>
            </div>
            <div className="chat-bubble shadow-md">{msg.text}</div>
            <div className="chat-footer opacity-50 text-xs flex gap-1 mt-1">
              {new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        ))}

        {/* Typing Indicator UI */}
        {isTyping && (
          <div className="chat chat-start">
            <div className="chat-image avatar">
              <div className="w-10 rounded-full">
                <img src={selectedUser.avatar} alt="profile" />
              </div>
            </div>
            <div className="chat-bubble bg-base-300 opacity-70">
              <span className="loading loading-dots loading-xs"></span>
            </div>
          </div>
        )}

        {/* Invisible div to help scrolling */}
        <div ref={scrollRef} />
      </div>

      {/* Input Field */}
      <MessageInput
        selectedUser={selectedUser}
        setMessages={setMessages}
        messages={messages}
      />
    </div>
  );
};

export default ChatContainer;
