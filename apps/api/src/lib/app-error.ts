import type { ErrorCodeType, ValidationIssueType } from '@deskvio/shared';

export class AppError extends Error {
  constructor(
    readonly code: ErrorCodeType,
    readonly status: number,
    readonly details?: ValidationIssueType[],
  ) {
    super(code);
    this.name = 'AppError';
  }
}
