const httpStatus = require("http-status");
const ApiError = require("../utils/apiError");



const errorConverter = (err,req,res,next)=>{
    let error = err;
    const statusCode = error?.statusCode?httpStatus.status.BAD_REQUEST:httpStatus.status.INTERNAL_SERVER_ERROR;
    const message = error.message ||"Internal Server Error";
    error = new ApiError(statusCode,message,false,err.stack)
    next(error)
}

const errorHandler = (err, req, res, next) => {
  let { statusCode, message } = err;
  if (config.env === 'production' && !err.isOperational) {
    statusCode = httpStatus.INTERNAL_SERVER_ERROR;
    message = httpStatus[httpStatus.INTERNAL_SERVER_ERROR];
  }

  res.locals.errorMessage = err.message;

  const response = {
    code: statusCode,
    message,
    ...(config.env === 'development' && { stack: err.stack }),
  };

  if (config.env === 'development') {
    console.error(err);
  }

  res.status(statusCode).send(response);
};

module.exports = {errorConverter,errorHandler}