import axios from "axios";
import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, Alert, Button } from "@mui/material";
import { Link } from "react-router";

const About = () => {
    const [about, setAbout] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
  
    const API_URL = import.meta.env.VITE_API_URL;
  
    useEffect(() => {
      axios
        .get(`${API_URL}/api/about?populate[About][populate]=*`)
        .then((res) => setAbout(res.data.data))
        .catch((err) => setError(err))
        .finally(() => setLoading(false));
    }, [API_URL]);
  
    if (loading) return <CircularProgress sx={{ mt: 4 }} />;
    if (error) return <Alert severity="error">Error: {error.message}</Alert>;
    if (!about) return <Typography>No About data found</Typography>;
  
    const aboutContent = about.About;
  
    const imageUrl =
      aboutContent?.About_image?.formats?.large?.url ||
      aboutContent?.About_image?.url;
  
    const fullImageUrl = imageUrl
      ? `${API_URL.replace(/\/$/, "")}${imageUrl}`
      : null;

  return (
    <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", md: "row" },
      p: { xs: 2, md: 6 },
      gap: 1,
      bgcolor: "#f8f9fa",
      minHeight: "80vh",
    }}
  >
    {/* Left side - Description */}
    <Box sx={{ flex: 1, textAlign: { xs: "center", md: "left" }, p:3, boxShadow:3, borderRadius:2, height:'45vh' }}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        About Me
      </Typography>
      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ lineHeight: 1.8 }}
      >
        {aboutContent?.About_Description}
      </Typography>

      <Button
                component={Link}
                to="/contact"
                variant="contained"
                color="primary"
                sx={{ mt: 2 }}
              >
                Contact
              </Button>

    </Box>
  
    {/* Right side - Image */}
    <Box
      sx={{
        flex: 1,
        display: "flex",
        boxShadow:3, 
        borderRadius:2, 
        height:'45vh',
      }}
    >
      {fullImageUrl ? (
        <Box
          component="img"
          src={fullImageUrl}
          alt={aboutContent?.About_image?.alternativeText || "About Image"}
          sx={{
            width: "100%",       // Fill right side fully
            height: "50vh",      // Maintain aspect ratio
            borderRadius: 2,
            boxShadow: 4,
            objectFit: "cover",
          }}
        />
      ) : (
        <Typography>No Image Available</Typography>
      )}
    </Box>
  </Box>
  
  );
};

export default About;
