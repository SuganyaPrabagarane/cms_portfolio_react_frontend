import React from "react";
import { Box, Typography } from "@mui/material";

const Footer = ({ year }) => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "#1976d2",
        color: "white",
        py: 2, // padding top & bottom
        textAlign: "center",
        mt: "auto",
        width: "100%",
        boxShadow: "0 -2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <Typography variant="body2" sx={{ fontSize: "0.95rem" }}>
        © {year} Suganya Prabagarane. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
