const express = require("express");
const cors = require("cors");

const app = express();

/* ✅ CORS CONFIG (FINAL & CORRECT) */
const corsOptions = {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};

/* ✅ APPLY CORS */
app.use(cors(corsOptions));

/* ✅ HANDLE PREFLIGHT REQUESTS */
app.options("*", cors(corsOptions));

/* ✅ BODY PARSER */
app.use(express.json());

/* ✅ ROUTES */
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/roles", require("./routes/roleRoutes"));
app.use("/api/permissions", require("./routes/permissionRoutes"));

/* ✅ TEST CORS */
app.get("/test-cors", (req, res) => {
  res.json({ message: "CORS works!" });
});

/* ✅ ROOT */
app.get("/", (req, res) => {
  res.send("API is running...");
});

/* ✅ SERVER */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
