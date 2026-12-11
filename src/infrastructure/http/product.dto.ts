import { Product } from '../../domain/product';
import { CreateProductInput, UpdateProductInput } from '../../domain/product-inputs';

/**
 * Contratos HTTP del recurso de productos. Los DTO aíslan el formato de la API
 * del modelo de dominio: el controlador traduce peticiones a inputs del core y
 * entidades Product a respuestas, sin exponer detalles de persistencia.
 */
export interface CreateProductRequestDto {
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
}

export interface UpdateProductRequestDto {
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  category?: string;
}

export interface ProductResponseDto {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export const PRODUCT_REQUEST_FIELDS = [
  'name',
  'sku',
  'price',
  'description',
  'category',
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === 'string';
}

function hasOnlyAllowedFields(payload: Record<string, unknown>): boolean {
  return Object.keys(payload).every((key) =>
    (PRODUCT_REQUEST_FIELDS as readonly string[]).includes(key),
  );
}

/** Valida la forma del cuerpo antes de entregarlo al caso de uso; las reglas
 * de negocio (precio > 0, longitudes, claves desconocidas en update) las
 * resuelve el core para responder siempre con el mismo código de error. */
export function isCreateProductRequestDto(payload: unknown): payload is CreateProductRequestDto {
  if (!isRecord(payload)) {
    return false;
  }
  return (
    typeof payload.name === 'string' &&
    typeof payload.sku === 'string' &&
    typeof payload.price === 'number' &&
    Number.isFinite(payload.price) &&
    isOptionalString(payload.description) &&
    isOptionalString(payload.category)
  );
}

export function isUpdateProductRequestDto(payload: unknown): payload is UpdateProductRequestDto {
  if (!isRecord(payload) || !hasOnlyAllowedFields(payload)) {
    return false;
  }
  const hasName = payload.name === undefined || typeof payload.name === 'string';
  const hasSku = payload.sku === undefined || typeof payload.sku === 'string';
  const hasPrice =
    payload.price === undefined ||
    (typeof payload.price === 'number' && Number.isFinite(payload.price));
  return (
    hasName &&
    hasSku &&
    hasPrice &&
    isOptionalString(payload.description) &&
    isOptionalString(payload.category)
  );
}

export function toCreateProductInput(dto: CreateProductRequestDto): CreateProductInput {
  const input: CreateProductInput = {
    name: dto.name,
    sku: dto.sku,
    price: dto.price,
  };
  if (dto.description !== undefined) {
    input.description = dto.description;
  }
  if (dto.category !== undefined) {
    input.category = dto.category;
  }
  return input;
}

export function toUpdateProductInput(dto: UpdateProductRequestDto): UpdateProductInput {
  const input: UpdateProductInput = {};
  if (dto.name !== undefined) {
    input.name = dto.name;
  }
  if (dto.sku !== undefined) {
    input.sku = dto.sku;
  }
  if (dto.price !== undefined) {
    input.price = dto.price;
  }
  if (dto.description !== undefined) {
    input.description = dto.description;
  }
  if (dto.category !== undefined) {
    input.category = dto.category;
  }
  return input;
}

export function toProductResponseDto(product: Product): ProductResponseDto {
  const dto: ProductResponseDto = {
    id: product.id,
    name: product.name,
    sku: product.sku,
    price: product.price,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
  if (product.description !== undefined) {
    dto.description = product.description;
  }
  if (product.category !== undefined) {
    dto.category = product.category;
  }
  return dto;
}

export function toProductResponseDtoList(products: Product[]): ProductResponseDto[] {
  return products.map((product) => toProductResponseDto(product));
}