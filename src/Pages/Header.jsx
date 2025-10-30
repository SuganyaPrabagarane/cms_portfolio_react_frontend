import React from "react";
import { Link, NavLink } from "react-router"; // ✅ use react-router-dom
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";

const Header = ({ logo }) => {
  const pages = [
    { title: "Home", path: "/" },
    { title: "About", path: "/about" },
    { title: "Projects", path: "/project" },
    { title: "Blogs", path: "/blogs" },
    { title: "Contact", path: "/contact" },
  ];

  return (
    <AppBar
      position="static"
      sx={{
        backgroundColor: "#1976d2",
        boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
        width: "100vw",
      }}
    >
      <Toolbar disableGutters sx={{ px: 2 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            maxWidth: "1200px",
            width: "100%",
            mx: "auto",
          }}
        >
          {/* Logo */}
          <Typography
            variant="h6"
            sx={{
              color: "white",
              fontWeight: 700,
              letterSpacing: 1,
              fontSize: "1.5rem",
              "&:hover": {
                color: "orange",
              },
            }}
          >
            {logo}
          </Typography>

          {/* Navigation Buttons (No Stack) */}
          <Box
            sx={{
              display: "flex",
              gap: 3, // same as Stack spacing={3}
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.title}
                component={NavLink}
                to={page.path}
                color="inherit"
                sx={{
                  fontWeight: 550,
                  fontSize: "1rem",
                  textTransform: "none",
                  position: "relative",
                  transition: "color 0.3s ease",

                  "&:hover": {
                    color: "orange",
                    backgroundColor: "transparent",
                  },

                  "&.active": {
                    borderBottom: "1.5px dashed orange",
                    color:" #FF8C00",
                    borderRadius: 0,
                  },

                }}
              >
                {page.title}
              </Button>
            ))}
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
