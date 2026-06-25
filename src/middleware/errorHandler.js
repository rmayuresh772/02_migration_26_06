const sendErrorDev = (err, res) => {
    res.status(err.statusCode || 500).json({
        success: false,
        message: err.message,
        statusCode: err.statusCode || 500,
        stack: err.stack
    });
};

const sendErrorProd = (err, res) => {
    // Operational errors
    if (err.isOperational) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            statusCode: err.statusCode
        });
    }

    // Programming or unknown errors
    console.error("UNEXPECTED ERROR:", err);

    return res.status(500).json({
        success: false,
        message: "Something went wrong",
        statusCode: 500
    });
};

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;

    if (process.env.NODE_ENV === "development") {
        return sendErrorDev(err, res);
    }

    return sendErrorProd(err, res);
};

module.exports = globalErrorHandler;