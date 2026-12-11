import { config as loadDotenv } from 'dotenv';

export const DEFAULT_PORT = 3000;
export const DEFAULT_NODE_ENV = 'development';
export const DEFAULT_AWS_REGION = 'us-east-1';
export const DEFAULT_DYNAMODB_TABLE = 'Products';
export const DEFAULT_DYNAMODB_ENDPOINT = 'http://localhost:8000';

const MIN_PORT = 1;
const MAX_PORT = 65535;
const TABLE_NAME_PATTERN = /^[a-zA-Z0-9_.-]{3,255}$/;
const DISABLED_ENDPOINT_VALUES = ['none', 'aws', 'default'];

/**
 * Configuración efectiva del proceso. Solo la capa de infraestructura la consume;
 * el dominio y los casos de uso reciben los valores ya resueltos por parámetro.
 */
export interface AppEnvironment {
  readonly nodeEnv: string;
  readonly port: number;
  readonly awsRegion: string;
  readonly dynamoDbTableName: string;
  readonly dynamoDbEndpoint: string | undefined;
}

export class EnvironmentValidationError extends Error {
  constructor(variable: string, value: string, expectation: string) {
    super(`La variable de entorno ${variable}="${value}" es inválida: ${expectation}.`);
    this.name = 'EnvironmentValidationError';
  }
}

function readText(source: NodeJS.ProcessEnv, name: string, fallback: string): string {
  const raw = source[name];
  if (raw === undefined) {
    return fallback;
  }
  const value = raw.trim();
  return value.length === 0 ? fallback : value;
}

function readPort(source: NodeJS.ProcessEnv): number {
  const raw = source.PORT;
  if (raw === undefined || raw.trim().length === 0) {
    return DEFAULT_PORT;
  }
  const value = Number(raw);
  if (!Number.isInteger(value) || value < MIN_PORT || value > MAX_PORT) {
    throw new EnvironmentValidationError('PORT', raw, `debe ser un entero entre ${MIN_PORT} y ${MAX_PORT}`);
  }
  return value;
}

function readRegion(source: NodeJS.ProcessEnv): string {
  const region = readText(source, 'AWS_REGION', DEFAULT_AWS_REGION);
  if (region.length > 64 || /\s/.test(region)) {
    throw new EnvironmentValidationError('AWS_REGION', region, 'debe ser un identificador de región sin espacios');
  }
  return region;
}

function readTableName(source: NodeJS.ProcessEnv): string {
  const tableName = readText(source, 'DYNAMODB_TABLE', DEFAULT_DYNAMODB_TABLE);
  if (!TABLE_NAME_PATTERN.test(tableName)) {
    throw new EnvironmentValidationError(
      'DYNAMODB_TABLE',
      tableName,
      'debe tener entre 3 y 255 caracteres y solo letras, números, guiones, guiones bajos o puntos',
    );
  }
  return tableName;
}

function readEndpoint(source: NodeJS.ProcessEnv): string | undefined {
  const raw = source.DYNAMODB_ENDPOINT;
  if (raw === undefined || raw.trim().length === 0) {
    return DEFAULT_DYNAMODB_ENDPOINT;
  }
  const value = raw.trim();
  if (DISABLED_ENDPOINT_VALUES.includes(value.toLowerCase())) {
    return undefined;
  }
  let parsed: URL;
  try {
    parsed = new URL(value);
  } catch {
    throw new EnvironmentValidationError('DYNAMODB_ENDPOINT', value, 'debe ser una URL absoluta válida');
  }
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new EnvironmentValidationError('DYNAMODB_ENDPOINT', value, 'solo admite los protocolos http y https');
  }
  return value;
}

/**
 * Construye la configuración a partir de una fuente arbitraria de variables.
 * Se expone por separado para que las pruebas verifiquen la validación sin tocar process.env.
 */
export function buildEnvironment(source: NodeJS.ProcessEnv): AppEnvironment {
  return Object.freeze({
    nodeEnv: readText(source, 'NODE_ENV', DEFAULT_NODE_ENV),
    port: readPort(source),
    awsRegion: readRegion(source),
    dynamoDbTableName: readTableName(source),
    dynamoDbEndpoint: readEndpoint(source),
  });
}

let cachedEnvironment: AppEnvironment | undefined;

/** Carga .env una sola vez y memoriza el resultado para todo el proceso. */
export function loadEnvironment(): AppEnvironment {
  if (cachedEnvironment !== undefined) {
    return cachedEnvironment;
  }
  loadDotenv();
  cachedEnvironment = buildEnvironment(process.env);
  return cachedEnvironment;
}

export function resetEnvironmentCache(): void {
  cachedEnvironment = undefined;
}

export const env: AppEnvironment = loadEnvironment();