// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';

import { ProductError } from '../../domain/product-errors';
import { ProductRepository } from '../../domain/product-repository.port';
import { getProductById } from '../../core/products/getProductById';
import { CreateProductRequestDto as CreateProductRequest, toProductResponseDto as toProductResponse, UpdateProductRequestDto as UpdateProductRequest } from './product.dto';
import { createProduct } from '../../core/products/createProduct';
import { updateProduct } from '../../core/products/updateProduct';
import { deleteProduct } from '../../core/products/deleteProduct';

function notFoundError(productId: string): ProductError {
  return new ProductError(
    'PRODUCT_NOT_FOUND',
    `No existe un producto con el identificador "${productId}".`,
  );
}

function invalidBodyError(message: string): ProductError {
  return new ProductError('INVALID_PRODUCT', message);
}

/**
 * Adaptador HTTP de productos. Traduce la petición a los casos de uso y
 * delega toda la lógica de negocio en las piezas de core.
 */
export class ProductController {
  constructor(private readonly repository: ProductRepository) {}

  createProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): createProduct');
  };

  getProductById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): getProductById');
  };

  updateProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): updateProduct');
  };

  deleteProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): deleteProduct');
  };
}

export function createProductController(
  repository: ProductRepository,
): ProductController {
  return new ProductController(repository);
}

export default ProductController;