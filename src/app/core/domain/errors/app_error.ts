import { HttpStatusCode } from "../../data";


export class AppError extends Error {
  constructor(
    readonly statusCode: number,
    message: string,
  ) {
    super(message);
    this.name = 'AppError';
  }

  static badRequest(message = ''): AppError {
    return new AppError(HttpStatusCode.BAD_REQUEST, message);
  }

  static unauthorized(message = ''): AppError {
    return new AppError(HttpStatusCode.UNAUTHORIZED, message);
  }

  static forbidden(message = ''): AppError {
    return new AppError(HttpStatusCode.FORBIDDEN, message);
  }

  static notFound(message = ''): AppError {
    return new AppError(HttpStatusCode.NOT_FOUND, message);
  }

  static conflict(message = ''): AppError {
    return new AppError(HttpStatusCode.CONFLICT, message);
  }

  static tooManyRequests(message = ''): AppError {
    return new AppError(HttpStatusCode.TOO_MANY_REQUESTS, message);
  }

  static internalServerError(message = ''): AppError {
    return new AppError(HttpStatusCode.INTERNAL_SERVER_ERROR, message);
  }

  static serviceUnavailable(message = ''): AppError {
    return new AppError(HttpStatusCode.SERVICE_UNAVAILABLE, message);
  }

  static unexpected(message = ''): AppError {
    return new AppError(HttpStatusCode.INTERNAL_SERVER_ERROR, message);
  }
}