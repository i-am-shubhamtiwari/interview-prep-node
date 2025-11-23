const {BAD_REQUEST,UNAUTHORIZED,FORBIDDEN,NOT_FOUND,CONFLICT,UNPROCESSABLE_ENTITY,INTERNAL_SERVER_ERROR} = require("../constants/StatusCode");

const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || INTERNAL_SERVER_ERROR;
    console.log(err,"statusCode");
    let message = err.message || "Something went wrong";
    switch (statusCode) {
        case BAD_REQUEST:
            message = message || "Bad Request";
            break;

        case UNAUTHORIZED:
            message = message || "Unauthorized Access";
            break;

        case FORBIDDEN:
            message = message || "Forbidden";
            break;

        case NOT_FOUND:
            message = message || "Resource Not Found";
            break;

        case CONFLICT:
            message = message || "Conflict Occurred";
            break;

        case UNPROCESSABLE_ENTITY:
            message = message || "Invalid Data Format";
            break;

        default:
            statusCode = INTERNAL_SERVER_ERROR;
            message = "Internal Server Error";
    }

    res.status(statusCode).json({
        success: false,
        stackTrace:err.stack,
        message,
    });
};

module.exports = errorHandler;
