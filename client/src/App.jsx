import { Routes, Route } from "react-router";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Tutorial from "./pages/Tutorial.jsx";
import Today from "./pages/Today.jsx";
import Friends from "./pages/Friends.jsx";
import Profile from "./pages/Profile.jsx";

// Hangi adreste hangi sayfanın görüneceği.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Today />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/tutorial" element={<Tutorial />} />
      <Route path="/friends" element={<Friends />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}
