import AppError from "../utils/AppError.js";

export function errorHandler(error, req, res, next) {
    console.error("Error:",error);

    let statusCode = 500;

    if (error instanceof TypeError) {
        statusCode = 422;
    }
    else if(error instanceof AppError){
        statusCode=error.statusCode;
    }
    else if(error.status){
        statusCode=error.status;
    }
    const message=statusCode>=500?"Internal server error":error.message;

    res.status(statusCode).json({
        success: false,
        message
    });
}

//midleware .name change ,