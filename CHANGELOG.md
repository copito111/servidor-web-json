# Changelog

Todos los cambios relevantes realizados en **Sistema de Gestión Académica - Servidor JSON & Web App** se registran en este archivo.

El formato sigue las pautas de [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), el versionado [Semantic Versioning](https://semver.org/lang/es/) y el estándar de commits definido en [`docs/COMMITS.md`](docs/COMMITS.md).

> **Autoría y verificación:** Todo cambio, release y Pull Request registrado en este proyecto pertenece exclusivamente a la cuenta de GitHub **`copito111`**, **sin coautores** (`Co-Authored-By` prohibido).

---

## [Unreleased]

### Agregado (`feat`)
- `feat(api):` separación de todas las peticiones `fetch` en el nuevo módulo dedicado [`public/api.js`](public/api.js) (`ApiService` y `ApiError`), dejando [`public/app.js`](public/app.js) exclusivamente para la lógica de interfaz.
- `feat(aprendices):` botón por fila para activar o desactivar aprendices mediante `PATCH /aprendices/:id`.
- `feat(ui):` notificaciones toast con códigos HTTP reales (`200 OK`, `201 Created`, `404 Not Found`) y prueba controlada **Probar 404** en la barra superior sin bloquear la aplicación.
- `feat(calificaciones):` resaltado visual con indicador explícito para calificaciones inferiores a `3.0`.

### Cambiado (`refactor` / `chore` / `fix`)
- `chore(db):` renombrado de `message.json` a [`db.json`](db.json) y actualización de referencias en [`package.json`](package.json), [`public/index.html`](public/index.html), [`public/app.js`](public/app.js) y documentación.
- `fix(validacion):` validación de documentos duplicados en aprendices e instructores, códigos duplicados en programas, validación de matrícula activa y protección de integridad referencial antes de crear o eliminar registros relacionados.

### Documentación (`docs`)
- `docs(readme):` actualización de [`README.md`](README.md) con `db.json`, `public/api.js`, características de HTTP/404/`PATCH` y referencia al flujo de contribución.
- `docs(changelog):` actualización de `CHANGELOG.md` para registrar la línea base real del repositorio `copito111/servidor-web-json`, los intercambios `PR #1` (`develop` → `qa`) y `PR #2` (`qa` → `main`), y la publicación oficial del release `v1.0.0`.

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
| 2026-12-02 | `develop` | `qa` | [`PR #1`](https://github.com/copito111/servidor-web-json/pull/1) (`d18dd19`) | Promoción inicial de configuración base (`da85f2a`), `message.json` (`a14a0db`), interfaz web + Centro JSON + responsive (`9b1633a`) y documentación (`302b22f`, `88b56f9`, `2662384`). | `copito111` | Ninguno | PR y merge `d18dd19` verificados en GitHub (`verified: true`); validación en entorno aislado en `qa` ejecutada y aprobada (puerto `3100`). |
| 2026-12-02 | `qa` | `main` | [`PR #2`](https://github.com/copito111/servidor-web-json/pull/2) (`b5eb2e3`) / [`v1.0.0`](https://github.com/copito111/servidor-web-json/releases/tag/v1.0.0) | Promoción a producción tras validación aprobada en entorno aislado sobre `qa` y publicación del release oficial `v1.0.0`. | `copito111` | Ninguno | PR, merge `b5eb2e3` (`verified: true`) y release `v1.0.0` verificados bajo `copito111`. |

---

## Resumen de Verificación del Historial (`copito111`)

Estado verificado sobre el repositorio local (`C:\Users\ctama\Desktop\servidor-web-json`) y el remoto (`https://github.com/copito111/servidor-web-json`):

| Commit | Fecha | Mensaje | Autor Local (`git log`) | Cuenta Remota GitHub | Coautores | Firma (`Verified`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `b5eb2e3` | 2026-12-02 | `Merge pull request #2 from copito111/qa` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `d18dd19` | 2026-12-02 | `Merge pull request #1 from copito111/develop` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |
| `2662384` | 2026-12-02 | `docs(contributing): simplificar plantilla de pr a descripcion y commits` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `88b56f9` | 2026-12-02 | `docs(contributing): exigir validacion en entorno aislado en rama qa` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `302b22f` | 2026-12-02 | `docs(repo): agregar README, CHANGELOG, CONTRIBUTING y guia de commits` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `9b1633a` | 2026-12-02 | `feat(ui): agregar interfaz web interactiva y centro json responsive` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `a14a0db` | 2026-12-02 | `feat(db): agregar base de datos inicial en message.json` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `da85f2a` | 2026-12-02 | `chore(config): agregar .gitignore y configuracion base en package.json` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `36a3374` | 2026-12-02 | `Initial commit` | `Camilo Tamayo <ctamayo959@gmail.com>` | `copito111` | Ninguno | `Verified` (`web-flow`) |

> **Nota de auditoría:** Todos los commits, Pull Requests (`#1`, `#2`) y el release `v1.0.0` pertenecen a la cuenta `copito111` en GitHub sin coautores. Para que los próximos commits creados desde el equipo local muestren también la insignia **`Verified`** en GitHub, configura la firma SSH/GPG local indicada en [`docs/COMMITS.md`](docs/COMMITS.md).
