import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navigate.css";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <nav className="navigation-bar">
      <h1 className="brand" onClick={() => navigate("/home")}>
        Dermi Scan
      </h1>
      <ul>
        <li onClick={() => navigate("/home")}>Home</li>
        <li onClick={() => navigate("/chat-bot")}>Bot</li>
        <li onClick={() => navigate("/chats")}>Chats</li>
        <li onClick={() => navigate("/appointments")}>Appointments</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
        <li onClick={() => navigate("/about")}>About</li>
        <li onClick={handleLogout}>Logout</li>
      </ul>
    </nav>
  );
}
