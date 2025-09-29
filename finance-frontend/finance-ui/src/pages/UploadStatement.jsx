import React, { useState } from "react";
import {
  Box,
  Button,
  Typography,
  Paper,
  LinearProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import api from "../services/api";

export default function UploadStatement() {
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setMsg("");
  };

  const upload = async () => {
    if (!file) {
      setMsg("Please select a PDF file.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await api.uploadStatement(formData);
      setMsg(res.message || "Upload successful!");
    } catch (err) {
      setMsg(err.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Upload Bank Statement
      </Typography>

      <Paper
        sx={{
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Button
          variant="contained"
          component="label"
          startIcon={<CloudUploadIcon />}
        >
          Select PDF
          <input
            type="file"
            accept="application/pdf"
            hidden
            onChange={handleFileChange}
          />
        </Button>

        {file && (
          <Typography variant="body2" color="text.secondary">
            Selected: {file.name}
          </Typography>
        )}

        <Button
          variant="contained"
          color="primary"
          onClick={upload}
          disabled={!file || loading}
        >
          {loading ? "Uploading..." : "Upload"}
        </Button>

        {loading && <LinearProgress sx={{ width: "100%", mt: 2 }} />}

        {msg && (
          <Typography
            variant="body2"
            sx={{ mt: 2 }}
            color={msg.includes("success") ? "success.main" : "error.main"}
          >
            {msg}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}
