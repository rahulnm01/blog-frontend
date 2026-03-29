import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CreatePost from "./pages/CreatePost";
import ViewPost from "./pages/ViewPost";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Home />} />
        <Route path="/create" element={<CreatePost />} />
        <Route path="/view/:id" element={<ViewPost />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;