// index.js

// Import express
const express = require("express");
const app = express();

// Load environment variables
require("dotenv").config();

// Set port (default 4000 if not in .env)
const PORT = process.env.PORT || 4000;

// Middleware to parse JSON request body
app.use(express.json());

// Import routes for Todo API
const todoRoutes = require("./routes/todos");

// Mount the Todo API routes
app.use("/api/v1", todoRoutes);

// Default route
app.get("/", (req, res) => {
  res.send("<h1>This is HOMEPAGE</h1>");
});

// Connect to the database
const dbConnect = require("./config/database");
dbConnect();

// Start the server
// app.listen(PORT, () => {
//   console.log(`✅ Server started successfully at port ${PORT}`);
// });

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));



// default routes

app.get("/", (req, res) => {
  res.send (`<h1> This is HOMEPAGE body</h1>`);
})