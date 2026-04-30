import React, { useState } from "react";
import Sidebar from "../../components/sidebar/Sidebar";
import ChatContainer from "../../components/chatContainer/ChatContainer";

const ChatPage = () => {
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div className="h-screen bg-base-100 flex items-center justify-center p-4 pt-20">
      <div className="bg-base-200 rounded-lg shadow-xl w-full max-w-6xl h-[calc(100vh-8rem)] flex overflow-hidden">
        {/* Sidebar Component */}
        <Sidebar
          onSelectUser={setSelectedUser}
          selectedUserId={selectedUser?.uid}
        />

        {/* Chat Content */}
        {selectedUser ? (
          <ChatContainer selectedUser={selectedUser} />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-base-100/50">
            <div className="max-w-md text-center space-y-4">
              <div className="text-5xl animate-bounce">💬</div>
              <h2 className="text-2xl font-bold">Select a conversation</h2>
              <p className="text-base-content/60 italic">
                Pick a friend from the sidebar to start chatting in real-time.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
