class ErrorHandler extends Error {
  constructor(message, statusCode, from) {
    super(message);

    this.statusCode = statusCode;
    this.from = from;
    this.status = String(statusCode).startsWith("4") ? "Client Error" : "Sever Error";
    this.success = false;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

export default ErrorHandler;
