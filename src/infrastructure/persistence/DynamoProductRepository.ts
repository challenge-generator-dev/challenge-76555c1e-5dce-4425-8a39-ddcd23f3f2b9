// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Product } from '../../domain/product';
import { UpdateProductData } from '../../domain/product';
import { UpdateProductInput } from '../../domain/product-inputs';
import { ProductRepository } from '../../domain/product-repository.port';
import { dynamoDbDocumentClient } from './dynamo-client';

const DEFAULT_TABLE_NAME = 'Products';

// TODO(reto): archivo stubbeado; implementa los cuerpos.

export interface DynamoDocumentSender {
  send(command: any): Promise<any>;
}

export interface DynamoProductRepositoryOptions {
  client?: DynamoDocumentSender;
  tableName?: string;
}

const DEFAULT_CLIENT = dynamoDbDocumentClient as unknown as DynamoDocumentSender;

function isSender(value: unknown): value is DynamoDocumentSender {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as { send?: unknown }).send === 'function'
  );
}

function resolveTableName(value: unknown): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value.trim();
  }

  return DEFAULT_TABLE_NAME;
}

export class DynamoProductRepository implements ProductRepository {
  public readonly tableName: string;

  private readonly client: DynamoDocumentSender;

  constructor(options?: DynamoProductRepositoryOptions);
  constructor(client?: DynamoDocumentSender, tableName?: string);
  constructor(tableName?: string, client?: DynamoDocumentSender);
  constructor(client?: DynamoDocumentSender, options?: { tableName?: string });
  constructor(
    first?: DynamoDocumentSender | string | DynamoProductRepositoryOptions,
    second?: string | DynamoDocumentSender | { tableName?: string },
  ) {
    let client: DynamoDocumentSender = DEFAULT_CLIENT;
    let tableName: string | undefined;

    if (typeof first === 'string') {
      tableName = first;

      if (isSender(second)) {
        client = second;
      }
    } else if (isSender(first)) {
      client = first;

      if (typeof second === 'string') {
        tableName = second;
      } else if (second && typeof second === 'object') {
        tableName = (second as { tableName?: string }).tableName;
      }
    } else if (first && typeof first === 'object') {
      const options = first as DynamoProductRepositoryOptions;
      client = options.client ?? client;
      tableName = options.tableName;
    }

    this.client = client;
    this.tableName = resolveTableName(tableName ?? process.env.DYNAMODB_TABLE);
  }

  async create(product: Product): Promise<void> {
    throw new Error('TODO(reto): create');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async update(product: Product): Promise<void>;
  async update(id: string, changes: UpdateProductData | UpdateProductInput): Promise<void>;
  async update(
    productOrId: Product | string,
    changes?: UpdateProductData | UpdateProductInput,
  ): Promise<void> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

export default DynamoProductRepository;