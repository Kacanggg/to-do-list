import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-dark text-white py-3">
      <div className="container">
        <div className="d-flex justify-content-between align-items-center">
          <Link to="/" className="text-white text-decoration-none">
            <h1 className="mb-0">To-Do List App</h1>
          </Link>
          <Link to="/add" className="btn btn-primary">
            Add New Task
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
