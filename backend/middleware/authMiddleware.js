const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {

    const token = req.headers.authorization;

    // Check token exists
    if (!token) {

        return res.status(401).json({
            message: "No Token, Access Denied"
        });
    }

    try {

        // Verify token
        const decoded = jwt.verify(token, "secretkey");

        // Save decoded user info
        req.user = decoded;

        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid Token"
        });
    }
};

module.exports = authMiddleware;