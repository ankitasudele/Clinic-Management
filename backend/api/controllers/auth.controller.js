const jwt = require("jsonwebtoken");
const { findUser } = require("../models/user.model");

exports.login = async (req, res) => {
  const { username, password } = req.body;
  const user = await findUser(username, password);

  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    "secretKey123",
    { expiresIn: "1h" }
  );

  let redirectPath = "";
  if (user.role === "doctor") redirectPath = "/doctor/dashboard";
  else if (user.role === "patient") redirectPath = "/patient/dashboard";

  res.json({ token, redirect: redirectPath });
};
