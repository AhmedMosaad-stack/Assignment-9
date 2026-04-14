import envConfig from "../env.config.js";

// Centralized error middleware for all unhandled route/service errors.
const globalErrorHandler = (err, req, res, next) => {
  // Keep a server-side log for debugging purposes.
  if (envConfig.NODE_ENV == "dev") {
    console.log({ err });
  }

  // Handle Mongoose schema validation errors with a client-friendly response.
  const isValidationError = err?.name === "ValidationError";
  const validationMessage = Object.values(err?.errors || {})
    .map((fieldError) => fieldError?.message)
    .filter(Boolean)
    .join(", ");

  // Prefer explicit status from app errors, otherwise fallback to 500.
  const statusCode = isValidationError ? 400 : err?.cause?.status || 500;
  const message = isValidationError
    ? validationMessage || "Validation failed"
    : err?.message || "Internal Server Error";

  // Send normalized error payload.
  res.status(statusCode).json({ message });
};

export default globalErrorHandler;
