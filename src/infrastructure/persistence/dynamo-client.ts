import { DynamoDBClient, type DynamoDBClientConfig } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { type AppEnvironment, env } from '../config/env';

const LOCAL_ACCESS_KEY_ID = 'local';
const LOCAL_SECRET_ACCESS_KEY = 'local';
const LOCAL_HOSTNAMES = ['localhost', '127.0.0.1', '0.0.0.0', '::1'];

const documentClientOptions = {
  marshallOptions: { removeUndefinedValues: true, convertEmptyValues: false },
  unmarshallOptions: { wrapNumbers: false },
} as const;

/** Lee una credencial del entorno; si no existe o está vacía, usa el valor local por defecto. */
function readCredential(name: string, fallback: string): string {
  const raw = process.env[name];
  if (raw === undefined) {
    return fallback;
  }
  const value = raw.trim();
  return value.length === 0 ? fallback : value;
}

/** Un endpoint local no debe depender de la cadena de credenciales de AWS. */
export function isLocalEndpoint(endpoint: string): boolean {
  try {
    const hostname = new URL(endpoint).hostname.toLowerCase();
    return LOCAL_HOSTNAMES.includes(hostname) || hostname.endsWith('.local');
  } catch {
    return false;
  }
}

/** Crea el cliente de bajo nivel de DynamoDB según la configuración del entorno. */
export function createDynamoDbClient(environment: AppEnvironment = env): DynamoDBClient {
  const config: DynamoDBClientConfig = { region: environment.awsRegion };
  const endpoint = environment.dynamoDbEndpoint;
  if (endpoint !== undefined) {
    config.endpoint = endpoint;
    if (isLocalEndpoint(endpoint)) {
      config.credentials = {
        accessKeyId: readCredential('AWS_ACCESS_KEY_ID', LOCAL_ACCESS_KEY_ID),
        secretAccessKey: readCredential('AWS_SECRET_ACCESS_KEY', LOCAL_SECRET_ACCESS_KEY),
      };
    }
  }
  return new DynamoDBClient(config);
}

/**
 * Cliente de documento compartido: convierte automáticamente los ítems a objetos
 * de JavaScript y omite atributos indefinidos al serializar hacia DynamoDB.
 */
export function createDynamoDocumentClient(environment: AppEnvironment = env): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(createDynamoDbClient(environment), documentClientOptions);
}

/** Cliente de bajo nivel compartido, construido una sola vez con la configuración vigente. */
export const dynamoDbClient: DynamoDBClient = createDynamoDbClient();

/** Alias del cliente de bajo nivel con el nombre que consumen los adaptadores. */
export const dynamoClient: DynamoDBClient = dynamoDbClient;

export const dynamoDbDocumentClient: DynamoDBDocumentClient = DynamoDBDocumentClient.from(
  dynamoDbClient,
  documentClientOptions,
);

export const documentClient: DynamoDBDocumentClient = dynamoDbDocumentClient;

export const productsTableName: string = env.dynamoDbTableName;

export function getProductsTableName(): string {
  return env.dynamoDbTableName;
}