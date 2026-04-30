// import React, { useEffect, useState, useContext } from "react";
// import axios from "axios";
// import AuthContext from "../../providers/AuthContext";

// const Sidebar = ({ onSelectUser, selectedUserId }) => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const { user } = useContext(AuthContext);

//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         setLoading(true);
//         const res = await axios.get(
//           `http://localhost:8000/api/v1/users/all?excludeUid=${user?.uid}`,
//         );
//         setUsers(res.data.users);
//       } catch (err) {
//         console.error("Error fetching users:", err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user?.uid) fetchUsers();
//   }, [user?.uid]);

//   return (
//     <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
//       {/* Header */}
//       <div className="border-b border-base-300 w-full p-5">
//         <div className="flex items-center gap-2">
//           <span className="font-bold hidden lg:block text-xl">Messages</span>
//           <div className="badge badge-primary lg:flex hidden">
//             {users.length}
//           </div>
//         </div>
//       </div>

//       {/* Users List */}
//       <div className="overflow-y-auto w-full py-3">
//         {loading
//           ? // Skeleton Loader
//             [...Array(5)].map((_, i) => (
//               <div
//                 key={i}
//                 className="flex items-center gap-3 p-4 animate-pulse"
//               >
//                 <div className="w-12 h-12 rounded-full bg-base-300"></div>
//                 <div className="flex-1 hidden lg:block">
//                   <div className="h-4 bg-base-300 rounded w-2/3 mb-2"></div>
//                   <div className="h-3 bg-base-300 rounded w-1/2"></div>
//                 </div>
//               </div>
//             ))
//           : users.map((u) => (
//               <button
//                 key={u._id}
//                 onClick={() => onSelectUser(u)}
//                 className={`
//                 w-full p-3 flex items-center gap-3
//                 hover:bg-base-300 transition-colors
//                 ${selectedUserId === u._id ? "bg-base-300 ring-1 ring-base-300" : ""}
//               `}
//               >
//                 {/* Avatar section - stays visible on small screens */}
//                 <div className="relative mx-auto lg:mx-0">
//                   <img
//                     src={u.avatar}
//                     alt={u.username}
//                     className="size-12 object-cover rounded-full"
//                   />
//                   {/* Status indicator - we'll connect this to Socket.io later */}
//                   <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full ring-2 ring-zinc-900" />
//                 </div>

//                 {/* User info - only visible on larger screens */}
//                 <div className="hidden lg:block text-left min-w-0">
//                   <div className="font-medium truncate">{u.username}</div>
//                   <div className="text-sm text-zinc-400">
//                     {selectedUserId === u._id ? "Chatting..." : "Click to chat"}
//                   </div>
//                 </div>
//               </button>
//             ))}

//         {!loading && users.length === 0 && (
//           <div className="text-center text-zinc-500 py-10">No users found</div>
//         )}
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import AuthContext from "../../providers/AuthContext";

const Sidebar = ({ onSelectUser, selectedUserId }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user, onlineUsers } = useContext(AuthContext); // Get onlineUsers from context

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `http://localhost:8000/api/v1/users/all?excludeUid=${user?.uid}`,
        );
        setUsers(res.data.users);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };
    if (user?.uid) fetchUsers();
  }, [user?.uid]);

  return (
    <aside className="h-full w-20 lg:w-72 border-r border-base-300 flex flex-col transition-all duration-200">
      <div className="border-b border-base-300 w-full p-5 flex items-center gap-2">
        <span className="font-bold hidden lg:block text-xl">Messages</span>
        <div className="badge badge-primary lg:flex hidden">{users.length}</div>
      </div>

      <div className="overflow-y-auto w-full py-3">
        {loading
          ? [...Array(5)].map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 animate-pulse"
              >
                <div className="w-12 h-12 rounded-full bg-base-300"></div>
                <div className="flex-1 hidden lg:block">
                  <div className="h-4 bg-base-300 rounded w-2/3 mb-2"></div>
                </div>
              </div>
            ))
          : users.map((u) => {
              const isOnline = onlineUsers.includes(u.uid); // CHECK IF USER IS ONLINE
              return (
                <button
                  key={u._id}
                  onClick={() => onSelectUser(u)}
                  className={`w-full p-3 flex items-center gap-3 hover:bg-base-300 transition-colors ${selectedUserId === u._id ? "bg-base-300 ring-1 ring-base-300" : ""}`}
                >
                  <div className="relative mx-auto lg:mx-0">
                    <img
                      src={u.avatar}
                      alt={u.username}
                      className="size-12 object-cover rounded-full"
                    />
                    {/* DYNAMIC STATUS DOT */}
                    {isOnline && (
                      <span className="absolute bottom-0 right-0 size-3 bg-success rounded-full ring-2 ring-zinc-900" />
                    )}
                  </div>
                  <div className="hidden lg:block text-left min-w-0">
                    <div className="font-medium truncate">{u.username}</div>
                    <div
                      className={`text-sm ${isOnline ? "text-success" : "text-zinc-500"}`}
                    >
                      {isOnline ? "Online" : "Offline"}
                    </div>
                  </div>
                </button>
              );
            })}
      </div>
    </aside>
  );
};

export default Sidebar;
