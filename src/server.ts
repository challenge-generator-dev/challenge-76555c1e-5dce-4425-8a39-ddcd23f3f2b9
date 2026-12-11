import { createServer } from 'node:http';
import type { Server } from 'node:http';
import type { Express } from 'express';

import { createApp } from './infrastructure/http/app';
import { env } from './infrastructure/config/env';

function describeServerError(error: NodeJS.ErrnoException): string {
  if (error.code === 'EADDRINUSE') {
    return `Port ${env.port} is already in use.`;
  }

  if (error.code === 'EACCES') {
    return `The process does not have permission to listen on port ${env.port}.`;
  }

  return error.message;
}

export function startServer(): Server {
  const application: Express = createApp();
  const server = createServer(application);

  server.on('error', (error: NodeJS.ErrnoException) => {
    console.error(`[server] HTTP server error: ${describeServerError(error)}`);
    process.exitCode = 1;
  });

  // La configuración ya fue validada por el módulo de entorno; el servidor
  // solo consume el puerto y el perfil de ejecución resultantes.
  server.listen(env.port, () => {
    const address = server.address();
    const listeningPort =
      typeof address === 'object' && address !== null ? address.port : env.port;

    console.log(
      `[server] Product API listening on http://localhost:${listeningPort} ` +
        `(${env.nodeEnv} environment).`,
    );
  });

  return server;
}