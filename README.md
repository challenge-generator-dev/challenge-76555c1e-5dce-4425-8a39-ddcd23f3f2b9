# Implementación de CRUD de productos en DynamoDB con Express

El sistema de gestión de productos de una tienda en línea requiere la implementación de operaciones CRUD sobre una base de datos DynamoDB, expuestas a través de una API REST construida con Express. Los productos tienen atributos como nombre, precio, descripción y categoría. La API debe permitir crear, leer, actualizar y eliminar productos, asegurando la integridad de los datos y manejando adecuadamente los errores y casos borde. Además, se deben implementar pruebas unitarias con Jest para validar el funcionamiento de las operaciones CRUD.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | CRUD de productos con Express y DynamoDB |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 10 horas |

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build && docker compose config -q` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build && docker compose config -q`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Configuración inicial y creación de productos

**Objetivo:** Configurar el entorno de desarrollo y permitir la creación de productos en DynamoDB a través de la API REST.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Configura el proyecto con Express y DynamoDB.
- Implementa la ruta POST para crear un producto, asegurando que los campos obligatorios (nombre, precio) estén presentes y sean válidos.
- Maneja adecuadamente los errores de validación y proporciona respuestas claras al cliente.

**Entregable:** API REST con ruta POST para crear productos, validaciones básicas y manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera el uso de middleware para validar las solicitudes.
- Piensa en cómo manejarías los errores de validación para proporcionar una experiencia de usuario amigable.

</details>

### Fase 2: Lectura y actualización de productos

**Objetivo:** Implementar las rutas para leer y actualizar productos en DynamoDB a través de la API REST.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Implementa la ruta GET para leer un producto por su ID.
- Implementa la ruta PUT para actualizar un producto, asegurando que los campos actualizados sean válidos.
- Maneja adecuadamente los errores de lectura y actualización, proporcionando respuestas claras al cliente.

**Entregable:** API REST con rutas GET y PUT para leer y actualizar productos, validaciones y manejo de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera el uso de parámetros de ruta para identificar productos.
- Piensa en cómo validarías los campos actualizados para asegurar la integridad de los datos.

</details>

### Fase 3: Eliminación de productos y pruebas unitarias

**Objetivo:** Implementar la ruta para eliminar productos y escribir pruebas unitarias para validar las operaciones CRUD.

**Tiempo estimado:** 4 horas

**Instrucciones:**

- Implementa la ruta DELETE para eliminar un producto por su ID.
- Escribe pruebas unitarias con Jest para validar las operaciones CRUD (crear, leer, actualizar, eliminar).
- Asegura que las pruebas cubran los casos felices y los casos borde, incluyendo errores de validación y productos no encontrados.

**Entregable:** API REST con ruta DELETE para eliminar productos y suite de pruebas unitarias con Jest.

<details>
<summary>Pistas de conocimiento</summary>

- Considera el uso de mocks para simular la base de datos en las pruebas unitarias.
- Piensa en cómo asegurarías que las pruebas cubran todos los casos posibles, incluyendo errores y casos borde.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son las operaciones CRUD y por qué son importantes en una API REST?
- **paraQueSirve**: ¿Para qué sirve cada una de las operaciones CRUD en el contexto de una tienda en línea?
- **comoSeUsa**: ¿Cómo se usan las rutas de la API REST para realizar las operaciones CRUD?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al realizar las operaciones CRUD y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la implementación de las operaciones CRUD en una API REST?

## Criterios de Evaluacion

- Implementación correcta de la ruta POST para crear productos.
- Implementación correcta de la ruta GET para leer productos.
- Implementación correcta de la ruta PUT para actualizar productos.
- Implementación correcta de la ruta DELETE para eliminar productos.
- Escrituras de pruebas unitarias con Jest que cubren los casos felices y los casos borde.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Configuración inicial y creación de productos | Validación y orquestación de la creación de productos | `src/core/products/createProduct.ts:createProduct` | POST /products con name, sku y price válidos responde 201 y devuelve el producto creado con su identificador.; Un payload inválido responde 400 y no ejecuta ninguna escritura en DynamoDB.; Un duplicado o un fallo del cliente DynamoDB produce una respuesta de error controlada, sin exponer el stack trace ni derribar el proceso. | — | — |
| f1 — Configuración inicial y creación de productos | Persistencia CRUD en DynamoDB, construcción de comandos y traducción de errores del SDK | `src/infrastructure/persistence/DynamoProductRepository.ts:DynamoProductRepository` | POST /products con name, sku y price válidos responde 201 y devuelve el producto creado con su identificador.; Un payload inválido responde 400 y no ejecuta ninguna escritura en DynamoDB.; Un duplicado o un fallo del cliente DynamoDB produce una respuesta de error controlada, sin exponer el stack trace ni derribar el proceso. | — | — |
| f2 — Lectura y actualización de productos | Consulta de productos y tratamiento explícito de la ausencia | `src/core/products/getProductById.ts:getProductById` | GET /products/:id responde 200 con el producto cuando existe y 404 cuando no existe.; PUT /products/:id aplica únicamente cambios válidos y responde 200 con el producto actualizado.; Una actualización inválida responde 400 sin escribir; un producto inexistente responde 404 y un fallo del repositorio produce un error controlado. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Lectura y actualización de productos | Validación de cambios parciales y actualización condicionada | `src/core/products/updateProduct.ts:updateProduct` | GET /products/:id responde 200 con el producto cuando existe y 404 cuando no existe.; PUT /products/:id aplica únicamente cambios válidos y responde 200 con el producto actualizado.; Una actualización inválida responde 400 sin escribir; un producto inexistente responde 404 y un fallo del repositorio produce un error controlado. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Eliminación de productos y pruebas unitarias | Eliminación condicionada y cierre de la cobertura unitaria del CRUD | `src/core/products/deleteProduct.ts:deleteProduct` | DELETE /products/:id elimina un producto existente y responde sin contenido; un id inválido responde 400 y un producto inexistente responde 404.; Un fallo del repositorio durante el borrado produce un error controlado y nunca una confirmación falsa de eliminación.; La suite de Jest cubre creación, lectura, actualización y eliminación, incluidos casos de error, usando dobles del puerto de persistencia y sin llamadas reales a DynamoDB. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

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

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build && docker compose config -q
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
