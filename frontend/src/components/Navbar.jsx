import React, { useState } from "react";
import { Navbar as BSNavbar, Container, Nav, Button, Stack } from "react-bootstrap";
import { Link } from "react-router-dom";
import { IoMoon } from "react-icons/io5";
import { LuSun } from "react-icons/lu";
import { FaPlusSquare } from "react-icons/fa"; // React Bootstrap doesn't have Chakra icons

const Navbar = () => {
  // Simple light/dark toggle (Bootstrap itself doesn't handle theme, so we'll just toggle state)
  const [darkMode, setDarkMode] = useState(false);
  const toggleColorMode = () => setDarkMode(!darkMode);

  return (
    <BSNavbar
      expand="sm"
      variant={darkMode ? "dark" : "light"}
      bg={darkMode ? "dark" : "light"}
      className="py-3"
    >
      <Container>
        <BSNavbar.Brand>
          <Link
            to="/"
            style={{
              fontWeight: "bold",
              textTransform: "uppercase",
              fontSize: "1.5rem",
              background: "linear-gradient(to right, #00cfe8, #4299e1)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Product Store 🛒
          </Link>
        </BSNavbar.Brand>

        <Nav className="ms-auto d-flex align-items-center">
          <Stack direction="horizontal" gap={2}>
            <Link to="/create">
              <Button variant={darkMode ? "outline-light" : "outline-primary"}>
                <FaPlusSquare size={20} />
              </Button>
            </Link>
            <Button
              variant={darkMode ? "outline-light" : "outline-secondary"}
              onClick={toggleColorMode}
            >
              {darkMode ? <LuSun size={20} /> : <IoMoon size={20} />}
            </Button>
          </Stack>
        </Nav>
      </Container>
    </BSNavbar>
  );
};

export default Navbar;
