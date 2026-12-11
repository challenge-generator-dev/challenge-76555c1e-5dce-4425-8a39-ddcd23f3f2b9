// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Product } from '../../domain/product';
import type { ProductRepository } from '../../domain/product-repository.port';
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';

/**
 * Consulta un producto por su identificador.
 *
 * El identificador se normaliza antes de llegar al puerto para que la búsqueda
 * no dependa de espacios accidentales. Un resultado nulo representa ausencia
 * del producto; cualquier fallo del repositorio se conserva como error de
 * persistencia para no confundirlo con un 404.
 */
export async function getProductById(
  id: string,
  repository: ProductRepository,
): Promise<Product> {
  throw new Error('TODO(reto): getProductById');
}