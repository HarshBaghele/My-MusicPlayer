import React, { useContext, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import NoteContext from "./Notecontext";

const Navbar = () => {
  const {
    oldsong,
    motisongs,
    sad,
    punjabi,
    english,
    friend,
    lovesong,
    Shiv,
    bajrangbali,
    Weeding,
  } = useContext(NoteContext);
    const [isOpen, setIsOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);


 return (
     <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container-fluid">
    <a class="navbar-brand" href="/">Music App</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation" onClick={() => setIsOpen(!isOpen)}>
      <span class="navbar-toggler-icon"></span>
    </button>
   <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
      <ul class="navbar-nav">
        <li class="nav-item">
          <a class="nav-link active" aria-current="page" href="/">Home</a>
        </li>
          <li className="nav-item dropdown">
              <button
                className="nav-link dropdown-toggle btn btn-link"
                style={{ color: "white", textDecoration: "none" }}
                onClick={() => setDropdownOpen(!dropdownOpen)}
              >
                Categories
              </button>
              <ul
                className={`dropdown-menu bg-dark${dropdownOpen ? " show" : ""}`}
                style={{ border: "none" }}
              >
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={lovesong} >
                    Love
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={punjabi}>
                    Punjabi
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={oldsong}>
                    90s
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={motisongs}>
                    Motivational
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={sad}>
                    Sad
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={Weeding}>
                    Wedding
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={english}>
                    English
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={friend}>
                    Friendship
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={Shiv}>
                    Shivji
                  </Link>
                </li>
                <li onClick={() => setIsOpen(!isOpen)}>
                  <Link className="dropdown-item text-white" to="/Songs" onClick={bajrangbali}>
                    Bajrangbali
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
    </div>
  </div>
</nav>
  );
};

export default Navbar;
