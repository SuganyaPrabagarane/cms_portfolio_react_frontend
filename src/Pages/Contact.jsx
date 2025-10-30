import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";

function Contact() {
  // API base URL from your Vite environment variable
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:1337";

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  // Status feedback state
  const [status, setStatus] = useState({
    loading: false,
    message: "",
    error: false,
  });

  // Handle field changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, message: "Sending...", error: false });

    try {
      // Send POST request to Strapi (use correct field casing)
      const res = await axios.post(`${API_URL}/api/contacts`, {
        data: {
          Name: formData.name,
          Email: formData.email,
          Message: formData.message,
        },
      });

      console.log("Response from Strapi:", res.data);

      setStatus({
        loading: false,
        message: "Message sent successfully!",
        error: false,
      });

      // Clear form
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Strapi error:", error.response?.data || error.message);
      setStatus({
        loading: false,
        message: "Failed to send message.",
        error: true,
      });
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        maxWidth: 450,
        mx: "auto",
        mt: 5,
        p: 3,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 2,
        boxShadow: 3,
        borderRadius: 2,
        bgcolor: "background.paper",
      }}
    >
      <Typography variant="h5" align="center" gutterBottom>
        Contact Me
      </Typography>

      <TextField
        label="Your Name"
        name="name"
        variant="outlined"
        value={formData.name}
        onChange={handleChange}
        required
        fullWidth
      />

      <TextField
        label="Your Email"
        name="email"
        type="email"
        variant="outlined"
        value={formData.email}
        onChange={handleChange}
        required
        fullWidth
      />

      <TextField
        label="Your Message"
        name="message"
        variant="outlined"
        multiline
        rows={4}
        value={formData.message}
        onChange={handleChange}
        required
        fullWidth
      />

      <Button
        type="submit"
        variant="contained"
        color="primary"
        disabled={status.loading}
        sx={{ py: 1.2, width: 200 }}
      >
        {status.loading ? <CircularProgress size={24} color="inherit" /> : "Send"}
      </Button>

      {status.message && (
        <Alert
          severity={status.error ? "error" : "success"}
          sx={{ mt: 2 }}
        >
          {status.message}
        </Alert>
      )}
    </Box>
  );
}

export default Contact;
