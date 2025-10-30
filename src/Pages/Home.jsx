import axios from "axios";
import { useEffect, useState } from "react";
import { Box, Typography, Button, CircularProgress, Alert } from "@mui/material";
import { Link } from "react-router";

const Home = () => {
  const [home, setHome] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/home?populate[Banner][populate]=*`)
      .then((res) => setHome(res.data.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [API_URL]);

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;
  if (error) return <Alert severity="error">Error: {error.message}</Alert>;
  if (!home) return <Typography>No Home data found</Typography>;

  const { Banner } = home;
  const imageUrl = Banner?.banner_image?.formats?.large?.url || Banner?.banner_image?.url;
  const fullImageUrl = imageUrl?.startsWith("http") ? imageUrl : `${API_URL}${imageUrl}`;

  return (
    <Box>
      {fullImageUrl && (
        <Box
          sx={{
            width: "100vw",
            height: "100vh", // full viewport height
            backgroundImage: `url(${fullImageUrl})`,
            // filter: "brightness(0.6)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            textAlign: "center",
            position: "relative",
          }}
        >

          {/* Text content */}
          <Box sx={{ position: "relative", zIndex: 2, px: 2 }}>
            <Typography variant="h2" gutterBottom sx={{ fontWeight: "bold" }}>
              {Banner?.Title}
            </Typography>
            <Typography variant="h5" gutterBottom>
              {Banner?.Description}
            </Typography>

              <Button
                component={Link}
                to="/about"
                variant="contained"
                color="primary"
                sx={{ mt: 2, 
                  width: '150px',   
                  height: '50px',   
                  fontSize: '16px' }}
              >
                Know More
              </Button>
            
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default Home;
