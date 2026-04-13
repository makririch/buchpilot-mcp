export enum ErrorCode {
  AUTH_FAILED = "AUTH_FAILED",
  RATE_LIMITED = "RATE_LIMITED",
  NOT_FOUND = "NOT_FOUND",
  VALIDATION_ERROR = "VALIDATION_ERROR",
  BACKEND_ERROR = "BACKEND_ERROR",
  SYNC_CONFLICT = "SYNC_CONFLICT",
  CONFIG_MISSING = "CONFIG_MISSING",
  BACKEND_NOT_CONFIGURED = "BACKEND_NOT_CONFIGURED",
}

export interface BuchPilotError {
  code: ErrorCode;
  message: string;
  details?: Record<string, unknown>;
  retry_after_ms?: number;
}

export function createError(
  code: ErrorCode,
  message: string,
  details?: Record<string, unknown>,
): BuchPilotError {
  return {
    code,
    message,
    ...(details && { details }),
    ...(code === ErrorCode.RATE_LIMITED && { retry_after_ms: 500 }),
  };
}

export function isRetryable(error: BuchPilotError): boolean {
  return error.code === ErrorCode.RATE_LIMITED || error.code === ErrorCode.BACKEND_ERROR;
}
