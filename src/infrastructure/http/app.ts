import express, { type Express, type Request, type Response } from 'express';

import { ProductRepository } from '../../domain/product-repository.port';
import { DynamoProductRepository } from '../persistence/DynamoProductRepository';
import { errorHandler } from './error-handler';
import { createProductRouter } from './product.routes';

const JSON_BODY_LIMIT = '1mb';

/**
 * Construye la aplicación HTTP sin abrir un puerto. El repositorio entra como
 * dependencia explícita: el composition root decide la implementación concreta.
 */
export function createApp(
  repository: ProductRepository = new DynamoProductRepository(),
): Express {
  const app = express();

  // No se expone información innecesaria sobre la tecnología del servidor.
  app.disable('x-powered-by');

  // Los controladores reciben cuerpos JSON ya interpretados por Express.
  app.use(express.json({ limit: JSON_BODY_LIMIT }));
  app.use(express.urlencoded({ extended: false, limit: JSON_BODY_LIMIT }));

  app.use((_request, response, next) => {
    response.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  // El health check no consulta DynamoDB: verifica el proceso HTTP solamente.
  app.get('/health', (_request: Request, response: Response) => {
    response.status(200).json({ status: 'ok' });
  });

  // El router concentra las operaciones CRUD bajo el prefijo del contrato.
  app.use('/products', createProductRouter(repository));

  // Las rutas desconocidas conservan el mismo formato de error de la API.
  app.use((_request: Request, response: Response) => {
    response.status(404).json({
      error: {
        code: 'ROUTE_NOT_FOUND',
        message: 'La ruta solicitada no existe.',
      },
    });
  });

  // Debe permanecer al final: Express solo deriva aquí los errores propagados.
  app.use(errorHandler);

  return app;
}

export const app = createApp();

export default app;