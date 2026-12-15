import AppError from "../utils/AppError.js";

export function errorHandler(error, req, res, next) {

    console.error("Error:", error);

    if (res.headersSent) {
        return next(error);
    }

    const statusCode = error instanceof AppError
        ? error.statusCode
        : 500;

    const message = error instanceof AppError
        ? error.message
        : "Internal server error";

    res.status(statusCode).json({
        success: false,
        message
    });
}