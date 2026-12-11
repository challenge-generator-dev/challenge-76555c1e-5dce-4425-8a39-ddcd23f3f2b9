import type { Product } from '../domain/product';
import type { UpdateProductInput } from '../domain/product-inputs';
import {
  InvalidProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../domain/product-errors';
import type { ProductRepository } from '../domain/product-repository.port';
import { getProductById } from '../core/products/getProductById';
import { updateProduct } from '../core/products/updateProduct';

const PRODUCT_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

function buildProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: PRODUCT_ID,
    name: 'Teclado mecánico',
    sku: 'TEC-001',
    price: 100,
    description: 'Teclado mecánico retroiluminado',
    category: 'perifericos',
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-01T00:00:00.000Z',
    ...overrides,
  };
}

function buildRepository(overrides: Partial<ProductRepository> = {}): ProductRepository {
  return {
    create: jest.fn().mockResolvedValue(undefined),
    findById: jest.fn().mockResolvedValue(null),
    update: jest.fn().mockResolvedValue(undefined),
    delete: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

it('getProductByIdDevuelveUnProductoExistente', async () => {
  const product = buildProduct();
  const findById = jest.fn().mockResolvedValue(product);
  const repository = buildRepository({ findById });

  await expect(getProductById(PRODUCT_ID, repository)).resolves.toEqual(product);
  expect(findById).toHaveBeenCalledTimes(1);
  expect(findById).toHaveBeenCalledWith(PRODUCT_ID);
});

it('getProductByIdInformaCuandoNoExiste', async () => {
  const findById = jest.fn().mockResolvedValue(null);
  const repository = buildRepository({ findById });

  await expect(getProductById(PRODUCT_ID, repository)).rejects.toBeInstanceOf(
    ProductNotFoundError,
  );
});

it('updateProductAplicaCambiosValidos', async () => {
  const existing = buildProduct();
  const update = jest.fn().mockResolvedValue(undefined);
  const findById = jest.fn().mockResolvedValue(existing);
  const repository = buildRepository({ findById, update });

  const result = await updateProduct(
    PRODUCT_ID,
    { name: '  Teclado inalámbrico  ', price: 149.9 },
    repository,
  );

  expect(findById).toHaveBeenCalledWith(PRODUCT_ID);
  expect(update).toHaveBeenCalledTimes(1);

  const persisted = update.mock.calls[0][0] as Product;
  expect(persisted).toMatchObject({
    id: PRODUCT_ID,
    name: 'Teclado inalámbrico',
    sku: existing.sku,
    price: 149.9,
  });
  expect(result).toEqual(persisted);
  expect(result.updatedAt).not.toBe(existing.updatedAt);
});

it('updateProductRechazaUnCambioInvalido', async () => {
  const update = jest.fn().mockResolvedValue(undefined);
  const findById = jest.fn().mockResolvedValue(buildProduct());
  const repository = buildRepository({ findById, update });

  await expect(updateProduct(PRODUCT_ID, {}, repository)).rejects.toBeInstanceOf(
    InvalidProductError,
  );
  await expect(
    updateProduct(
      PRODUCT_ID,
      { color: 'rojo' } as unknown as UpdateProductInput,
      repository,
    ),
  ).rejects.toBeInstanceOf(InvalidProductError);
  await expect(
    updateProduct(PRODUCT_ID, { price: -10 }, repository),
  ).rejects.toBeInstanceOf(InvalidProductError);

  expect(update).not.toHaveBeenCalled();
});

it('updateProductInformaCuandoNoExiste', async () => {
  const update = jest.fn().mockRejectedValue(new ProductNotFoundError(PRODUCT_ID));
  const repository = buildRepository({
    findById: jest.fn().mockResolvedValue(buildProduct()),
    update,
  });

  await expect(
    updateProduct(PRODUCT_ID, { price: 120 }, repository),
  ).rejects.toBeInstanceOf(ProductNotFoundError);

  const missingRepository = buildRepository({
    findById: jest.fn().mockResolvedValue(null),
  });

  await expect(
    updateProduct(PRODUCT_ID, { price: 120 }, missingRepository),
  ).rejects.toBeInstanceOf(ProductNotFoundError);
});

it('updateProductPropagaUnFalloDelRepositorio', async () => {
  const failure = new Error('timeout de persistencia');
  const update = jest.fn().mockRejectedValue(failure);
  const repository = buildRepository({
    findById: jest.fn().mockResolvedValue(buildProduct()),
    update,
  });

  let captured: unknown;

  try {
    await updateProduct(PRODUCT_ID, { price: 120 }, repository);
  } catch (error) {
    captured = error;
  }

  expect(captured).toBeInstanceOf(ProductPersistenceError);
  expect(captured).not.toBeInstanceOf(ProductNotFoundError);
  expect((captured as ProductPersistenceError).originalError).toBe(failure);
});