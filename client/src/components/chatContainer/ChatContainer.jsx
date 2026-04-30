import React, { useEffect, useState, useContext, useRef } from "react";
import AuthContext from "../../providers/AuthContext";
import axios from "axios";
import MessageInput from "../messageInput/MessageInput";
import { io } from "socket.io-client";

const ChatContainer = ({ selectedUser }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext);
  const scrollRef = useRef(null);
  const socketRef = useRef(null);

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

  // 2. Real-time Socket Listener
  useEffect(() => {
    if (!user?.uid) return;

    // Connect to socket server
    socketRef.current = io("http://localhost:8000", {
      query: { userId: user.uid },
    });

    socketRef.current.on("newMessage", (newMessage) => {
      // Only append if the message belongs to the current open chat
      if (newMessage.senderId === selectedUser.uid) {
        setMessages((prev) => [...prev, newMessage]);
      }
    });

    return () => socketRef.current.close();
  }, [user.uid, selectedUser?.uid]);

  // 3. Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (loading)
    return (
      <div className="flex-1 flex justify-center items-center">Loading...</div>
    );

  return (
    <div className="flex-1 flex flex-col overflow-auto bg-base-100">
      <div className="p-4 border-b border-base-300 flex items-center gap-3">
        <div className="avatar">
          <div className="w-10 rounded-full">
            <img src={selectedUser.avatar} alt="avatar" />
          </div>
        </div>
        <h3 className="font-bold">{selectedUser.username}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`chat ${msg.senderId === user.uid ? "chat-end" : "chat-start"}`}
            ref={scrollRef}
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
            <div className="chat-footer opacity-50 text-xs flex gap-1">
              {new Date(msg.createdAt).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        ))}
      </div>

      <MessageInput
        selectedUser={selectedUser}
        setMessages={setMessages}
        messages={messages}
      />
    </div>
  );
};

export default ChatContainer;
