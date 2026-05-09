import { useState } from "react";
import "./App.css";

export default function App() {
  const [page, setPage] = useState("home");

  const renderPage = () => {
    if (page === "client") {
      return <h2>Client Area — Coming Soon 🚀</h2>;
    }

    if (page === "agency") {
      return <h2>Agency Area — Coming Soon 🚀</h2>;
    }

    if (page === "admin") {
      return <h2>Admin Area — Coming Soon 🚀</h2>;
    }

    return (
      <div>
        <h2>Welcome to SHATU Travel & Tours</h2>
        <p className="coming">Coming Soon 🚀</p>
      </div>
    );
  };

  return (
    <div className="app">

      {/* TOP HEADER */}
      <div className="top">

        <img
          src="http://shatutravel.com/wp-content/uploads/2021/02/cropped-cropped-shatu-logo-1-1.png"
          alt="SHATU Logo"
          className="logo"
        />

        <h1 className="brand">SHATU Travel & Tours</h1>

        {/* 🔥 THIS IS BACK */}
        <p className="subtitle">Cameroon Transport Booking System</p>

        {/* MENU */}
        <div className="menu">
          <button onClick={() => setPage("home")}>Home</button>
          <button onClick={() => setPage("client")}>Client</button>
          <button onClick={() => setPage("agency")}>Agency</button>
          <button onClick={() => setPage("admin")}>Admin</button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="content">
        {renderPage()}
      </div>

      {/* EMAIL */}
      <div className="footer">
        info@shatutravel.com
      </div>
    </div>
  );
}