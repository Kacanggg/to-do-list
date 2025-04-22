import React from "react";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-3 mt-auto">
      <div className="container text-center">
        <p className="mb-0">© {new Date().getFullYear()} To-Do List App</p>
      </div>
    </footer>
  );
};

export default Footer;
