import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Check if the Authorization header exists and starts with "Bearer"
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      // Extract the token part after "Bearer "
      token = req.headers.authorization.split(" ")[1];
    }

    // 2. If no token was sent, block access
    if (!token) {
      return res.status(401).json({ error: "Not authorized. No token provided." });
    }

    // 3. Verify the token using your JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach the logged-in user (without password) to req.user
    req.user = await User.findById(decoded.id).select("-password");

    // 5. Pass control to the next middleware or controller
    next();
  } catch (error) {
    res.status(401).json({ error: "Not authorized. Invalid or expired token." });
  }
};