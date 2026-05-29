import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Konsultasi from "./pages/Konsultasi";
import AdminDashboard from "./pages/AdminDashboard";
import AdminReply from "./pages/AdminReply";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/konsultasi" element={<Konsultasi />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/reply/:id" element={<AdminReply />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;