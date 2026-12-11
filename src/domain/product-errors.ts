export const PRODUCT_ERROR_CODES = [
  'INVALID_PRODUCT',
  'PRODUCT_NOT_FOUND',
  'PRODUCT_ALREADY_EXISTS',
  'PERSISTENCE_ERROR',
] as const;

export type ProductErrorCode = (typeof PRODUCT_ERROR_CODES)[number];

const HTTP_STATUS_BY_CODE: Record<ProductErrorCode, number> = {
  INVALID_PRODUCT: 400,
  PRODUCT_NOT_FOUND: 404,
  PRODUCT_ALREADY_EXISTS: 409,
  PERSISTENCE_ERROR: 500,
};

export interface ProductErrorResponse {
  error: {
    code: ProductErrorCode;
    message: string;
  };
}

/**
 * Error base del dominio. Cada subclase fija el código de negocio y el estado
 * HTTP asociado, para que el adaptador HTTP solo tenga que traducir el error a
 * la forma { error: { code, message } } sin conocer detalles de DynamoDB.
 */
export class ProductError extends Error {
  readonly code: ProductErrorCode;
  readonly httpStatus: number;
  readonly statusCode: number;
  readonly details?: unknown;

  constructor(code: ProductErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
    this.code = code;
    this.httpStatus = HTTP_STATUS_BY_CODE[code];
    this.statusCode = this.httpStatus;
    if (details !== undefined) {
      this.details = details;
    }
  }

  toResponse(): ProductErrorResponse {
    return {
      error: {
        code: this.code,
        message: this.message,
      },
    };
  }
}

export class InvalidProductError extends ProductError {
  constructor(message = 'Los datos del producto no son válidos.', details?: unknown) {
    super('INVALID_PRODUCT', message, details);
  }
}

export class ProductNotFoundError extends ProductError {
  constructor(productId = 'desconocido', ...rest: unknown[]) {
    super('PRODUCT_NOT_FOUND', `No existe un producto con id "${productId}".`, {
      productId,
      extra: rest.length > 0 ? rest : undefined,
    });
  }
}

export class ProductAlreadyExistsError extends ProductError {
  constructor(identifier = 'desconocido', ...rest: unknown[]) {
    super('PRODUCT_ALREADY_EXISTS', `Ya existe un producto con identificador "${identifier}".`, {
      identifier,
      extra: rest.length > 0 ? rest : undefined,
    });
  }
}

export class ProductPersistenceError extends ProductError {
  readonly originalError?: unknown;

  constructor(
    message = 'No fue posible completar la operación de persistencia.',
    originalError?: unknown,
    details?: unknown,
  ) {
    super('PERSISTENCE_ERROR', message, details);
    if (originalError !== undefined) {
      this.originalError = originalError;
    }
  }
}

export function isProductError(error: unknown): error is ProductError {
  return error instanceof ProductError;
}

export function toProductError(error: unknown): ProductError {
  if (isProductError(error)) {
    return error;
  }
  if (error instanceof Error) {
    return new ProductPersistenceError(error.message, error);
  }
  return new ProductPersistenceError('Ocurrió un error desconocido de persistencia.', error);
}