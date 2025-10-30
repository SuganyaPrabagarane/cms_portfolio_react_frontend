import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import {
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  CircularProgress,
  Alert,
  CardActionArea,
  Box,
} from "@mui/material";

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    axios
      .get(`${API_URL}/api/blogs?populate=*`)
      .then((res) => setBlogs(res.data.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [API_URL]);

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;
  if (error) return <Alert severity="error">Error: {error.message}</Alert>;

  const handleReadMore = (slug) => {
    if (slug) window.location.href = `/blog/${slug}`;
  };

  return (
    <Grid container spacing={4} justifyContent="center" sx={{ mt: 2, p: 3 }}>
      {blogs.map((blog) => {
        // Safe access to image
        const imageData = blog.Image || {};
        const imageUrl =
          imageData?.formats?.thumbnail?.url || imageData?.url || null;
        const fullImageUrl = imageUrl ? `${API_URL}${imageUrl}` : null;

        return (
          <Grid item key={blog.id}>
            <Card
              sx={{
                width: 400,
                minHeight: 350,
                p: 2,
                boxShadow: "0px 4px 12px rgba(0,0,0,0.1)",
                borderRadius: 2,
              }}
            >
              <CardActionArea onClick={() => handleReadMore(blog.slug)}>
                {fullImageUrl && (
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
                      image={fullImageUrl}
                      alt={imageData.alternativeText || blog.Title || "Blog Image"}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </Box>
                )}
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" gutterBottom fontWeight="bold">
                    {blog.Title || "No Title"}
                  </Typography>
                  <Typography variant="body1" color="text.secondary">
                    {blog.Description
                      ? blog.Description.slice(0, 150) + "..."
                      : "No Description"}
                  </Typography>
                </CardContent>
              </CardActionArea>

              {blog.slug && (
                <Button
                  size="medium"
                  variant="contained"
                  sx={{ display: "block", mx: "auto", mt: 1 }}
                  onClick={() => navigate(`/blog/${blog.slug}`)}
                >
                  Read More
                </Button>
              )}
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};

export default Blogs;
