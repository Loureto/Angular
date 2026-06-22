import { AppError } from "../../../../core";
import { HttpStatusCode } from "../../../../core/data";

export class AuthError extends AppError {
  constructor(
    statusCode: number,
    message: string,
  ) {
    super(statusCode, message);
    this.name = 'AuthError';
  }

  static fromStatusCode(
    statusCode: number,
    message?: string,
  ): AuthError {
    switch (statusCode) {
      case HttpStatusCode.BAD_REQUEST:
        return AuthError.badRequest(message);

      case HttpStatusCode.UNAUTHORIZED:
        return AuthError.unauthorized(message);

      case HttpStatusCode.NOT_FOUND:
        return AuthError.notFound(message);

      default:
        return AuthError.unexpected(message);
    }
  }
}