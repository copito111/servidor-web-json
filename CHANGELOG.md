# Changelog

Todos los cambios relevantes realizados en **Sistema de Gestión Académica - Servidor JSON & Web App** se registran en este archivo.

El formato sigue las pautas de [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), el versionado [Semantic Versioning](https://semver.org/lang/es/) y el estándar de commits definido en [`docs/COMMITS.md`](docs/COMMITS.md).

> **Autoría y verificación:** Todo cambio, release y Pull Request registrado en este proyecto pertenece exclusivamente a la cuenta de GitHub **`copito111`**, **sin coautores** (`Co-Authored-By` prohibido).

---

## [Unreleased]

Sin cambios pendientes por publicar.

---

## [1.3.1] - 2026-12-04

Versión de corrección publicada en `main` (release [`v1.3.1`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.1)).

### Corregido (`fix` / `build` / `test` / `docs`)
- `fix(api):` incorporación de [`DatabaseSchemaStateDetector`](backend/src/main/java/com/example/gestion_academica/service/DatabaseSchemaStateDetector.java) (`BeanPostProcessor` previo a `ddl-auto=update`) y ajuste en [`DataInitializer`](backend/src/main/java/com/example/gestion_academica/service/DataInitializer.java) para distinguir bases recién creadas de bases existentes provenientes de `v1.3.0` sin `SEED_INICIAL_V1`, manteniendo vacías las tablas si ya existían vacías y preservando los registros existentes (`289f68c`).
- `fix(api):` control persistente de carga inicial única en [`SeedControl`](backend/src/main/java/com/example/gestion_academica/model/SeedControl.java) (`SEED_INICIAL_V1`) para cargar los datos de ejemplo una sola vez sobre una base nueva y no reinsertarlos tras eliminar todos los aprendices o programas y reiniciar Spring Boot (`781947d`).
- `build(test):` configuración automática de `-javaagent` de `byte-buddy-agent` en [`backend/pom.xml`](backend/pom.xml) (`maven-dependency-plugin` + `maven-surefire-plugin`) para ejecutar `.\mvnw.cmd test` sin advertencias de carga dinámica de Mockito ni argumentos manuales (`3ca9091`).
- `test(api):` pruebas de integración (`GestionAcademicaIntegrationTests`, `7/7`) incluyendo regresión de actualización desde base `v1.3.0` existente vacía y verificación en PostgreSQL 16 + Docker Compose sobre los 3 casos aislados (base nueva, `v1.3.0` vacía y `v1.3.0` con datos) (`aaaf80d`).
- `docs(repo):` actualización de [`README.md`](README.md) con estructura exacta del proyecto, resultados de `.\mvnw.cmd test` (`7/7`), los 3 casos verificados en PostgreSQL y capturas reales en [`docs/images/`](docs/images) (`a4a5676`, `69d7547`, `4223093`).
- `chore(release):` sincronización de versión `1.3.1` en [`package.json`](package.json) y [`backend/pom.xml`](backend/pom.xml) y registro de `PR #23`–`PR #31` y release [`v1.3.1`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.1).

---

## [1.3.0] - 2026-12-04

Versión publicada en `main` (`854ae1c` + actualización de release `v1.3.0`, release [`v1.3.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.0)).

### Agregado (`feat`)
- `feat(api):` migración de los módulos `aprendices` y `programas` hacia una API REST por capas en Spring Boot (`backend/` con `model`, `repository`, `service`, `controller` y `config`) conectada a PostgreSQL mediante Spring Data JPA (`a66ed5f`, `ff5c71e`).
- `feat(api):` implementación de `GET /health` con verificación de conexión a PostgreSQL, CRUD completo para `/api/aprendices` y `/api/programas`, soporte `PATCH /api/aprendices/{id}` y búsqueda parametrizada `GET /api/aprendices/buscar?texto=...` mediante `@Query` por `nombres`, `apellidos` o `documento`, con manejo global de errores HTTP (`200`, `201`, `400`, `404`, `500`).
- `feat(ui):` integración del cliente web en `front-end/` (`index.html`, `styles.css`, `api.js`, `app.js`) consumiendo Spring Boot por HTTP con configuración CORS para orígenes locales distintos y mensajes claros ante errores de validación o red (`2c45727`, `3955896`, `00e9e9b`).

### Configurado, Pruebas y Documentación (`chore` / `test` / `docs`)
- `chore(config):` incorporación de `docker-compose.yml` para PostgreSQL (`postgres:16-alpine`) con volumen persistente propio (`gestion_academica_pgdata` en puerto `5434`), `.env.example`, `.env` local y actualización de `.gitignore` (`.env`, `node_modules/`, `target/`, temporales de IDE) (`7d00c26`).
- `test(api):` pruebas de integración automatizadas (`GestionAcademicaIntegrationTests`) cubriendo `/health`, CRUD, búsqueda `@Query`, códigos HTTP y CORS (`aad6392`).
- `docs(repo):` actualización de [`README.md`](README.md) con comandos para `.env`, Docker Compose, Spring Boot en Windows/Linux, apertura de `front-end/` y capturas reales de verificación en [`docs/images/`](docs/images) (`5e18324`).
- `chore(release):` sincronización de versión `1.3.0` en [`package.json`](package.json), [`backend/pom.xml`](backend/pom.xml) y registro en `CHANGELOG.md` de los intercambios `PR #17`, `PR #18`, `PR #19` y el release [`v1.3.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.0).

---

## [1.2.0] - 2026-12-03

Versión publicada en `main` (`469ca32`, release [`v1.2.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.2.0)).

### Cambiado (`refactor` / `fix`)
- `fix(validacion):` restricción estrictamente numérica para documentos de aprendices e instructores (`3` a `11` dígitos), teléfonos (`7` a `15` dígitos sin espacios ni símbolos) y códigos de programas (`2` a `20` dígitos) manteniendo prevención de duplicados y preservación de ceros iniciales en formularios, edición y Centro JSON (`b78728e`, `2f7bf79`).
- `docs(readme):` registro de pruebas aisladas con ceros iniciales y reporte de compatibilidad sin modificación automática sobre [`db.json`](db.json).

### Agregado (`feat`)
- `feat(ui):` validación instantánea en los seis módulos (`setupInstantFieldValidation`, `FORM_CONFIGS`) mostrando y retirando mensajes de error debajo de cada campo en tiempo real (`input`, `paste`, `change`) sin abandonar el campo ni presionar Guardar (`de5046f`, `37e9bc5`).
- `feat(validacion):` reglas centralizadas (`VALIDATION_RULES`, `FIELD_VALIDATORS`, `validateCollectionRecord`) para nombres, apellidos, documentos, teléfonos, ciudades, especialidades y códigos con longitudes, formatos, límites numéricos, rechazo de valores de solo símbolos/incoherentes y bloqueo de fechas futuras o edad menor a 12 años.
- `feat(centro-json):` mecanismo de recuperación ante fallos parciales mediante rollback compensatorio en orden inverso (`rollbackCreatedRecords`) y reporte diagnóstico (`ROLLED_BACK` / `PARTIAL_FAILURE`) en la interfaz.
- `feat(validacion):` validación estricta de esquema (`COLLECTION_SCHEMAS`, `validateSchemaAndTypes`, `parseStrictInteger`, `parseStrictFloat`) rechazando campos desconocidos, tipos incorrectos, fechas de calendario inválidas y valores fuera de catálogo.
- `feat(centro-json):` validación estricta de colecciones permitidas, estructura de objetos, campos obligatorios, rangos e integridad de relaciones al importar registros desde el Centro JSON (`buildImportOperations`, `validateImportBatch`).

### Corregido (`fix`)
- `fix(calificaciones):` prevención de calificaciones duplicadas por matrícula tanto desde el formulario (`saveCalificacion`) como desde el Centro JSON (`validateCalificacionData`, `validateImportBatch`).
- `fix(centro-json):` orden topológico de importación (`IMPORT_ORDER`) y remapeo dinámico de identificadores (`idMap`, `remapOperationForeignKeys`) para preservar relaciones válidas entre registros nuevos creados dentro de un mismo lote (`a692646`).
- `fix(validacion):` sincronización obligatoria con el servidor (`syncStateFromServer`) antes de validar formularios o importaciones masivas, evitando documentos duplicados con datos desactualizados o dentro del mismo lote JSON.

### Mantenimiento y Documentación (`chore` / `docs`)
- `docs(readme):` incorporación de capturas reales del aplicativo en el navegador (`docs/images/app-navegador.png`, `app-aprendices-patch.png`, `app-prueba-404.png`) y de la terminal del servidor (`docs/images/servidor-terminal.png`), junto con las evidencias de pruebas de remapeo, rollback y validación de tipos (`6a845cf`, `b854f8a`).
- `docs(readme):` inclusión explícita del método `PATCH` en [`README.md`](README.md), [`CONTRIBUTING.md`](CONTRIBUTING.md) y [`docs/COMMITS.md`](docs/COMMITS.md), junto con evidencias reales de ejecución, logs del servidor y persistencia en [`db.json`](db.json).
- `chore(release):` sincronización de `"version": "1.1.0"` en [`package.json`](package.json) y registro oficial en `CHANGELOG.md` de los intercambios `PR #3`, `PR #4`, `PR #5`, `PR #6` y el release [`v1.1.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.1.0).

---

## [1.1.0] - 2026-12-02

Versión publicada en `main` (`d9c3fd9`, release [`v1.1.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.1.0)).

### Agregado (`feat`)
- **`0616f24`** — `feat(api):` separación de todas las peticiones `fetch` en el módulo dedicado [`public/api.js`](public/api.js) (`ApiService` y `ApiError`), dejando [`public/app.js`](public/app.js) exclusivamente para la lógica de interfaz.
- **`bebd424`** — `feat(ui):`
  - Acción por fila para activar o desactivar aprendices mediante `PATCH /aprendices/:id`.
  - Notificaciones toast basadas en códigos HTTP reales (`200 OK`, `201 Created`, `404 Not Found`) y prueba controlada **Probar 404** en la barra superior sin bloquear la aplicación.
  - Resaltado visual con badge `Bajo 3.0` / `Aprobada` para calificaciones inferiores a `3.0`.

### Cambiado (`chore` / `fix`)
- **`77c528b` / `8d22734`** — `chore(db)` / `chore(config):` renombrado de `message.json` a [`db.json`](db.json) y actualización de scripts y referencias en [`package.json`](package.json), [`public/index.html`](public/index.html), [`public/app.js`](public/app.js) y documentación.
- **`bebd424`** — `fix(validacion):` validación de documentos duplicados en aprendices e instructores, códigos duplicados en programas, validación de matrícula activa y protección de integridad referencial antes de crear o eliminar registros relacionados.

### Documentación (`docs`)
- **`d5003e4`** — `docs(repo):` actualización de [`README.md`](README.md), `CHANGELOG.md`, [`CONTRIBUTING.md`](CONTRIBUTING.md) y [`docs/COMMITS.md`](docs/COMMITS.md) con `db.json`, `public/api.js`, características HTTP/404/`PATCH` y flujo de trabajo.

---

## [1.0.0] - 2026-12-02

Primera versión oficial publicada en `main` (`b5eb2e3`, release [`v1.0.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.0.0)).

### Agregado (`feat` / `chore`)
- **`36a3374`** — Commit inicial del repositorio `copito111/servidor-web-json`.
- **`da85f2a`** — Estructura base del proyecto: exclusiones en `.gitignore` y configuración en `package.json` con `json-server` (`^1.0.0-beta.15`) y scripts `start` / `dev` en el puerto `3000`.
- **`a14a0db`** — Base de datos persistente `message.json` con las colecciones `programas`, `aprendices`, `instructores`, `cursos`, `matriculas` y `calificaciones`.
- **`9b1633a`** — Interfaz web interactiva (`public/index.html`, `public/styles.css`, `public/app.js`) conectada a `http://localhost:3000`:
  - Dashboard en tiempo real con métricas de aprendices, instructores, cursos y programas.
  - Módulos CRUD completos (`GET`, `POST`, `PUT`, `DELETE`) para las 6 colecciones académicas, notificaciones toast y monitor de estado del servidor.
  - Módulo **Centro JSON (API)** con visor resaltado, plantillas predefinidas y envío de datos.
  - Diseño completamente responsive para móviles y tablets con menú lateral deslizable.

### Documentación (`docs`)
- **`302b22f`** — Incorporación de `README.md`, `CHANGELOG.md`, `CONTRIBUTING.md` y [`docs/COMMITS.md`](docs/COMMITS.md).
- **`88b56f9`** — Actualización de [`CONTRIBUTING.md`](CONTRIBUTING.md) exigiendo validar siempre el aplicativo en entorno aislado en la rama `qa` antes de pasar cambios a `develop` o promover a `main`.
- **`2662384`** — Simplificación de la plantilla de Pull Requests en [`CONTRIBUTING.md`](CONTRIBUTING.md) para incluir únicamente `## Descripción del cambio` (dividida en `- `) y `## Commits incluidos`.

---

## Registro de Cambios Intercambiados por Rama (`develop` ↔ `qa` ↔ `main`)

Esta tabla registra cada promoción o intercambio de cambios entre las ramas oficiales del flujo descrito en [`CONTRIBUTING.md`](CONTRIBUTING.md).

| Fecha | Rama Origen | Rama Destino | PR / Tag | Tipo(alcance) / Resumen de cambios intercambiados | Cuenta GitHub (`Author` / `Merger`) | Coautores | Verificado Local / Remoto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-02 | `develop` | `qa` | [`PR #1`](https://github.com/copito111/servidor-web-json/pull/1) (`d18dd19`) | Promoción inicial de configuración base (`da85f2a`), `message.json` (`a14a0db`), interfaz web + Centro JSON + responsive (`9b1633a`) y documentación (`302b22f`, `88b56f9`, `2662384`). | `copito111` | Ninguno | PR y merge `d18dd19` verificados en GitHub (`verified: true`); validación aislada aprobada (puerto `3100`). |
| 2026-12-02 | `qa` | `main` | [`PR #2`](https://github.com/copito111/servidor-web-json/pull/2) (`b5eb2e3`) / [`v1.0.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.0.0) | Promoción a producción tras validación aprobada en entorno aislado sobre `qa` y publicación del release oficial `v1.0.0`. | `copito111` | Ninguno | PR, merge `b5eb2e3` (`verified: true`) y release `v1.0.0` verificados bajo `copito111`. |
| 2026-12-02 | `develop` | `qa` | [`PR #3`](https://github.com/copito111/servidor-web-json/pull/3) (`6401a78`) | Actualización de `CHANGELOG.md` (`754be50`) registrando la línea base real, `PR #1`, `PR #2` y `v1.0.0`. | `copito111` | Ninguno | PR y merge `6401a78` (`verified: true`); validación aislada aprobada (puerto `3100`). |
| 2026-12-02 | `qa` | `main` | [`PR #4`](https://github.com/copito111/servidor-web-json/pull/4) (`e88e06b`) | Sincronización de `CHANGELOG.md` en `main` tras validación en entorno aislado sobre `qa`. | `copito111` | Ninguno | PR y merge `e88e06b` (`verified: true`) bajo `copito111`. |
| 2026-12-02 | `develop` | `qa` | [`PR #5`](https://github.com/copito111/servidor-web-json/pull/5) (`a46dea0`) | Desacoplamiento en `public/api.js` (`0616f24`), renombrado a `db.json` (`77c528b`, `8d22734`), `PATCH` de estado, códigos HTTP, prueba `404` e integridad referencial (`bebd424`) y docs (`d5003e4`). | `copito111` | Ninguno | PR y merge `a46dea0` (`verified: true`); 9 pruebas aisladas aprobadas (puerto `3100`). |
| 2026-12-02 | `qa` | `main` | [`PR #6`](https://github.com/copito111/servidor-web-json/pull/6) (`d9c3fd9`) / [`v1.1.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.1.0) | Promoción a producción tras validación aprobada en entorno aislado sobre `qa` y publicación del release oficial `v1.1.0`. | `copito111` | Ninguno | PR, merge `d9c3fd9` (`verified: true`) y release `v1.1.0` verificados bajo `copito111`. |
| 2026-12-03 | `develop` ↔ `qa` ↔ `main` | `main` | [`PR #7`–`PR #16`](https://github.com/copito111/servidor-web-json/pull/16) (`469ca32`) / [`v1.2.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.2.0) | Validación instantánea en 6 módulos, reglas numéricas estrictas con ceros iniciales, remapeo de IDs y rollback en Centro JSON y publicación de `v1.2.0`. | `copito111` | Ninguno | PRs `#7`–`#16` (`verified: true`) y release `v1.2.0` verificados bajo `copito111`. |
| 2026-12-04 | `develop` | `qa` | [`PR #18`](https://github.com/copito111/servidor-web-json/pull/18) (`e64bc89`) | Promoción de migración por capas Spring Boot + PostgreSQL (`7d00c26`..`00e9e9b`, `PR #17`), búsqueda `@Query`, `/health`, `front-end/` con CORS y evidencias. | `copito111` | Ninguno | PR y merge `e64bc89` (`verified: true`); `5/5` pruebas aisladas en `git worktree` de `qa`. |
| 2026-12-04 | `qa` | `main` | [`PR #19`](https://github.com/copito111/servidor-web-json/pull/19) (`854ae1c`) / [`v1.3.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.0) | Promoción a producción de Spring Boot + PostgreSQL + `front-end/` tras validación aprobada en `qa` y publicación del release oficial `v1.3.0`. | `copito111` | Ninguno | PR, merge `854ae1c` (`verified: true`), E2E Playwright/Docker y release `v1.3.0` bajo `copito111`. |
| 2026-12-04 | `develop` ↔ `qa` ↔ `main` | `main` | [`PR #23`–`PR #31`](https://github.com/copito111/servidor-web-json/pull/31) (`0450e07`) | Actualización de estructura en `README.md`, semilla única (`seed_control`), agente Mockito en `pom.xml`, detección de esquema `DatabaseSchemaStateDetector` y verificación de 3 casos en PostgreSQL. | `copito111` | Ninguno | PRs `#23`–`#31` (`verified: true`), `7/7` pruebas aisladas en `qa` y 3 casos PostgreSQL aprobados. |
| 2026-12-04 | `develop` → `qa` → `main` | `main` | [`v1.3.1`](https://github.com/copito111/servidor-web-json/releases/tag/v1.3.1) | Consolidación de `CHANGELOG.md` (`[1.3.1]`), sincronización de versión `1.3.1` en `package.json` y `backend/pom.xml` y publicación del release `v1.3.1`. | `copito111` | Ninguno | Validación aislada en `qa` (`7/7`), PRs y release `v1.3.1` verificados bajo `copito111`. |

---

## Resumen de Verificación del Historial (`copito111`)

Estado verificado sobre el repositorio local (`C:\Users\ctama\Desktop\servidor-web-json`) y el remoto (`https://github.com/copito111/servidor-web-json`):

| Commit | Fecha | Mensaje | Autor Local (`git log`) | Cuenta Remota GitHub | Coautores | Firma (`Verified`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `d9c3fd9` | 2026-12-02 | `Merge pull request #6 from copito111/qa` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `a46dea0` | 2026-12-02 | `Merge pull request #5 from copito111/develop` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `8d22734` | 2026-12-02 | `chore(config): actualizar scripts de package.json para usar db.json` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `d5003e4` | 2026-12-02 | `docs(repo): actualizar README, CHANGELOG, CONTRIBUTING y guia de commits` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `bebd424` | 2026-12-02 | `feat(ui): agregar patch de estado, validaciones, codigos http y prueba 404` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `0616f24` | 2026-12-02 | `feat(api): separar peticiones fetch en modulo public/api.js` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `77c528b` | 2026-12-02 | `chore(db): renombrar message.json a db.json y actualizar scripts` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `e88e06b` | 2026-12-02 | `Merge pull request #4 from copito111/qa` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `6401a78` | 2026-12-02 | `Merge pull request #3 from copito111/develop` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `754be50` | 2026-12-02 | `docs(changelog): registrar intercambio pr 1, pr 2 y release v1.0.0` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `b5eb2e3` | 2026-12-02 | `Merge pull request #2 from copito111/qa` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `d18dd19` | 2026-12-02 | `Merge pull request #1 from copito111/develop` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `2662384` | 2026-12-02 | `docs(contributing): simplificar plantilla de pr a descripcion y commits` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `88b56f9` | 2026-12-02 | `docs(contributing): exigir validacion en entorno aislado en rama qa` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `302b22f` | 2026-12-02 | `docs(repo): agregar README, CHANGELOG, CONTRIBUTING y guia de commits` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `9b1633a` | 2026-12-02 | `feat(ui): agregar interfaz web interactiva y centro json responsive` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `a14a0db` | 2026-12-02 | `feat(db): agregar base de datos inicial en message.json` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `da85f2a` | 2026-12-02 | `chore(config): agregar .gitignore y configuracion base en package.json` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `36a3374` | 2026-12-02 | `Initial commit` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |

> **Nota de auditoría:** Todos los commits, Pull Requests (`#1`–`#31`+) y releases (`v1.0.0`, `v1.1.0`, `v1.2.0`, `v1.3.0`, `v1.3.1`) pertenecen a la cuenta `copito111` en GitHub sin coautores. Para que los próximos commits creados desde el equipo local muestren también la insignia **`Verified`** en GitHub, configura la firma SSH/GPG local indicada en [`docs/COMMITS.md`](docs/COMMITS.md).
