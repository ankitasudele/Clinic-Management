const express = require("express");
const router = express.Router();
const pool = require("../../db/db-connection");

// Create patient
router.post("/", async (req, res) => {
  const { name, age, gender, bloodGroup, address, disease } = req.body;
  try {
    await pool.query(
      "INSERT INTO patient (name, age, gender, bloodGroup, address, disease) VALUES (?, ?, ?, ?, ?, ?)",
      [name, age, gender, bloodGroup, address, disease]
    );
    res.json({ message: "Patient added successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error adding patient" });
  }
});

// Read patients
router.get("/", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM patient");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: "Error fetching patients" });
  }
});

// Update patient
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, age, gender, bloodGroup, address, disease } = req.body;
  try {
    await pool.query(
      "UPDATE patient SET name=?, age=?, gender=?, bloodGroup=?, address=?, disease=? WHERE id=?",
      [name, age, gender, bloodGroup, address, disease, id]
    );
    res.json({ message: "Patient updated successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error updating patient" });
  }
});

// Delete patient
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query("DELETE FROM patient WHERE id=?", [id]);
    res.json({ message: "Patient deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting patient" });
  }
});

module.exports = router;
