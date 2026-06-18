const express = require("express");
const cors = require("cors");
const pool = require("./db/db-connection");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// ✅ Login route with JWT
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const [rows] = await pool.query(
      "SELECT * FROM login WHERE username=? AND password=?",
      [username, password]
    );

    if (rows.length > 0) {
      const user = rows[0];

      // ✅ Generate JWT with expiry
      const token = jwt.sign(
        { id: user.id, role: user.role },
        "abc@2026",   // ⚠️ secret key (keep in .env for production)
        { expiresIn: "1h" }
      );

      res.json({ token, role: user.role });
    } else {
      res.status(401).json({ error: "Invalid credentials" });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ Import patient routes from api/routes folder
const patientRoutes = require("./api/routes/patientRoutes");

app.use("/api/patient", patientRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));
