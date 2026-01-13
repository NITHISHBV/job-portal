const jwt = require("jsonwebtoken");

module.exports = (roles = []) => {
  return (req, res, next) => {
    try {
      const token = req.headers.authorization;
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json("Access denied");
      }

      req.user = decoded;
      next();
    } catch {
      res.status(401).json("Unauthorized");
    }
  };
};
