import jwt from 'jsonwebtoken';

// User authentication middleware
const authUser = async (req, res, next) => {
    try {
        const { token } = req.headers;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No token provided",
            });
        }

        const token_decode = jwt.verify(token, process.env.JWT_SECRET);

        // Ensure req.body is defined
        req.body = req.body || {};
        req.body.userId = token_decode.id;

        next();
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token",
            });
        }

        console.error("AuthUser middleware error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export default authUser;