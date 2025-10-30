import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import { Typography, CircularProgress, Alert, Box, Button } from "@mui/material";

const BlogDetails = () => {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    if (!slug) return;

    axios
      .get(`${API_URL}/api/blogs?filters[slug][$eq]=${slug}&populate=*`)
      .then((res) => setBlog(res.data.data[0]))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, [slug, API_URL]);

  if (loading) return <CircularProgress sx={{ mt: 4 }} />;
  if (error) return <Alert severity="error">Error: {error.message}</Alert>;
  if (!blog) return <Typography>No blog found</Typography>;

  const imageUrl =
    blog.Image?.formats?.large?.url || blog.Image?.url || null;
  const fullImageUrl = imageUrl ? `${API_URL}${imageUrl}` : null;

  return (
    <Box sx={{ p: 4, width: "100%", maxWidth: 800, mx: "auto" }}> 
      <Typography variant="h3" gutterBottom>
        {blog.Title}
      </Typography>
      {fullImageUrl && (
        <Box
          component="img"
          src={fullImageUrl}
          alt={blog.Title}
          sx={{ width: "100%", maxHeight: 400, objectFit: "cover", mb: 2, borderRadius: 2 }}
        />
      )}
      <Typography variant="body1" sx={{ whiteSpace: "pre-line" }}>
        {blog.Description}
      </Typography>
      <Box sx={{ p: 3 }}>

          <Button
                  size="medium"
                  variant="contained"
                  sx={{ display: "block", mx: "auto", mt: 1 }}
                  onClick={() => navigate(-1)}
                >
                  Back
                </Button>
        </Box>

    </Box>
  );
};

export default BlogDetails;
