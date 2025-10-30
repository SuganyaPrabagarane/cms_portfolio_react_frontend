import axios from "axios";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  CircularProgress,
  Alert,
  CardActionArea,
  Box,
} from "@mui/material";

const Project = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/project?populate[Project][populate]=*`)
      .then((res) => setProjects(res.data.data.Project))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [API_URL]);

  const handleProjectClick = (link) => {
    if (link) window.open(link, "_blank");
  };

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;
  if (error) return <Alert severity="error">Error: {error.message}</Alert>;

  return (
    <Grid
      container
      spacing={4}
      direction="row"
      justifyContent="center"
      alignItems="flex-start"
      sx={{ mt: 2 , p:3, }}
    >
      {projects.map((proj) => (
        <Grid item key={proj.id}>
          <Card sx={{ width: 400, minHeight: 350 , p: 4, boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",}}>
            <CardActionArea onClick={() => handleProjectClick(proj.Link)}>
              {/* Optional image */}
              {proj.Project_Image?.url && (
                <Box
                sx={{
                  height: 190,
                  width: "100%",
                  overflow: "hidden",
                  borderRadius: 2,
                }}
              >
                <CardMedia
                  component="img"
                  image={`${API_URL}${proj.Project_Image.url}`}
                  alt={proj.Project_Name}
                  sx={{
                    width: '100%',
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>
              )}
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h5" gutterBottom>
                  {proj.Project_Name}
                </Typography>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  
                >
                  {proj.Project_Description}
                </Typography>
              </CardContent>
            </CardActionArea>

            {/* Optional link button */}
            {proj.Link && (
              <Button
                size="medium"
                variant="contained"
                sx={{ display: "block", mx: "auto", mt: 1 }}
                onClick={() => handleProjectClick(proj.Link)}
              >
                View Project
              </Button>
            )}
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default Project;
