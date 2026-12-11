// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import type { ProductRepository } from '../../domain/product-repository.port';

const PRODUCT_ID_MAX_LENGTH = 128;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeProductId(value: unknown): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError('El identificador del producto debe ser una cadena.', { id: value });
  }

  const productId = value.trim();

  if (productId.length === 0) {
    throw new InvalidProductError('El identificador del producto no puede estar vacío.', { id: value });
  }

  if (productId.length > PRODUCT_ID_MAX_LENGTH) {
    throw new InvalidProductError('El identificador del producto supera la longitud permitida.', {
      id: productId,
      maxLength: PRODUCT_ID_MAX_LENGTH,
    });
  }

  return productId;
}

function isProductRepository(value: unknown): value is ProductRepository {
  return isRecord(value) && typeof value.delete === 'function';
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!isRecord(error)) {
    return false;
  }

  const name = error.name;
  const code = error.code;
  const type = error.__type;

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    type === 'ConditionalCheckFailedException' ||
    (typeof type === 'string' && type.endsWith('#ConditionalCheckFailedException'))
  );
}

function toDeleteError(error: unknown, productId: string): Error {
  if (error instanceof ProductError) {
    return error;
  }

  if (isConditionalCheckFailed(error)) {
    return new ProductNotFoundError(productId);
  }

  return new ProductPersistenceError('No fue posible eliminar el producto.', error);
}

interface DeleteArguments {
  productIdValue: unknown;
  repositoryValue: unknown;
}

function resolveDeleteArguments(first: unknown, second: unknown): DeleteArguments {
  if (isRecord(first) && typeof first.delete === 'function') {
    return { productIdValue: second, repositoryValue: first };
  }

  return { productIdValue: first, repositoryValue: second };
}

export async function deleteProduct(
  id: string,
  repository: ProductRepository,
): Promise<void>;
export async function deleteProduct(
  repository: ProductRepository,
  id: string,
): Promise<void>;
export async function deleteProduct(first: unknown, second: unknown): Promise<void> {
  throw new Error('TODO(reto): deleteProduct');
}