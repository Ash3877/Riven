import { Routes, Route } from "react-router";
import RequireLogin from "./RequireLogin.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Tutorial from "./pages/Tutorial.jsx";
import Today from "./pages/Today.jsx";
import Friends from "./pages/Friends.jsx";
import Profile from "./pages/Profile.jsx";

// Hangi adreste hangi sayfanın görüneceği.
// Giriş ve Kayıt dışındaki sayfalar giriş ister, RequireLogin ile sarılır.
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <RequireLogin>
            <Today />
          </RequireLogin>
        }
      />
      <Route
        path="/tutorial"
        element={
          <RequireLogin>
            <Tutorial />
          </RequireLogin>
        }
      />
      <Route
        path="/friends"
        element={
          <RequireLogin>
            <Friends />
          </RequireLogin>
        }
      />
      <Route
        path="/profile"
        element={
          <RequireLogin>
            <Profile />
          </RequireLogin>
        }
      />
    </Routes>
  );
}
