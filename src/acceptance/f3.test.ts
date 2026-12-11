import {
  InvalidProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../domain/product-errors';
import type { ProductRepository } from '../domain/product-repository.port';
import { deleteProduct } from '../core/products/deleteProduct';

const PRODUCT_ID = '3fa85f64-5717-4562-b3fc-2c963f66afa6';

function buildRepository(overrides: Partial<ProductRepository> = {}): ProductRepository {
  return {
    create: jest.fn().mockResolvedValue(undefined),
    findById: jest.fn().mockResolvedValue(null),
    update: jest.fn().mockResolvedValue(undefined),
    delete: jest.fn().mockResolvedValue(undefined),
    ...overrides,
  };
}

it('deleteProductEliminaUnProductoExistente', async () => {
  const deleteOperation = jest.fn().mockResolvedValue(undefined);
  const repository = buildRepository({ delete: deleteOperation });

  await expect(deleteProduct(PRODUCT_ID, repository)).resolves.toBeUndefined();
  expect(deleteOperation).toHaveBeenCalledTimes(1);
  expect(deleteOperation).toHaveBeenCalledWith(PRODUCT_ID);
});

it('deleteProductRechazaUnIdInvalido', async () => {
  const deleteOperation = jest.fn().mockResolvedValue(undefined);
  const repository = buildRepository({ delete: deleteOperation });

  await expect(deleteProduct('   ', repository)).rejects.toBeInstanceOf(InvalidProductError);
  await expect(deleteProduct('', repository)).rejects.toBeInstanceOf(InvalidProductError);
  expect(deleteOperation).not.toHaveBeenCalled();
});

it('deleteProductInformaCuandoNoExiste', async () => {
  const deleteOperation = jest
    .fn()
    .mockRejectedValue(new ProductNotFoundError(PRODUCT_ID));
  const repository = buildRepository({ delete: deleteOperation });

  await expect(deleteProduct(PRODUCT_ID, repository)).rejects.toBeInstanceOf(
    ProductNotFoundError,
  );

  const conditionalFailure = Object.assign(new Error('Conditional check failed'), {
    name: 'ConditionalCheckFailedException',
  });
  const conditionalRepository = buildRepository({
    delete: jest.fn().mockRejectedValue(conditionalFailure),
  });

  await expect(deleteProduct(PRODUCT_ID, conditionalRepository)).rejects.toBeInstanceOf(
    ProductNotFoundError,
  );
});

it('deleteProductPropagaUnFalloDelRepositorio', async () => {
  const failure = new Error('fallo de red');
  const deleteOperation = jest.fn().mockRejectedValue(failure);
  const repository = buildRepository({ delete: deleteOperation });

  let captured: unknown;

  try {
    await deleteProduct(PRODUCT_ID, repository);
  } catch (error) {
    captured = error;
  }

  expect(captured).toBeInstanceOf(ProductPersistenceError);
  expect(captured).not.toBeInstanceOf(ProductNotFoundError);
  expect((captured as ProductPersistenceError).originalError).toBe(failure);
  expect(deleteOperation).toHaveBeenCalledTimes(1);
});