import React from "react";
import "./Navbar.css"
function Navbar(){
  return(
    <>
    <nav className="nav">
      <img src="/src/assets/image.png" alt="logo" />

      <div className="link">
        <a href="">Home</a>
        <a href="">Gallery</a>
        <a href="">Contact</a>
        <a href="">login</a>
        <a href="">Register</a>
      </div>
    </nav>
    </>
  );
}

export default Navbar;