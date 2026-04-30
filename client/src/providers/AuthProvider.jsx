// import React, { useState, useEffect } from "react";
// import {
//   createUserWithEmailAndPassword,
//   signInWithEmailAndPassword,
//   signOut,
//   onAuthStateChanged,
// } from "firebase/auth";
// import { auth } from "../firebase/firebase.config";
// import AuthContext from "./AuthContext";
// import axios from "axios";

// const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   // 1. Create User
//   const createUser = (email, password) => {
//     setLoading(true);
//     return createUserWithEmailAndPassword(auth, email, password);
//   };

//   // 2. Login
//   const login = (email, password) => {
//     setLoading(true);
//     return signInWithEmailAndPassword(auth, email, password);
//   };

//   // 3. Logout
//   const logout = () => {
//     setLoading(true);
//     return signOut(auth);
//   };

//   // 4. Observer: Listen for user state changes
//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
//       if (firebaseUser) {
//         try {
//           // Fetch extra details (avatar, username) from our Node server
//           const response = await axios.get(
//             `http://localhost:8000/api/v1/users/profile/${firebaseUser.uid}`,
//           );

//           // Merge Firebase auth data with MongoDB profile data
//           setUser({
//             ...firebaseUser,
//             dbData: response.data.user,
//           });
//         } catch (error) {
//           console.error("Error fetching MongoDB profile:", error);
//           setUser(firebaseUser); // Fallback to just firebase data
//         }
//       } else {
//         setUser(null);
//       }
//       setLoading(false);
//     });
//     return () => unsubscribe();
//   }, []);

//   const authInfo = {
//     user,
//     loading,
//     createUser,
//     login,
//     logout,
//   };

//   return (
//     <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
//   );
// };

// export default AuthProvider;

import React, { useState, useEffect } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "../firebase/firebase.config";
import AuthContext from "./AuthContext";
import axios from "axios";
import { io } from "socket.io-client"; // Import socket.io-client

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const response = await axios.get(
            `http://localhost:8000/api/v1/users/profile/${firebaseUser.uid}`,
          );
          setUser({ ...firebaseUser, dbData: response.data.user });

          // --- SOCKET INITIALIZATION ---
          const newSocket = io("http://localhost:8000", {
            query: { userId: firebaseUser.uid },
          });

          setSocket(newSocket);

          // Listen for online users list
          newSocket.on("getOnlineUsers", (users) => {
            setOnlineUsers(users);
          });
        } catch (error) {
          console.error("Error fetching MongoDB profile:", error);
          setUser(firebaseUser);
        }
      } else {
        setUser(null);
        if (socket) {
          socket.close();
          setSocket(null);
        }
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const createUser = (email, password) => {
    setLoading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };
  const login = (email, password) => {
    setLoading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };
  const logout = () => {
    setLoading(true);
    return signOut(auth);
  };

  const authInfo = {
    user,
    loading,
    createUser,
    login,
    logout,
    socket,
    onlineUsers,
  }; // Exposed onlineUsers and socket

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
