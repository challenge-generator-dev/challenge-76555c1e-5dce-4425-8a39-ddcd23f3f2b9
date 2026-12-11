// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Product, UpdateProductData } from '../../domain/product';
import type { UpdateProductInput } from '../../domain/product-inputs';
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import type { ProductRepository } from '../../domain/product-repository.port';

const PRODUCT_ID_MAX_LENGTH = 128;
const NAME_MAX_LENGTH = 160;
const SKU_MAX_LENGTH = 80;
const OPTIONAL_TEXT_MAX_LENGTH = 500;
const ALLOWED_UPDATE_FIELDS = ['name', 'sku', 'price', 'description', 'category'] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasOwn(source: Record<string, unknown>, field: string): boolean {
  return Object.prototype.hasOwnProperty.call(source, field);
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

function normalizeRequiredText(value: unknown, field: 'name' | 'sku', maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena.`, { field, value });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} no puede estar vacío.`, { field });
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(`El campo ${field} supera la longitud permitida.`, {
      field,
      maxLength,
    });
  }

  return normalized;
}

function normalizeOptionalText(value: unknown, field: 'description' | 'category'): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena.`, { field, value });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} no puede estar vacío.`, { field });
  }

  if (normalized.length > OPTIONAL_TEXT_MAX_LENGTH) {
    throw new InvalidProductError(`El campo ${field} supera la longitud permitida.`, {
      field,
      maxLength: OPTIONAL_TEXT_MAX_LENGTH,
    });
  }

  return normalized;
}

function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new InvalidProductError('El precio debe ser un número finito mayor que cero.', {
      field: 'price',
      value,
    });
  }

  return value;
}

function normalizeUpdateChanges(value: unknown): UpdateProductData {
  if (!isRecord(value)) {
    throw new InvalidProductError('Los cambios del producto deben ser un objeto.', { value });
  }

  const receivedFields = Object.keys(value);

  if (receivedFields.length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un campo.', {
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  const unknownFields = receivedFields.filter(
    (field) => !(ALLOWED_UPDATE_FIELDS as readonly string[]).includes(field),
  );

  if (unknownFields.length > 0) {
    throw new InvalidProductError('La actualización contiene campos no permitidos.', {
      unknownFields,
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  const changes: UpdateProductData = {};

  if (hasOwn(value, 'name') && value.name !== undefined) {
    changes.name = normalizeRequiredText(value.name, 'name', NAME_MAX_LENGTH);
  }

  if (hasOwn(value, 'sku') && value.sku !== undefined) {
    changes.sku = normalizeRequiredText(value.sku, 'sku', SKU_MAX_LENGTH);
  }

  if (hasOwn(value, 'price') && value.price !== undefined) {
    changes.price = normalizePrice(value.price);
  }

  if (hasOwn(value, 'description') && value.description !== undefined) {
    changes.description =
      value.description === null
        ? null
        : normalizeOptionalText(value.description, 'description');
  }

  if (hasOwn(value, 'category') && value.category !== undefined) {
    changes.category =
      value.category === null ? null : normalizeOptionalText(value.category, 'category');
  }

  if (Object.keys(changes).length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un cambio efectivo.', {
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  return changes;
}

function isProductRepository(value: unknown): value is ProductRepository {
  return (
    isRecord(value) &&
    typeof value.findById === 'function' &&
    typeof value.update === 'function'
  );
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

function toUpdateError(error: unknown, productId: string): Error {
  if (error instanceof ProductError) {
    return error;
  }

  if (isConditionalCheckFailed(error)) {
    return new ProductNotFoundError(productId);
  }

  return new ProductPersistenceError('No fue posible actualizar el producto.', error);
}

function mergeProduct(existing: Product, productId: string, changes: UpdateProductData): Product {
  const updated: Product = {
    id: existing.id || productId,
    name: changes.name !== undefined ? changes.name : existing.name,
    sku: changes.sku !== undefined ? changes.sku : existing.sku,
    price: changes.price !== undefined ? changes.price : existing.price,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const description =
    changes.description !== undefined ? changes.description : existing.description;
  const category = changes.category !== undefined ? changes.category : existing.category;

  if (description !== undefined && description !== null) {
    updated.description = description;
  }

  if (category !== undefined && category !== null) {
    updated.category = category;
  }

  return updated;
}

interface UpdateArguments {
  productIdValue: unknown;
  changesValue: unknown;
  repositoryValue: unknown;
}

function resolveUpdateArguments(
  first: unknown,
  second: unknown,
  third: unknown,
): UpdateArguments {
  if (isRecord(first) && typeof first.update === 'function') {
    return { productIdValue: second, changesValue: third, repositoryValue: first };
  }

  return { productIdValue: first, changesValue: second, repositoryValue: third };
}

export async function updateProduct(
  id: string,
  changes: UpdateProductInput,
  repository: ProductRepository,
): Promise<Product>;
export async function updateProduct(
  repository: ProductRepository,
  id: string,
  changes: UpdateProductInput,
): Promise<Product>;
export async function updateProduct(
  first: unknown,
  second: unknown,
  third: unknown,
): Promise<Product> {
  throw new Error('TODO(reto): updateProduct');
}