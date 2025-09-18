import * as authService from "../services/authService.js";

export const signup = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await authService.signup(email, password);
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await authService.login(email, password);
    if (!result) return res.status(401).json({ error: "Invalid credentials" });
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
