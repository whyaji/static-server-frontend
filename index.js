require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the React app build directory
app.use(express.static(path.join(__dirname, "frontend", "dist")));

// Handle React routing, return all requests to React app (for client-side routing)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`url: http://localhost:${PORT}`);
  console.log(
    `Serving static files from: ${path.join(__dirname, "frontend", "dist")}`
  );
});
