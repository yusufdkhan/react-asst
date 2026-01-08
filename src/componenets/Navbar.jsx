import { NavLink } from "react-router-dom";
import React from "react";
export default function Navbar() {
  return (
    <nav className="flex gap-6 px-8 py-6 text-textPrimary text-lg">
      <NavLink to="/">VIDEO GAMES</NavLink>
      <NavLink to="/contact">CONTACT</NavLink>
    </nav>
  );
}
