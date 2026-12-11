import {
  PRODUCT_LIMITS,
  normalizeOptionalText,
  normalizePrice,
  normalizeRequiredText,
} from './product';
import { InvalidProductError } from './product-errors';

/**
 * Datos de entrada ya normalizados para los casos de uso. La capa HTTP puede
 * entregar el cuerpo de la petición como unknown y delegar aquí la validación,
 * de modo que el core nunca dependa de Express ni de un validador externo.
 */
export interface CreateProductInput {
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
}

export interface UpdateProductInput {
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  category?: string;
}

export const PRODUCT_INPUT_FIELDS = [
  'name',
  'sku',
  'price',
  'description',
  'category',
] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

function isRecord(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}

function requireBody(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) {
    throw new InvalidProductError('El cuerpo de la solicitud debe ser un objeto JSON.', {
      reason: 'INVALID_BODY',
    });
  }
  return payload;
}

export function parseCreateProductInput(payload: unknown): CreateProductInput {
  const body = requireBody(payload);
  const input: CreateProductInput = {
    name: normalizeRequiredText(body.name, 'name', PRODUCT_LIMITS.name),
    sku: normalizeRequiredText(body.sku, 'sku', PRODUCT_LIMITS.sku),
    price: normalizePrice(body.price),
  };
  const description = normalizeOptionalText(
    body.description,
    'description',
    PRODUCT_LIMITS.description,
  );
  if (description !== undefined) {
    input.description = description;
  }
  const category = normalizeOptionalText(body.category, 'category', PRODUCT_LIMITS.category);
  if (category !== undefined) {
    input.category = category;
  }
  return input;
}

export function parseUpdateProductInput(payload: unknown): UpdateProductInput {
  const body = requireBody(payload);
  const keys = Object.keys(body);
  if (keys.length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un campo.', {
      reason: 'EMPTY_UPDATE',
    });
  }

  const unknownFields = keys.filter(
    (key) => !(PRODUCT_INPUT_FIELDS as readonly string[]).includes(key),
  );
  if (unknownFields.length > 0) {
    throw new InvalidProductError('La actualización contiene campos no permitidos.', {
      reason: 'UNKNOWN_FIELDS',
      fields: unknownFields,
    });
  }

  const input: UpdateProductInput = {};
  if (body.name !== undefined) {
    input.name = normalizeRequiredText(body.name, 'name', PRODUCT_LIMITS.name);
  }
  if (body.sku !== undefined) {
    input.sku = normalizeRequiredText(body.sku, 'sku', PRODUCT_LIMITS.sku);
  }
  if (body.price !== undefined) {
    input.price = normalizePrice(body.price);
  }
  if (body.description !== undefined) {
    const description = normalizeOptionalText(
      body.description,
      'description',
      PRODUCT_LIMITS.description,
    );
    if (description !== undefined) {
      input.description = description;
    }
  }
  if (body.category !== undefined) {
    const category = normalizeOptionalText(body.category, 'category', PRODUCT_LIMITS.category);
    if (category !== undefined) {
      input.category = category;
    }
  }

  if (Object.keys(input).length === 0) {
    throw new InvalidProductError(
      'La actualización debe incluir al menos un campo con un valor válido.',
      { reason: 'EMPTY_UPDATE' },
    );
  }
  return input;
}

export function hasUpdatableFields(input: UpdateProductInput): boolean {
  return Object.keys(input).length > 0;
}

export const normalizeCreateProductInput = parseCreateProductInput;
export const normalizeUpdateProductInput = parseUpdateProductInput;
export const validateCreateProductInput = parseCreateProductInput;
export const validateUpdateProductInput = parseUpdateProductInput;