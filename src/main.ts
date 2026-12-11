import type { Server } from 'node:http';

import { startServer } from './server';

const SHUTDOWN_TIMEOUT_MS = 10_000;

function closeHttpServer(server: Server, signal: NodeJS.Signals): void {
  console.log(`[server] ${signal} received; closing the HTTP server.`);

  const forcedShutdown = setTimeout(() => {
    console.error('[server] Graceful shutdown timed out; forcing process exit.');
    process.exit(1);
  }, SHUTDOWN_TIMEOUT_MS);

  forcedShutdown.unref();

  server.close((error) => {
    clearTimeout(forcedShutdown);

    if (error) {
      console.error(`[server] Failed to close the HTTP server: ${error.message}`);
      process.exitCode = 1;
      return;
    }

    console.log('[server] HTTP server closed successfully.');
    process.exitCode = 0;
  });
}

function registerGracefulShutdown(server: Server): void {
  let shutdownStarted = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shutdownStarted) {
      return;
    }

    shutdownStarted = true;
    closeHttpServer(server, signal);
  };

  process.once('SIGINT', () => shutdown('SIGINT'));
  process.once('SIGTERM', () => shutdown('SIGTERM'));
}

try {
  // El composition root construye el adaptador HTTP antes de abrir el puerto.
  const server = startServer();
  registerGracefulShutdown(server);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[server] Unable to start the application: ${message}`);
  process.exit(1);
}