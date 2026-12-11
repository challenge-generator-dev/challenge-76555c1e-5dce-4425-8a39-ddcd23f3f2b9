// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidProductError } from './product-errors';

/**
 * Entidad de dominio que representa un producto del catálogo.
 *
 * Las reglas de validación viven aquí. La generación de identificadores y la
 * obtención de fechas se resuelven en las piezas de casos de uso que consumen
 * esta entidad, de modo que el dominio no decide la identidad del producto.
 */
export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  id?: string;
  name: string;
  sku: string;
  price: number;
  description?: string | null;
  category?: string | null;
  createdAt?: string;
  updatedAt?: string;
  now?: string;
}

export interface UpdateProductData {
  name?: string;
  sku?: string;
  price?: number;
  description?: string | null;
  category?: string | null;
  updatedAt?: string;
  now?: string;
}

export const PRODUCT_LIMITS = {
  name: 120,
  sku: 64,
  description: 1000,
  category: 80,
} as const;

export function normalizeRequiredText(value: unknown, field: string, maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo "${field}" debe ser un texto.`, { field });
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo "${field}" no puede estar vacío.`, { field });
  }
  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo "${field}" no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }
  return normalized;
}

export function normalizeOptionalText(
  value: unknown,
  field: string,
  maxLength: number,
): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo "${field}" debe ser un texto.`, { field });
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    return undefined;
  }
  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo "${field}" no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }
  return normalized;
}

export function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new InvalidProductError('El campo "price" debe ser un número finito.', {
      field: 'price',
    });
  }
  if (value <= 0) {
    throw new InvalidProductError('El campo "price" debe ser mayor que cero.', {
      field: 'price',
    });
  }
  return value;
}

function normalizeTimestamp(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductError(`El campo "${field}" debe ser una fecha ISO 8601.`, { field });
  }
  const normalized = value.trim();
  if (Number.isNaN(Date.parse(normalized))) {
    throw new InvalidProductError(`El campo "${field}" debe ser una fecha ISO 8601 válida.`, {
      field,
    });
  }
  return normalized;
}

function buildProduct(props: Product): Product {
  return {
    id: normalizeRequiredText(props.id, 'id', 128),
    name: normalizeRequiredText(props.name, 'name', PRODUCT_LIMITS.name),
    sku: normalizeRequiredText(props.sku, 'sku', PRODUCT_LIMITS.sku),
    price: normalizePrice(props.price),
    description: normalizeOptionalText(
      props.description,
      'description',
      PRODUCT_LIMITS.description,
    ),
    category: normalizeOptionalText(props.category, 'category', PRODUCT_LIMITS.category),
    createdAt: normalizeTimestamp(props.createdAt, 'createdAt'),
    updatedAt: normalizeTimestamp(props.updatedAt, 'updatedAt'),
  };
}

/**
 * Fábrica acompañante de la entidad. Valida invariantes y rehidrata snapshots.
 * El identificador y el instante de creación llegan ya resueltos desde los
 * casos de uso; esta fábrica no genera valores no deterministas.
 */
export const Product = {
  create(data: CreateProductData): Product {
    throw new Error('TODO(reto): create');
  },

  rehydrate(snapshot: Product): Product {
    return buildProduct(snapshot);
  },

  applyChanges(product: Product, changes: UpdateProductData): Product {
    const updatedAt = normalizeTimestamp(
      changes.updatedAt ?? changes.now ?? new Date().toISOString(),
      'updatedAt',
    );
    return buildProduct({
      id: product.id,
      name: changes.name === undefined ? product.name : changes.name,
      sku: changes.sku === undefined ? product.sku : changes.sku,
      price: changes.price === undefined ? product.price : changes.price,
      description:
        changes.description === undefined
          ? product.description
          : changes.description ?? undefined,
      category:
        changes.category === undefined ? product.category : changes.category ?? undefined,
      createdAt: product.createdAt,
      updatedAt,
    });
  },
};