// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';

import {
  InvalidProductError,
  ProductError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import { CreateProductInput } from '../../domain/product-inputs';
import { Product } from '../../domain/product';
import { ProductRepository } from '../../domain/product-repository.port';

const MAX_NAME_LENGTH = 120;
const MAX_SKU_LENGTH = 64;
const MAX_DESCRIPTION_LENGTH = 500;
const MAX_CATEGORY_LENGTH = 80;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isProductRepository(value: unknown): value is ProductRepository {
  return isRecord(value) && typeof value.create === 'function';
}

function defineHiddenProperty(target: object, property: string, value: unknown): void {
  Object.defineProperty(target, property, {
    configurable: true,
    enumerable: false,
    value,
    writable: true,
  });
}

function withCause<T extends Error>(error: T, cause: unknown): T {
  defineHiddenProperty(error, 'cause', cause);
  return error;
}

function normalizeRequiredText(value: unknown, field: string, maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena de texto.`, { field });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} es obligatorio.`, { field });
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo ${field} no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }

  return normalized;
}

function normalizeOptionalText(
  value: unknown,
  field: string,
  maxLength: number,
): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena de texto.`, { field });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    return undefined;
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo ${field} no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }

  return normalized;
}

function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new InvalidProductError('El campo price debe ser un número finito.', {
      field: 'price',
    });
  }

  if (value <= 0) {
    throw new InvalidProductError('El campo price debe ser mayor que cero.', {
      field: 'price',
      value,
    });
  }

  return value;
}

function resolveArguments(
  first: CreateProductInput | ProductRepository,
  second: CreateProductInput | ProductRepository,
): { input: CreateProductInput; repository: ProductRepository } {
  if (isProductRepository(first)) {
    return { input: second as CreateProductInput, repository: first };
  }

  if (isProductRepository(second)) {
    return { input: first as CreateProductInput, repository: second };
  }

  throw new InvalidProductError('No se recibió un repositorio de productos válido.', {
    field: 'repository',
  });
}

export async function createProduct(
  input: CreateProductInput,
  repository: ProductRepository,
): Promise<Product>;
export async function createProduct(
  repository: ProductRepository,
  input: CreateProductInput,
): Promise<Product>;
export async function createProduct(
  first: CreateProductInput | ProductRepository,
  second: CreateProductInput | ProductRepository,
): Promise<Product> {
  throw new Error('TODO(reto): createProduct');
}

export default createProduct;