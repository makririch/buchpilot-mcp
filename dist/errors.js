export var ErrorCode;
(function (ErrorCode) {
    ErrorCode["AUTH_FAILED"] = "AUTH_FAILED";
    ErrorCode["RATE_LIMITED"] = "RATE_LIMITED";
    ErrorCode["NOT_FOUND"] = "NOT_FOUND";
    ErrorCode["VALIDATION_ERROR"] = "VALIDATION_ERROR";
    ErrorCode["BACKEND_ERROR"] = "BACKEND_ERROR";
    ErrorCode["SYNC_CONFLICT"] = "SYNC_CONFLICT";
    ErrorCode["CONFIG_MISSING"] = "CONFIG_MISSING";
    ErrorCode["BACKEND_NOT_CONFIGURED"] = "BACKEND_NOT_CONFIGURED";
})(ErrorCode || (ErrorCode = {}));
export function createError(code, message, details) {
    return {
        code,
        message,
        ...(details && { details }),
        ...(code === ErrorCode.RATE_LIMITED && { retry_after_ms: 500 }),
    };
}
export function isRetryable(error) {
    return error.code === ErrorCode.RATE_LIMITED || error.code === ErrorCode.BACKEND_ERROR;
}
