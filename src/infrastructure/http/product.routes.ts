import { Router } from 'express';

import { ProductRepository } from '../../domain/product-repository.port';
import { DynamoProductRepository } from '../persistence/DynamoProductRepository';
import { dynamoDbDocumentClient, productsTableName } from '../persistence/dynamo-client';
import { ProductController } from './product.controller';

export const PRODUCT_ROUTE_PATHS = {
  collection: '/',
  item: '/:id',
} as const;

/** Monta las rutas REST de productos sobre un controlador ya construido. */
export function buildProductRouter(controller: ProductController): Router {
  const router = Router();

  router.post(PRODUCT_ROUTE_PATHS.collection, controller.createProduct);
  router.get(PRODUCT_ROUTE_PATHS.item, controller.getProductById);
  router.put(PRODUCT_ROUTE_PATHS.item, controller.updateProduct);
  router.delete(PRODUCT_ROUTE_PATHS.item, controller.deleteProduct);

  return router;
}

/** Acepta un repositorio (lo envuelve en un controlador) o un controlador ya creado. */
export function createProductRouter(
  repositoryOrController: ProductRepository | ProductController,
): Router {
  if (repositoryOrController instanceof ProductController) {
    return buildProductRouter(repositoryOrController);
  }

  if (
    !repositoryOrController ||
    typeof repositoryOrController.create !== 'function'
  ) {
    throw new Error(
      'createProductRouter requiere un ProductRepository o un ProductController.',
    );
  }

  return buildProductRouter(new ProductController(repositoryOrController));
}

/**
 * Router de productos listo para montar en app.ts: usa el adaptador DynamoDB
 * con la tabla y el cliente configurados por el entorno.
 */
export const productRouter: Router = buildProductRouter(
  new ProductController(
    new DynamoProductRepository({
      client: dynamoDbDocumentClient,
      tableName: productsTableName,
    }),
  ),
);

export const createProductsRouter = createProductRouter;

export default createProductRouter;