import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const token = req.headers.token;
  if (!token) return res.status(401).json({ message: "Token required" });

  jwt.verify(token, "SECRET_KEY", (err, decoded) => {
    if (err) return res.status(401).json({ message: "Invalid token" });
    req.userId = decoded.userId;
    next();
  });
};
