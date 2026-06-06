import React from "react";
import logo from "../assets/snapshelf-logo.png";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo-mark">
          <img
            src={logo}
            alt="SnapShelf"
            width="60"
            height="60"
          />
        </div>

        <div className="header-text">
          <h1 className="app-title">SnapShelf</h1>
          <p className="app-tagline">Paste. Store. Reuse.</p>
        </div>
      </div>
    </header>
  );
};

export default Header;