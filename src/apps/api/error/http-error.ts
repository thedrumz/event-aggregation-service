import { StatusCodes } from 'http-status-codes';

import { isNil } from '@shared/utils/type-checkers.js';

export interface HttpError {
  code: string;
  statusCode: number;
  message: string;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function isHttpError(error: any): error is HttpError {
  return (
    !isNil(error.code) && !isNil(error.statusCode) && !isNil(error.message)
  );
}

export function NotFound(message: string): HttpError {
  return {
    code: 'NOT_FOUND',
    statusCode: StatusCodes.NOT_FOUND,
    message
  };
}

export function BadRequest(message: string): HttpError {
  return {
    code: 'BAD_REQUEST',
    statusCode: StatusCodes.BAD_REQUEST,
    message
  };
}

export function Unauthorized(message: string): HttpError {
  return {
    code: 'UNAUTHORIZED',
    statusCode: StatusCodes.UNAUTHORIZED,
    message
  };
}

export function Forbidden(message: string): HttpError {
  return {
    code: 'FORBIDDEN',
    statusCode: StatusCodes.FORBIDDEN,
    message
  };
}

export function Conflict(message: string): HttpError {
  return {
    code: 'CONFLICT',
    statusCode: StatusCodes.CONFLICT,
    message
  };
}

export function InternalServerError(): HttpError {
  return {
    code: 'INTERNAL_SERVER_ERROR',
    statusCode: StatusCodes.INTERNAL_SERVER_ERROR,
    message: 'Something went wrong'
  };
}
