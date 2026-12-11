# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/core/products/createProduct.ts` — La pieza p1 (Validación y orquestación de la creación de productos, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/DynamoProductRepository.ts` — La pieza p2 (Persistencia CRUD en DynamoDB, construcción de comandos y traducción de errores del SDK, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/products/getProductById.ts` — La pieza p3 (Consulta de productos y tratamiento explícito de la ausencia, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/products/updateProduct.ts` — La pieza p4 (Validación de cambios parciales y actualización condicionada, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/core/products/deleteProduct.ts` — La pieza p5 (Eliminación condicionada y cierre de la cobertura unitaria del CRUD, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/product.controller.ts` — absorbida: fuga de la pieza p1
- `src/domain/product.ts` — absorbida: fuga de la pieza p2

## Mapa de componentes

El repo tiene una carpeta por componente. Cada uno se instala y verifica dentro de la suya.

| Componente | Carpeta | Rol | Capa | Track | Tecnologias |
|---|---|---|---|---|---|
| `app` | (raiz) | practice, chapter | server | Node | Express, DynamoDB, Jest |
| `infra-local` | (raiz) | support | infra | Compose local | DynamoDB |

## Orden de arranque

1. `docker compose up -d` (en la raiz) — levanta la infraestructura local.
2. `npm install --no-audit --no-fund && npm run build` — componente `app` (practice, chapter).

### Contratos entre componentes

- `app` expone http (api: http://localhost:3000):
  - `POST /products`
  - `GET /products/:id`
  - `PUT /products/:id`
  - `DELETE /products/:id`
  - `GET /health`

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Archivos que la arquitectura del reto declara y no estan

Creálos con implementacion real, en la capa que les corresponde:

- `src/acceptance/f1.test.ts`

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
CRUD de productos en DynamoDB expuesto por una API REST con Express y pruebas con Jest

### Misión / candidato
Persistir y consultar productos

### Reto
- Tema: CRUD de productos con Express y DynamoDB
- Seniority: advanced-l2
- Tipo: practical
- Título: Implementación de CRUD de productos en DynamoDB con Express
- Tiempo estimado: 10 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Configuración inicial y creación de productos — objetivo: Configurar el entorno de desarrollo y permitir la creación de productos en DynamoDB a través de la API REST. — entregable (NO resolver): API REST con ruta POST para crear productos, validaciones básicas y manejo de errores.
- Fase 2: Lectura y actualización de productos — objetivo: Implementar las rutas para leer y actualizar productos en DynamoDB a través de la API REST. — entregable (NO resolver): API REST con rutas GET y PUT para leer y actualizar productos, validaciones y manejo de errores.
- Fase 3: Eliminación de productos y pruebas unitarias — objetivo: Implementar la ruta para eliminar productos y escribir pruebas unitarias para validar las operaciones CRUD. — entregable (NO resolver): API REST con ruta DELETE para eliminar productos y suite de pruebas unitarias con Jest.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "@aws-sdk/client-dynamodb": "3.1189.0",
    "@aws-sdk/lib-dynamodb": "3.1189.0",
    "dotenv": "18.0.10",
    "express": "4.22.3",
    "tsx": "4.23.15"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/product.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { InvalidProductError } from './product-errors';

/**
 * Entidad de dominio que representa un producto del catálogo.
 *
 * Las reglas de validación viven aquí. La generación de identificadores y la
 * obtención de fechas se resuelven en las piezas de casos de uso que consumen
 * esta entidad, de modo que el dominio no decide la identidad del producto.
 */
export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateProductData {
  id?: string;
  name: string;
  sku: string;
  price: number;
  description?: string | null;
  category?: string | null;
  createdAt?: string;
  updatedAt?: string;
  now?: string;
}

export interface UpdateProductData {
  name?: string;
  sku?: string;
  price?: number;
  description?: string | null;
  category?: string | null;
  updatedAt?: string;
  now?: string;
}

export const PRODUCT_LIMITS = {
  name: 120,
  sku: 64,
  description: 1000,
  category: 80,
} as const;

export function normalizeRequiredText(value: unknown, field: string, maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo "${field}" debe ser un texto.`, { field });
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo "${field}" no puede estar vacío.`, { field });
  }
  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo "${field}" no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }
  return normalized;
}

export function normalizeOptionalText(
  value: unknown,
  field: string,
  maxLength: number,
): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo "${field}" debe ser un texto.`, { field });
  }
  const normalized = value.trim();
  if (normalized.length === 0) {
    return undefined;
  }
  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo "${field}" no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }
  return normalized;
}

export function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new InvalidProductError('El campo "price" debe ser un número finito.', {
      field: 'price',
    });
  }
  if (value <= 0) {
    throw new InvalidProductError('El campo "price" debe ser mayor que cero.', {
      field: 'price',
    });
  }
  return value;
}

function normalizeTimestamp(value: unknown, field: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductError(`El campo "${field}" debe ser una fecha ISO 8601.`, { field });
  }
  const normalized = value.trim();
  if (Number.isNaN(Date.parse(normalized))) {
    throw new InvalidProductError(`El campo "${field}" debe ser una fecha ISO 8601 válida.`, {
      field,
    });
  }
  return normalized;
}

function buildProduct(props: Product): Product {
  return {
    id: normalizeRequiredText(props.id, 'id', 128),
    name: normalizeRequiredText(props.name, 'name', PRODUCT_LIMITS.name),
    sku: normalizeRequiredText(props.sku, 'sku', PRODUCT_LIMITS.sku),
    price: normalizePrice(props.price),
    description: normalizeOptionalText(
      props.description,
      'description',
      PRODUCT_LIMITS.description,
    ),
    category: normalizeOptionalText(props.category, 'category', PRODUCT_LIMITS.category),
    createdAt: normalizeTimestamp(props.createdAt, 'createdAt'),
    updatedAt: normalizeTimestamp(props.updatedAt, 'updatedAt'),
  };
}

/**
 * Fábrica acompañante de la entidad. Valida invariantes y rehidrata snapshots.
 * El identificador y el instante de creación llegan ya resueltos desde los
 * casos de uso; esta fábrica no genera valores no deterministas.
 */
export const Product = {
  create(data: CreateProductData): Product {
    throw new Error('TODO(reto): create');
  },

  rehydrate(snapshot: Product): Product {
    return buildProduct(snapshot);
  },

  applyChanges(product: Product, changes: UpdateProductData): Product {
    const updatedAt = normalizeTimestamp(
      changes.updatedAt ?? changes.now ?? new Date().toISOString(),
      'updatedAt',
    );
    return buildProduct({
      id: product.id,
      name: changes.name === undefined ? product.name : changes.name,
      sku: changes.sku === undefined ? product.sku : changes.sku,
      price: changes.price === undefined ? product.price : changes.price,
      description:
        changes.description === undefined
          ? product.description
          : changes.description ?? undefined,
      category:
        changes.category === undefined ? product.category : changes.category ?? undefined,
      createdAt: product.createdAt,
      updatedAt,
    });
  },
};

// === ARCHIVO: src/domain/product-inputs.ts ===
import {
  PRODUCT_LIMITS,
  normalizeOptionalText,
  normalizePrice,
  normalizeRequiredText,
} from './product';
import { InvalidProductError } from './product-errors';

/**
 * Datos de entrada ya normalizados para los casos de uso. La capa HTTP puede
 * entregar el cuerpo de la petición como unknown y delegar aquí la validación,
 * de modo que el core nunca dependa de Express ni de un validador externo.
 */
export interface CreateProductInput {
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
}

export interface UpdateProductInput {
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  category?: string;
}

export const PRODUCT_INPUT_FIELDS = [
  'name',
  'sku',
  'price',
  'description',
  'category',
] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

function isRecord(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}

function requireBody(payload: unknown): Record<string, unknown> {
  if (!isRecord(payload)) {
    throw new InvalidProductError('El cuerpo de la solicitud debe ser un objeto JSON.', {
      reason: 'INVALID_BODY',
    });
  }
  return payload;
}

export function parseCreateProductInput(payload: unknown): CreateProductInput {
  const body = requireBody(payload);
  const input: CreateProductInput = {
    name: normalizeRequiredText(body.name, 'name', PRODUCT_LIMITS.name),
    sku: normalizeRequiredText(body.sku, 'sku', PRODUCT_LIMITS.sku),
    price: normalizePrice(body.price),
  };
  const description = normalizeOptionalText(
    body.description,
    'description',
    PRODUCT_LIMITS.description,
  );
  if (description !== undefined) {
    input.description = description;
  }
  const category = normalizeOptionalText(body.category, 'category', PRODUCT_LIMITS.category);
  if (category !== undefined) {
    input.category = category;
  }
  return input;
}

export function parseUpdateProductInput(payload: unknown): UpdateProductInput {
  const body = requireBody(payload);
  const keys = Object.keys(body);
  if (keys.length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un campo.', {
      reason: 'EMPTY_UPDATE',
    });
  }

  const unknownFields = keys.filter(
    (key) => !(PRODUCT_INPUT_FIELDS as readonly string[]).includes(key),
  );
  if (unknownFields.length > 0) {
    throw new InvalidProductError('La actualización contiene campos no permitidos.', {
      reason: 'UNKNOWN_FIELDS',
      fields: unknownFields,
    });
  }

  const input: UpdateProductInput = {};
  if (body.name !== undefined) {
    input.name = normalizeRequiredText(body.name, 'name', PRODUCT_LIMITS.name);
  }
  if (body.sku !== undefined) {
    input.sku = normalizeRequiredText(body.sku, 'sku', PRODUCT_LIMITS.sku);
  }
  if (body.price !== undefined) {
    input.price = normalizePrice(body.price);
  }
  if (body.description !== undefined) {
    const description = normalizeOptionalText(
      body.description,
      'description',
      PRODUCT_LIMITS.description,
    );
    if (description !== undefined) {
      input.description = description;
    }
  }
  if (body.category !== undefined) {
    const category = normalizeOptionalText(body.category, 'category', PRODUCT_LIMITS.category);
    if (category !== undefined) {
      input.category = category;
    }
  }

  if (Object.keys(input).length === 0) {
    throw new InvalidProductError(
      'La actualización debe incluir al menos un campo con un valor válido.',
      { reason: 'EMPTY_UPDATE' },
    );
  }
  return input;
}

export function hasUpdatableFields(input: UpdateProductInput): boolean {
  return Object.keys(input).length > 0;
}

export const normalizeCreateProductInput = parseCreateProductInput;
export const normalizeUpdateProductInput = parseUpdateProductInput;
export const validateCreateProductInput = parseCreateProductInput;
export const validateUpdateProductInput = parseUpdateProductInput;

// === ARCHIVO: src/domain/product-repository.port.ts ===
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

// === ARCHIVO: src/domain/product-errors.ts ===
export const PRODUCT_ERROR_CODES = [
  'INVALID_PRODUCT',
  'PRODUCT_NOT_FOUND',
  'PRODUCT_ALREADY_EXISTS',
  'PERSISTENCE_ERROR',
] as const;

export type ProductErrorCode = (typeof PRODUCT_ERROR_CODES)[number];

const HTTP_STATUS_BY_CODE: Record<ProductErrorCode, number> = {
  INVALID_PRODUCT: 400,
  PRODUCT_NOT_FOUND: 404,
  PRODUCT_ALREADY_EXISTS: 409,
  PERSISTENCE_ERROR: 500,
};

export interface ProductErrorResponse {
  error: {
    code: ProductErrorCode;
    message: string;
  };
}

/**
 * Error base del dominio. Cada subclase fija el código de negocio y el estado
 * HTTP asociado, para que el adaptador HTTP solo tenga que traducir el error a
 * la forma { error: { code, message } } sin conocer detalles de DynamoDB.
 */
export class ProductError extends Error {
  readonly code: ProductErrorCode;
  readonly httpStatus: number;
  readonly statusCode: number;
  readonly details?: unknown;

  constructor(code: ProductErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
    this.code = code;
    this.httpStatus = HTTP_STATUS_BY_CODE[code];
    this.statusCode = this.httpStatus;
    if (details !== undefined) {
      this.details = details;
    }
  }

  toResponse(): ProductErrorResponse {
    return {
      error: {
        code: this.code,
        message: this.message,
      },
    };
  }
}

export class InvalidProductError extends ProductError {
  constructor(message = 'Los datos del producto no son válidos.', details?: unknown) {
    super('INVALID_PRODUCT', message, details);
  }
}

export class ProductNotFoundError extends ProductError {
  constructor(productId = 'desconocido', ...rest: unknown[]) {
    super('PRODUCT_NOT_FOUND', `No existe un producto con id "${productId}".`, {
      productId,
      extra: rest.length > 0 ? rest : undefined,
    });
  }
}

export class ProductAlreadyExistsError extends ProductError {
  constructor(identifier = 'desconocido', ...rest: unknown[]) {
    super('PRODUCT_ALREADY_EXISTS', `Ya existe un producto con identificador "${identifier}".`, {
      identifier,
      extra: rest.length > 0 ? rest : undefined,
    });
  }
}

export class ProductPersistenceError extends ProductError {
  readonly originalError?: unknown;

  constructor(
    message = 'No fue posible completar la operación de persistencia.',
    originalError?: unknown,
    details?: unknown,
  ) {
    super('PERSISTENCE_ERROR', message, details);
    if (originalError !== undefined) {
      this.originalError = originalError;
    }
  }
}

export function isProductError(error: unknown): error is ProductError {
  return error instanceof ProductError;
}

export function toProductError(error: unknown): ProductError {
  if (isProductError(error)) {
    return error;
  }
  if (error instanceof Error) {
    return new ProductPersistenceError(error.message, error);
  }
  return new ProductPersistenceError('Ocurrió un error desconocido de persistencia.', error);
}

// === ARCHIVO: src/core/products/createProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { randomUUID } from 'crypto';

import {
  InvalidProductError,
  ProductError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import { CreateProductInput } from '../../domain/product-inputs';
import { Product } from '../../domain/product';
import { ProductRepository } from '../../domain/product-repository.port';

const MAX_NAME_LENGTH = 120;
const MAX_SKU_LENGTH = 64;
const MAX_DESCRIPTION_LENGTH = 500;
const MAX_CATEGORY_LENGTH = 80;

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isProductRepository(value: unknown): value is ProductRepository {
  return isRecord(value) && typeof value.create === 'function';
}

function defineHiddenProperty(target: object, property: string, value: unknown): void {
  Object.defineProperty(target, property, {
    configurable: true,
    enumerable: false,
    value,
    writable: true,
  });
}

function withCause<T extends Error>(error: T, cause: unknown): T {
  defineHiddenProperty(error, 'cause', cause);
  return error;
}

function normalizeRequiredText(value: unknown, field: string, maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena de texto.`, { field });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} es obligatorio.`, { field });
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo ${field} no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }

  return normalized;
}

function normalizeOptionalText(
  value: unknown,
  field: string,
  maxLength: number,
): string | undefined {
  if (value === undefined || value === null) {
    return undefined;
  }

  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena de texto.`, { field });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    return undefined;
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(
      `El campo ${field} no puede superar ${maxLength} caracteres.`,
      { field, maxLength },
    );
  }

  return normalized;
}

function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    throw new InvalidProductError('El campo price debe ser un número finito.', {
      field: 'price',
    });
  }

  if (value <= 0) {
    throw new InvalidProductError('El campo price debe ser mayor que cero.', {
      field: 'price',
      value,
    });
  }

  return value;
}

function resolveArguments(
  first: CreateProductInput | ProductRepository,
  second: CreateProductInput | ProductRepository,
): { input: CreateProductInput; repository: ProductRepository } {
  if (isProductRepository(first)) {
    return { input: second as CreateProductInput, repository: first };
  }

  if (isProductRepository(second)) {
    return { input: first as CreateProductInput, repository: second };
  }

  throw new InvalidProductError('No se recibió un repositorio de productos válido.', {
    field: 'repository',
  });
}

export async function createProduct(
  input: CreateProductInput,
  repository: ProductRepository,
): Promise<Product>;
export async function createProduct(
  repository: ProductRepository,
  input: CreateProductInput,
): Promise<Product>;
export async function createProduct(
  first: CreateProductInput | ProductRepository,
  second: CreateProductInput | ProductRepository,
): Promise<Product> {
  throw new Error('TODO(reto): createProduct');
}

export default createProduct;

// === ARCHIVO: src/infrastructure/persistence/DynamoProductRepository.ts ===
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

// === ARCHIVO: src/core/products/getProductById.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Product } from '../../domain/product';
import type { ProductRepository } from '../../domain/product-repository.port';
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';

/**
 * Consulta un producto por su identificador.
 *
 * El identificador se normaliza antes de llegar al puerto para que la búsqueda
 * no dependa de espacios accidentales. Un resultado nulo representa ausencia
 * del producto; cualquier fallo del repositorio se conserva como error de
 * persistencia para no confundirlo con un 404.
 */
export async function getProductById(
  id: string,
  repository: ProductRepository,
): Promise<Product> {
  throw new Error('TODO(reto): getProductById');
}

// === ARCHIVO: src/core/products/updateProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { Product, UpdateProductData } from '../../domain/product';
import type { UpdateProductInput } from '../../domain/product-inputs';
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import type { ProductRepository } from '../../domain/product-repository.port';

const PRODUCT_ID_MAX_LENGTH = 128;
const NAME_MAX_LENGTH = 160;
const SKU_MAX_LENGTH = 80;
const OPTIONAL_TEXT_MAX_LENGTH = 500;
const ALLOWED_UPDATE_FIELDS = ['name', 'sku', 'price', 'description', 'category'] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasOwn(source: Record<string, unknown>, field: string): boolean {
  return Object.prototype.hasOwnProperty.call(source, field);
}

function normalizeProductId(value: unknown): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError('El identificador del producto debe ser una cadena.', { id: value });
  }

  const productId = value.trim();

  if (productId.length === 0) {
    throw new InvalidProductError('El identificador del producto no puede estar vacío.', { id: value });
  }

  if (productId.length > PRODUCT_ID_MAX_LENGTH) {
    throw new InvalidProductError('El identificador del producto supera la longitud permitida.', {
      id: productId,
      maxLength: PRODUCT_ID_MAX_LENGTH,
    });
  }

  return productId;
}

function normalizeRequiredText(value: unknown, field: 'name' | 'sku', maxLength: number): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena.`, { field, value });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} no puede estar vacío.`, { field });
  }

  if (normalized.length > maxLength) {
    throw new InvalidProductError(`El campo ${field} supera la longitud permitida.`, {
      field,
      maxLength,
    });
  }

  return normalized;
}

function normalizeOptionalText(value: unknown, field: 'description' | 'category'): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError(`El campo ${field} debe ser una cadena.`, { field, value });
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    throw new InvalidProductError(`El campo ${field} no puede estar vacío.`, { field });
  }

  if (normalized.length > OPTIONAL_TEXT_MAX_LENGTH) {
    throw new InvalidProductError(`El campo ${field} supera la longitud permitida.`, {
      field,
      maxLength: OPTIONAL_TEXT_MAX_LENGTH,
    });
  }

  return normalized;
}

function normalizePrice(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new InvalidProductError('El precio debe ser un número finito mayor que cero.', {
      field: 'price',
      value,
    });
  }

  return value;
}

function normalizeUpdateChanges(value: unknown): UpdateProductData {
  if (!isRecord(value)) {
    throw new InvalidProductError('Los cambios del producto deben ser un objeto.', { value });
  }

  const receivedFields = Object.keys(value);

  if (receivedFields.length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un campo.', {
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  const unknownFields = receivedFields.filter(
    (field) => !(ALLOWED_UPDATE_FIELDS as readonly string[]).includes(field),
  );

  if (unknownFields.length > 0) {
    throw new InvalidProductError('La actualización contiene campos no permitidos.', {
      unknownFields,
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  const changes: UpdateProductData = {};

  if (hasOwn(value, 'name') && value.name !== undefined) {
    changes.name = normalizeRequiredText(value.name, 'name', NAME_MAX_LENGTH);
  }

  if (hasOwn(value, 'sku') && value.sku !== undefined) {
    changes.sku = normalizeRequiredText(value.sku, 'sku', SKU_MAX_LENGTH);
  }

  if (hasOwn(value, 'price') && value.price !== undefined) {
    changes.price = normalizePrice(value.price);
  }

  if (hasOwn(value, 'description') && value.description !== undefined) {
    changes.description =
      value.description === null
        ? null
        : normalizeOptionalText(value.description, 'description');
  }

  if (hasOwn(value, 'category') && value.category !== undefined) {
    changes.category =
      value.category === null ? null : normalizeOptionalText(value.category, 'category');
  }

  if (Object.keys(changes).length === 0) {
    throw new InvalidProductError('La actualización debe incluir al menos un cambio efectivo.', {
      allowedFields: ALLOWED_UPDATE_FIELDS,
    });
  }

  return changes;
}

function isProductRepository(value: unknown): value is ProductRepository {
  return (
    isRecord(value) &&
    typeof value.findById === 'function' &&
    typeof value.update === 'function'
  );
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!isRecord(error)) {
    return false;
  }

  const name = error.name;
  const code = error.code;
  const type = error.__type;

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    type === 'ConditionalCheckFailedException' ||
    (typeof type === 'string' && type.endsWith('#ConditionalCheckFailedException'))
  );
}

function toUpdateError(error: unknown, productId: string): Error {
  if (error instanceof ProductError) {
    return error;
  }

  if (isConditionalCheckFailed(error)) {
    return new ProductNotFoundError(productId);
  }

  return new ProductPersistenceError('No fue posible actualizar el producto.', error);
}

function mergeProduct(existing: Product, productId: string, changes: UpdateProductData): Product {
  const updated: Product = {
    id: existing.id || productId,
    name: changes.name !== undefined ? changes.name : existing.name,
    sku: changes.sku !== undefined ? changes.sku : existing.sku,
    price: changes.price !== undefined ? changes.price : existing.price,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  };

  const description =
    changes.description !== undefined ? changes.description : existing.description;
  const category = changes.category !== undefined ? changes.category : existing.category;

  if (description !== undefined && description !== null) {
    updated.description = description;
  }

  if (category !== undefined && category !== null) {
    updated.category = category;
  }

  return updated;
}

interface UpdateArguments {
  productIdValue: unknown;
  changesValue: unknown;
  repositoryValue: unknown;
}

function resolveUpdateArguments(
  first: unknown,
  second: unknown,
  third: unknown,
): UpdateArguments {
  if (isRecord(first) && typeof first.update === 'function') {
    return { productIdValue: second, changesValue: third, repositoryValue: first };
  }

  return { productIdValue: first, changesValue: second, repositoryValue: third };
}

export async function updateProduct(
  id: string,
  changes: UpdateProductInput,
  repository: ProductRepository,
): Promise<Product>;
export async function updateProduct(
  repository: ProductRepository,
  id: string,
  changes: UpdateProductInput,
): Promise<Product>;
export async function updateProduct(
  first: unknown,
  second: unknown,
  third: unknown,
): Promise<Product> {
  throw new Error('TODO(reto): updateProduct');
}

// === ARCHIVO: src/core/products/deleteProduct.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import {
  InvalidProductError,
  ProductError,
  ProductNotFoundError,
  ProductPersistenceError,
} from '../../domain/product-errors';
import type { ProductRepository } from '../../domain/product-repository.port';

const PRODUCT_ID_MAX_LENGTH = 128;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeProductId(value: unknown): string {
  if (typeof value !== 'string') {
    throw new InvalidProductError('El identificador del producto debe ser una cadena.', { id: value });
  }

  const productId = value.trim();

  if (productId.length === 0) {
    throw new InvalidProductError('El identificador del producto no puede estar vacío.', { id: value });
  }

  if (productId.length > PRODUCT_ID_MAX_LENGTH) {
    throw new InvalidProductError('El identificador del producto supera la longitud permitida.', {
      id: productId,
      maxLength: PRODUCT_ID_MAX_LENGTH,
    });
  }

  return productId;
}

function isProductRepository(value: unknown): value is ProductRepository {
  return isRecord(value) && typeof value.delete === 'function';
}

function isConditionalCheckFailed(error: unknown): boolean {
  if (!isRecord(error)) {
    return false;
  }

  const name = error.name;
  const code = error.code;
  const type = error.__type;

  return (
    name === 'ConditionalCheckFailedException' ||
    code === 'ConditionalCheckFailedException' ||
    type === 'ConditionalCheckFailedException' ||
    (typeof type === 'string' && type.endsWith('#ConditionalCheckFailedException'))
  );
}

function toDeleteError(error: unknown, productId: string): Error {
  if (error instanceof ProductError) {
    return error;
  }

  if (isConditionalCheckFailed(error)) {
    return new ProductNotFoundError(productId);
  }

  return new ProductPersistenceError('No fue posible eliminar el producto.', error);
}

interface DeleteArguments {
  productIdValue: unknown;
  repositoryValue: unknown;
}

function resolveDeleteArguments(first: unknown, second: unknown): DeleteArguments {
  if (isRecord(first) && typeof first.delete === 'function') {
    return { productIdValue: second, repositoryValue: first };
  }

  return { productIdValue: first, repositoryValue: second };
}

export async function deleteProduct(
  id: string,
  repository: ProductRepository,
): Promise<void>;
export async function deleteProduct(
  repository: ProductRepository,
  id: string,
): Promise<void>;
export async function deleteProduct(first: unknown, second: unknown): Promise<void> {
  throw new Error('TODO(reto): deleteProduct');
}

// === ARCHIVO: src/acceptance/f2.test.ts ===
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

// === ARCHIVO: src/acceptance/f3.test.ts ===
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

// === ARCHIVO: src/infrastructure/http/product.dto.ts ===
import { Product } from '../../domain/product';
import { CreateProductInput, UpdateProductInput } from '../../domain/product-inputs';

/**
 * Contratos HTTP del recurso de productos. Los DTO aíslan el formato de la API
 * del modelo de dominio: el controlador traduce peticiones a inputs del core y
 * entidades Product a respuestas, sin exponer detalles de persistencia.
 */
export interface CreateProductRequestDto {
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
}

export interface UpdateProductRequestDto {
  name?: string;
  sku?: string;
  price?: number;
  description?: string;
  category?: string;
}

export interface ProductResponseDto {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
  category?: string;
  createdAt: string;
  updatedAt: string;
}

export const PRODUCT_REQUEST_FIELDS = [
  'name',
  'sku',
  'price',
  'description',
  'category',
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === 'string';
}

function hasOnlyAllowedFields(payload: Record<string, unknown>): boolean {
  return Object.keys(payload).every((key) =>
    (PRODUCT_REQUEST_FIELDS as readonly string[]).includes(key),
  );
}

/** Valida la forma del cuerpo antes de entregarlo al caso de uso; las reglas
 * de negocio (precio > 0, longitudes, claves desconocidas en update) las
 * resuelve el core para responder siempre con el mismo código de error. */
export function isCreateProductRequestDto(payload: unknown): payload is CreateProductRequestDto {
  if (!isRecord(payload)) {
    return false;
  }
  return (
    typeof payload.name === 'string' &&
    typeof payload.sku === 'string' &&
    typeof payload.price === 'number' &&
    Number.isFinite(payload.price) &&
    isOptionalString(payload.description) &&
    isOptionalString(payload.category)
  );
}

export function isUpdateProductRequestDto(payload: unknown): payload is UpdateProductRequestDto {
  if (!isRecord(payload) || !hasOnlyAllowedFields(payload)) {
    return false;
  }
  const hasName = payload.name === undefined || typeof payload.name === 'string';
  const hasSku = payload.sku === undefined || typeof payload.sku === 'string';
  const hasPrice =
    payload.price === undefined ||
    (typeof payload.price === 'number' && Number.isFinite(payload.price));
  return (
    hasName &&
    hasSku &&
    hasPrice &&
    isOptionalString(payload.description) &&
    isOptionalString(payload.category)
  );
}

export function toCreateProductInput(dto: CreateProductRequestDto): CreateProductInput {
  const input: CreateProductInput = {
    name: dto.name,
    sku: dto.sku,
    price: dto.price,
  };
  if (dto.description !== undefined) {
    input.description = dto.description;
  }
  if (dto.category !== undefined) {
    input.category = dto.category;
  }
  return input;
}

export function toUpdateProductInput(dto: UpdateProductRequestDto): UpdateProductInput {
  const input: UpdateProductInput = {};
  if (dto.name !== undefined) {
    input.name = dto.name;
  }
  if (dto.sku !== undefined) {
    input.sku = dto.sku;
  }
  if (dto.price !== undefined) {
    input.price = dto.price;
  }
  if (dto.description !== undefined) {
    input.description = dto.description;
  }
  if (dto.category !== undefined) {
    input.category = dto.category;
  }
  return input;
}

export function toProductResponseDto(product: Product): ProductResponseDto {
  const dto: ProductResponseDto = {
    id: product.id,
    name: product.name,
    sku: product.sku,
    price: product.price,
    createdAt: product.createdAt,
    updatedAt: product.updatedAt,
  };
  if (product.description !== undefined) {
    dto.description = product.description;
  }
  if (product.category !== undefined) {
    dto.category = product.category;
  }
  return dto;
}

export function toProductResponseDtoList(products: Product[]): ProductResponseDto[] {
  return products.map((product) => toProductResponseDto(product));
}

// === ARCHIVO: src/infrastructure/http/product.controller.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response } from 'express';

import { ProductError } from '../../domain/product-errors';
import { ProductRepository } from '../../domain/product-repository.port';
import { getProductById } from '../../core/products/getProductById';
import { CreateProductRequestDto as CreateProductRequest, toProductResponseDto as toProductResponse, UpdateProductRequestDto as UpdateProductRequest } from './product.dto';
import { createProduct } from '../../core/products/createProduct';
import { updateProduct } from '../../core/products/updateProduct';
import { deleteProduct } from '../../core/products/deleteProduct';

function notFoundError(productId: string): ProductError {
  return new ProductError(
    'PRODUCT_NOT_FOUND',
    `No existe un producto con el identificador "${productId}".`,
  );
}

function invalidBodyError(message: string): ProductError {
  return new ProductError('INVALID_PRODUCT', message);
}

/**
 * Adaptador HTTP de productos. Traduce la petición a los casos de uso y
 * delega toda la lógica de negocio en las piezas de core.
 */
export class ProductController {
  constructor(private readonly repository: ProductRepository) {}

  createProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): createProduct');
  };

  getProductById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): getProductById');
  };

  updateProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): updateProduct');
  };

  deleteProduct = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ): Promise<void> => {
    throw new Error('TODO(reto): deleteProduct');
  };
}

export function createProductController(
  repository: ProductRepository,
): ProductController {
  return new ProductController(repository);
}

export default ProductController;

// === ARCHIVO: src/infrastructure/http/product.routes.ts ===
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

// === ARCHIVO: src/infrastructure/http/error-handler.ts ===
import { NextFunction, Request, Response } from 'express';

import { ProductError } from '../../domain/product-errors';

interface ErrorBody {
  error: {
    code: string;
    message: string;
  };
}

const INTERNAL_ERROR_BODY: ErrorBody = {
  error: {
    code: 'PERSISTENCE_ERROR',
    message: 'Ocurrió un error interno al procesar la solicitud.',
  },
};

function resolveStatus(error: ProductError): number {
  const status = error.httpStatus ?? error.statusCode;
  return typeof status === 'number' && status >= 400 && status <= 599
    ? status
    : 500;
}

function logServerError(error: unknown, req: Request): void {
  const detail = error instanceof Error ? error.stack ?? error.message : error;
  console.error(
    `[products] ${req.method} ${req.originalUrl} respondió 500`,
    detail,
  );
}

export function productErrorHandler(
  error: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ProductError) {
    const status = resolveStatus(error);

    if (status >= 500) {
      logServerError(error, req);
    }

    res.status(status).json(error.toResponse());
    return;
  }

  logServerError(error, req);
  res.status(500).json(INTERNAL_ERROR_BODY);
}

export function notFoundHandler(req: Request, res: Response): void {
  const body: ErrorBody = {
    error: {
      code: 'PRODUCT_NOT_FOUND',
      message: `La ruta ${req.method} ${req.originalUrl} no existe.`,
    },
  };

  res.status(404).json(body);
}

export const errorHandler = productErrorHandler;

export default productErrorHandler;

// === ARCHIVO: src/infrastructure/http/app.ts ===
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

// === ARCHIVO: src/infrastructure/config/env.ts ===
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

// === ARCHIVO: src/infrastructure/persistence/dynamo-client.ts ===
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

// === ARCHIVO: src/main.ts ===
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

// === ARCHIVO: src/server.ts ===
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

// === ARCHIVO: docker-compose.yml ===
# Infraestructura local del reto. SOLO desarrollo: credenciales de ejemplo (local-dev-only), puertos en loopback.
# Levantar: docker compose up -d --wait
name: infra-local
services:
  dynamodb-local:
    image: "amazon/dynamodb-local:2.5.2"
    command: ["-jar","DynamoDBLocal.jar","-sharedDb","-inMemory"]
    ports:
      - "127.0.0.1:8000:8000"
    healthcheck:
      test: ["CMD-SHELL","bash -c ':> /dev/tcp/127.0.0.1/8000' || exit 1"]
      interval: 10s
      timeout: 5s
      retries: 10
      start_period: 5s


// === ARCHIVO: infra-local/README.md ===
# Infraestructura local

Servicios de soporte para el reto, definidos en `docker-compose.yml` (raiz del repo).

```bash
docker compose up -d --wait
```

| Servicio | Imagen | Puertos (host) |
|---|---|---|
| DynamoDB Local | `amazon/dynamodb-local:2.5.2` | 8000 |

Credenciales: solo de desarrollo local (`local-dev-only`, `local`). No son secretos ni deben reutilizarse.
Los scripts de `infra-local/` (tablas, topics) se ejecutan con el compose en estado healthy.


// === ARCHIVO: infra-local/dynamodb/create-tables.sh ===
#!/usr/bin/env bash
# Crea las tablas en DynamoDB Local (idempotente). Credenciales dummy: DynamoDB Local no valida firmas.
set -euo pipefail

export AWS_ACCESS_KEY_ID=local
export AWS_SECRET_ACCESS_KEY=local
export AWS_REGION=us-east-1
ENDPOINT="${DYNAMODB_ENDPOINT:-http://localhost:8000}"

create_table() {
  local name="$1" pk="$2" sk="${3:-}"
  if aws dynamodb describe-table --table-name "$name" --endpoint-url "$ENDPOINT" >/dev/null 2>&1; then
    echo "Tabla $name ya existe"
    return
  fi
  local attrs="AttributeName=$pk,AttributeType=S"
  local keys="AttributeName=$pk,KeyType=HASH"
  if [ -n "$sk" ]; then
    attrs="$attrs AttributeName=$sk,AttributeType=S"
    keys="$keys AttributeName=$sk,KeyType=RANGE"
  fi
  # shellcheck disable=SC2086
  aws dynamodb create-table --table-name "$name" --attribute-definitions $attrs --key-schema $keys \
    --billing-mode PAY_PER_REQUEST --endpoint-url "$ENDPOINT" >/dev/null
  echo "Tabla $name creada"
}

create_table "app-items" "id"

```
