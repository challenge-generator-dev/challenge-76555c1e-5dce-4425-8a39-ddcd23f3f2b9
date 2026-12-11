import { Product } from './product';

/**
 * Puerto de salida para la persistencia de productos.
 *
 * El dominio define el contrato y la infraestructura lo implementa. Los casos
 * de uso reciben esta abstracción por parámetro, de modo que las pruebas pueden
 * sustituirla por un doble en memoria sin cargar Express ni el SDK de AWS.
 *
 * Convenciones del contrato:
 * - create persiste un producto nuevo y debe lanzar ProductAlreadyExistsError
 *   si el identificador ya existe.
 * - findById devuelve null cuando no hay coincidencia.
 * - update y delete deben lanzar ProductNotFoundError cuando el identificador
 *   no existe, en lugar de fallar silenciosamente.
 */
export interface ProductRepository {
  create(product: Product): Promise<void>;
  findById(id: string): Promise<Product | null>;
  update(product: Product): Promise<void>;
  delete(id: string): Promise<void>;
}

export type ProductRepositoryPort = ProductRepository;