import React, { createContext, useContext, useState, useEffect } from "react";
import { auth } from "./firebase";
import {
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(false);

  // 🔹 Firebase foydalanuvchini kuzatish
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const u = {
          email: firebaseUser.email,
          name: firebaseUser.displayName,
          photo: firebaseUser.photoURL,
        };
        setUser(u);
        localStorage.setItem("user", JSON.stringify(u));
      }
    });
    return () => unsub();
  }, []);

  // 🔹 JSON server bilan register
  const registerWithEmail = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/users");
      const users = await res.json();

      const existing = users.find((u) => u.email === email);
      if (existing) throw new Error("Bu email allaqachon mavjud!");

      const newUser = { id: Date.now(), email, password };
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    } finally {
      setLoading(false);
    }
  };

  // 🔹 JSON server bilan login
  const loginWithEmail = async (email, password) => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:3000/users");
      const users = await res.json();

      const found = users.find(
        (u) => u.email === email && u.password === password
      );
      if (!found) throw new Error("Email yoki parol noto‘g‘ri!");

      setUser(found);
      localStorage.setItem("user", JSON.stringify(found));
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Google bilan login (qotib qolmaydigan)
  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const { email, displayName, photoURL } = result.user;

      const res = await fetch("http://localhost:3000/users");
      const users = await res.json();

      let existing = users.find((u) => u.email === email);
      if (!existing) {
        existing = {
          id: Date.now(),
          email,
          name: displayName,
          photo: photoURL,
        };
        await fetch("http://localhost:3000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(existing),
        });
      }

      setUser(existing);
      localStorage.setItem("user", JSON.stringify(existing));
    } catch (err) {
      console.error("Google login xatosi:", err.message);
      alert("Google bilan kirishda xato: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Logout
  const logout = async () => {
    await signOut(auth);
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        registerWithEmail,
        loginWithEmail,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
