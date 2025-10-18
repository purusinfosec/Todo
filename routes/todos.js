// routes/todos.js

const express = require("express");
const router = express.Router();

// Import controller
const { createTodo } = require("../controllers/createTodo");

// Define API routes
router.post("/createTodo", createTodo);

// Export router
module.exports = router;
