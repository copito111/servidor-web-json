# Changelog

Todos los cambios relevantes realizados en **Sistema de Gestión Académica - Servidor JSON & Web App** se registran en este archivo.

El formato sigue las pautas de [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/), el versionado [Semantic Versioning](https://semver.org/lang/es/) y el estándar de commits definido en [`docs/COMMITS.md`](docs/COMMITS.md).

> **Autoría y verificación:** Todo cambio, release y Pull Request registrado en este proyecto pertenece exclusivamente a la cuenta de GitHub **`copito111`**, **sin coautores** (`Co-Authored-By` prohibido).

---

## [Unreleased]

### Documentación (`docs` / flujo de trabajo)
- `docs(commits):` creación de [`docs/COMMITS.md`](docs/COMMITS.md) con el formato base `tipo(alcance): descripción corta`, catálogo de tipos/alcances del aplicativo, prohibición estricta de coautores y guía de verificación local/remota para `copito111`.
- `docs(contributing):` creación de [`CONTRIBUTING.md`](CONTRIBUTING.md) con el flujo de Pull Requests, ciclo de ramas (`develop` → `qa` → `main`), registro de cambios intercambiados por rama y verificación de commits, PRs y releases bajo `copito111`.
- `docs(changelog):` creación de `CHANGELOG.md` en la raíz del proyecto con el historial completo del aplicativo y la matriz de intercambio entre ramas.

---

## [1.0.0] - 2026-11-27

Primera versión funcional consolidada en la rama `main` (`origin/main`).

### Agregado (`feat`)
- **`5582f57`** (`2026-11-25`) — Estructura base del proyecto y base de datos persistente JSON:
  - Configuración inicial en `package.json` con `json-server` (`^1.0.0-beta.15`) y scripts `start` y `dev` en el puerto `3000`.
  - Base de datos `message.json` con las colecciones `programas`, `aprendices`, `instructores`, `cursos`, `matriculas` y `calificaciones`.
  - Exclusiones de control de versiones en `.gitignore`.
- **`0700b60`** (`2026-11-25`) — Interfaz web interactiva (`public/index.html`, `public/styles.css`, `public/app.js`) conectada a `http://localhost:3000`:
  - Dashboard en tiempo real con métricas de aprendices, instructores, cursos y programas.
  - Módulos CRUD completos (GET, POST, PUT, DELETE) para programas, aprendices, instructores, cursos, matrículas y calificaciones.
  - Notificaciones tipo toast, confirmaciones de eliminación y monitor de estado del servidor en la barra superior.
- **`3dec5ee`** (`2026-11-25`) — Módulo **Centro JSON (API)** en `public/index.html`, `public/styles.css` y `public/app.js`:
  - Consola interactiva para alimentar y consultar datos directamente sobre los endpoints REST con comandos y plantillas JSON predefinidas.
- **`1a1aa0c`** (`2026-11-27`) — Diseño completamente responsive para móviles y tablets (`public/index.html`, `public/styles.css`, `public/app.js`):
  - Menú lateral deslizable y adaptación visual de tablas, formularios y tarjetas para pantallas pequeñas y medianas.

### Documentación (`docs`)
- **`7697b9d`** (`2026-11-25`) — Actualización de `README.md` con guía paso a paso de clonación, instalación, endpoints REST, características y estructura del proyecto.

---

## Registro de Cambios Intercambiados por Rama (`develop` ↔ `qa` ↔ `main`)

Esta tabla registra cada promoción o intercambio de cambios entre las ramas oficiales del flujo descrito en [`CONTRIBUTING.md`](CONTRIBUTING.md). Cada vez que un Pull Request promueve cambios entre ramas, debe actualizarse esta sección antes de finalizar el merge.

| Fecha | Rama Origen | Rama Destino | PR / Tag | Tipo(alcance) / Resumen de cambios intercambiados | Cuenta GitHub (`Author` / `Merger`) | Coautores | Verificado Local / Remoto |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-11-25 al 2026-11-27 | `main` (directo inicial) | `origin/main` | `5582f57` → `1a1aa0c` | Carga inicial del proyecto, UI web completa, Centro JSON, diseño responsive y `README.md`. | `copito111` | Ninguno | En remoto atribuido a `copito111` (`unsigned`; firma SSH/GPG pendiente) |
| *Pendiente de inicializar* | `develop` | `qa` | — | Sin promociones registradas aún (rama `qa` pendiente de creación desde `main`). | `copito111` | Ninguno | — |
| *Pendiente de inicializar* | `qa` | `main` | — | Sin promociones registradas aún (rama `main` en línea base inicial). | `copito111` | Ninguno | — |

---

## Resumen de Verificación del Historial (`copito111`)

Estado verificado sobre el repositorio local (`C:\Users\ctama\Desktop\servidor`) y el remoto (`https://github.com/copito111/servidor-web-json`):

| Commit | Fecha | Mensaje | Autor Local (`git log`) | Cuenta Remota GitHub | Coautores | Firma (`Verified`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `1a1aa0c` | 2026-11-27 | `feat: diseño completamente responsive para móviles y tablets con menú lateral deslizable` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `3dec5ee` | 2026-11-25 | `feat: módulo Centro JSON (API) para alimentar y consultar datos con comandos y plantillas` | `copito111 <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `7697b9d` | 2026-11-25 | `docs: actualizar README con guía paso a paso de clonación e instalación` | `Camilo Andres Tamayo Duran <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `0700b60` | 2026-11-25 | `feat: interfaz web interactiva para alimentar y consultar servidor JSON en http://localhost:3000` | `Camilo Andres Tamayo Duran <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |
| `5582f57` | 2026-11-25 | `Initial commit: estructura base y base de datos json` | `Camilo Andres Tamayo Duran <ctamayo959@gmail.com>` | `copito111` | Ninguno | No firmado (`unsigned`) |

> **Nota de auditoría:** Todos los commits históricos pertenecen a la cuenta `copito111` en GitHub sin coautores. Para que los próximos commits, tags y releases muestren el sello criptográfico **`Verified`** en GitHub, configura la firma SSH/GPG local indicada en [`docs/COMMITS.md`](docs/COMMITS.md) y [`CONTRIBUTING.md`](CONTRIBUTING.md).
