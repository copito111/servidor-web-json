# 🚀 Sistema de Gestión Académica - Spring Boot, PostgreSQL & Web App

Proyecto de gestión académica que integra la migración por capas de **Aprendices** y **Programas** hacia **Spring Boot 4 + Spring Data JPA + PostgreSQL (Docker Compose)** junto con el cliente web desacoplado en `front-end/`, conservando intactos los archivos originales de `json-server` (`db.json`, `package.json`, `public/`) para los demás módulos del repositorio.

Repositorio oficial: [https://github.com/copito111/servidor-web-json](https://github.com/copito111/servidor-web-json)

---

## 🏗️ Arquitectura por Capas (Migración Spring Boot + PostgreSQL)

- **Cliente Web (`front-end/`):** Reutiliza la interfaz y estilos de `public/` con separación de presentación (`front-end/index.html`, `front-end/styles.css`), lógica de interfaz (`front-end/app.js`) y capa HTTP (`front-end/api.js`) conectada mediante `fetch` y CORS hacia Spring Boot (`http://localhost:8081`).
- **Backend (`backend/`):** Organizado estrictamente en capas:
  - `model/`: entidades JPA `Programa` y `Aprendiz` con validaciones Bean Validation.
  - `repository/`: interfaces `ProgramaRepository` y `AprendizRepository` con Spring Data JPA y consulta parametrizada `@Query` (`buscarPorTexto`).
  - `service/`: reglas de negocio, normalización y validación de unicidad en `ProgramaService` y `AprendizService`.
  - `controller/`: endpoints REST (`HealthController`, `ProgramaController`, `AprendizController`) y `GlobalExceptionHandler` para códigos `200`, `201`, `400`, `404` y `500`.
  - `config/`: `CorsConfig` para habilitar el origen del cliente web (`front-end/`).
- **Base de Datos (`docker-compose.yml`):** Contenedor PostgreSQL (`postgres:16-alpine`) con volumen persistente propio (`gestion_academica_pgdata`) en el puerto `5434` para evitar conflictos con instancias locales (`5432`) o `api-productos` (`5433` / `8080`).

---

## 📋 Requisitos Previos

- **[Java JDK 27](https://www.oracle.com/java/technologies/downloads/)** (el proyecto incluye Maven Wrapper `mvnw` / `mvnw.cmd`).
- **[Docker Desktop / Docker Engine + Compose](https://www.docker.com/)**.
- **[Node.js](https://nodejs.org/)** (18+, opcional para ejecutar el servidor legacy `json-server`) o **[Python 3](https://www.python.org/)** para servir `front-end/`.
- **[Git](https://git-scm.com/)**.

---

## ⚙️ Puesta en Marcha (Spring Boot + PostgreSQL + `front-end/`)

### 1. Configurar variables de entorno (`.env`)

Crea tu archivo `.env` a partir de `.env.example` y ajusta `DB_PASSWORD` si lo deseas:

**Windows (PowerShell):**
```powershell
Copy-Item .env.example .env
```

**Linux / macOS:**
```bash
cp .env.example .env
```

Variables configuradas en `.env`:
- `DB_HOST=localhost`
- `DB_PORT=5434` *(sin conflicto con PostgreSQL local `5432` ni `api-productos` `5433`)*
- `DB_NAME=gestion_academica_db`
- `DB_USER=academica_user`
- `DB_PASSWORD=...`
- `SERVER_PORT=8081` *(sin conflicto con `api-productos` `8080` ni `json-server` `3000`)*
- `CORS_ALLOWED_ORIGINS=http://localhost:5500,http://127.0.0.1:5500,...`

### 2. Levantar PostgreSQL con Docker Compose

```powershell
docker compose up -d
docker ps
```

### 3. Ejecutar el backend Spring Boot

**Windows (PowerShell):**
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

**Linux / macOS:**
```bash
cd backend
chmod +x mvnw
./mvnw spring-boot:run
```

Verifica el estado del servicio y la base de datos en `http://localhost:8081/health`.

### 4. Abrir el cliente web (`front-end/`)

En una nueva terminal desde la raíz del repositorio, sirve la carpeta `front-end/` en el puerto `5500` (habilitado en CORS):

**Windows / Linux con Python:**
```bash
python -m http.server 5500 --directory front-end
```

*(O usando Node.js: `npx serve front-end -l 5500`).*

Luego abre tu navegador en:
👉 **[http://localhost:5500/](http://localhost:5500/)**

---

## 🌐 Endpoints de la API Spring Boot (`http://localhost:8081`)

| Método y Ruta | Descripción | Códigos HTTP |
| :--- | :--- | :--- |
| `GET /health` | Verifica estado del servicio y conectividad con PostgreSQL | `200`, `500` |
| `GET /api/aprendices` | Lista todos los aprendices ordenados por `id` | `200` |
| `GET /api/aprendices/{id}` | Consulta un aprendiz por `id` | `200`, `400`, `404` |
| `GET /api/aprendices/buscar?texto=...` | Búsqueda `@Query` por `nombres`, `apellidos` o `documento` | `200`, `400` |
| `POST /api/aprendices` | Registra un nuevo aprendiz validando campos y documento único | `201`, `400` |
| `PUT /api/aprendices/{id}` | Actualiza los datos de un aprendiz existente | `200`, `400`, `404` |
| `PATCH /api/aprendices/{id}` | Alterna el estado `Activo` / `Inactivo` de un aprendiz | `200`, `400`, `404` |
| `DELETE /api/aprendices/{id}` | Elimina un aprendiz por `id` | `200`, `404` |
| `GET /api/programas` | Lista todos los programas formativos | `200` |
| `GET /api/programas/{id}` | Consulta un programa por `id` | `200`, `400`, `404` |
| `POST /api/programas` | Crea un programa (`nivel`: `Técnico` o `Tecnólogo`) | `201`, `400` |
| `PUT /api/programas/{id}` | Actualiza un programa existente | `200`, `400`, `404` |
| `DELETE /api/programas/{id}` | Elimina un programa por `id` | `200`, `404` |

---

## 🧪 Evidencias de Migración Spring Boot + PostgreSQL (Verificación E2E)

1. **Pruebas automatizadas del backend (`cd backend; .\mvnw.cmd test`):** `7/7` pruebas de integración aprobadas (`GestionAcademicaIntegrationTests`: `/health` 200 y 500, CRUD de `Programa`, CRUD + búsqueda `@Query` por nombres/apellidos/documento de `Aprendiz`, validación 400/404, preflight CORS, carga única de `DataInitializer` y regresión de actualización desde base `v1.3.0` existente vacía), ejecutadas sin argumentos manuales y con agente ByteBuddy/Mockito configurado en `pom.xml` (`0` advertencias de agente dinámico).
2. **Verificación de los 3 casos de inicialización y actualización en bases aisladas con PostgreSQL 16 + Docker Compose:**
   - **Caso 1 (`db_caso1_nueva`, base recién creada):** primer arranque insertó `3` aprendices y `2` programas y registró `SEED_INICIAL_V1`; tras eliminar todos los registros (`DELETE`) y reiniciar Spring Boot, `GET /api/aprendices` y `GET /api/programas` devolvieron `[]` (`0` filas en PostgreSQL).
   - **Caso 2 (`db_caso2_v130_vacia`, base `v1.3.0` existente con ambas tablas vacías y sin `SEED_INICIAL_V1`):** `DatabaseSchemaStateDetector` detectó las tablas previas antes de `ddl-auto=update`; tras actualizar y reiniciar, `GET /api/aprendices` y `GET /api/programas` conservaron `0` registros y se registró `SEED_INICIAL_V1`.
   - **Caso 3 (`db_caso3_v130_con_datos`, base `v1.3.0` existente con datos previos y sin `SEED_INICIAL_V1`):** tras actualizar, conservó únicamente el aprendiz `1055667788` y el programa `990011` existentes sin añadir registros de ejemplo.
3. **Verificación E2E desde el cliente web (`http://localhost:5500` → `http://localhost:8081`):** creación y edición del aprendiz `1099887766` (`Camila Andrea Mendoza Salas`, `Bogotá D.C.`), búsqueda en vivo vía `GET /api/aprendices/buscar?texto=Mendoza+Salas` (`1` resultado) y confirmación directa en PostgreSQL con `psql`, con `0` errores de consola y `0` errores CORS.

#### Contenedor PostgreSQL activo, respuesta de `/health` y consulta `psql`
![Contenedor PostgreSQL activo, /health y registros en base](docs/images/docker-postgres-evidencia.png)

#### Verificación aislada de los 3 casos en PostgreSQL (base nueva, `v1.3.0` vacía y `v1.3.0` con datos)
![Verificación de los 3 casos en PostgreSQL](docs/images/postgres-3-casos-actualizacion.png)

#### Verificación aislada en PostgreSQL (tablas vacías tras eliminar todo y reiniciar)
![Verificación aislada en PostgreSQL con seed_control](docs/images/postgres-aislado-evidencia.png)

#### Interfaz web con listas vacías conservadas tras reiniciar Spring Boot
![Listas vacías tras reiniciar Spring Boot](docs/images/postgres-listas-vacias-tras-reinicio.png)

#### Respuesta JSON del endpoint `/health`
![Respuesta JSON de /health](docs/images/springboot-health.png)

#### Creación y edición de aprendiz desde `front-end/` (CORS + PostgreSQL)
![Operación CRUD de Aprendices en navegador](docs/images/springboot-ui-crud.png)

#### Búsqueda parametrizada (`GET /api/aprendices/buscar?texto=...`) desde la interfaz
![Búsqueda por @Query en navegador](docs/images/springboot-ui-busqueda.png)

#### Gestión de Programas conectada a PostgreSQL
![Módulo de Programas en navegador](docs/images/springboot-ui-programas.png)

---

## 📦 Empaquetado para Entrega (ZIP limpio)

Si generas un archivo `.zip` para entrega, excluye `.env`, `node_modules/`, `target/` y `backend/target/`:

```powershell
# Ejemplo en PowerShell excluyendo secretos y artefactos generados
Compress-Archive -Path backend\src, backend\pom.xml, backend\mvnw, backend\mvnw.cmd, backend\.mvn, front-end, public, docs, docker-compose.yml, .env.example, .gitignore, db.json, package.json, README.md, CHANGELOG.md, CONTRIBUTING.md -DestinationPath entrega-servidor-web-capas.zip -Force
```

---

## 📥 Modo Legacy Original (`json-server` sobre `db.json`)

Se conservan intactos `db.json`, `package.json` y `public/` para los módulos heredados (`cursos`, `instructores`, `matriculas`, `calificaciones`).

Sigue estos sencillos pasos para clonar y ejecutar el proyecto localmente:

### 1. Clonar el repositorio
Abre una terminal (PowerShell, CMD o Git Bash) y ejecuta:

```bash
git clone https://github.com/copito111/servidor-web-json.git
cd servidor-web-json
```

### 2. Instalar las dependencias
Instala los paquetes necesarios definidos en `package.json` (`json-server`):

```bash
npm install
```

### 3. Iniciar el servidor
Ejecuta el siguiente comando para levantar el servidor backend y servir la app web:

```bash
npm start
```
*(También puedes usar `npm run dev` para modo desarrollo).*

### 4. Abrir la aplicación en el navegador
Una vez iniciado el servidor, abre tu navegador web e ingresa a:

👉 **[http://localhost:3000/](http://localhost:3000/)**

---

## 🌐 Endpoints de la API REST

El servidor expone automáticamente los siguientes endpoints JSON para operaciones CRUD y actualizaciones parciales (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`):

| Endpoint | Descripción | Métodos principales |
| :--- | :--- | :--- |
| `http://localhost:3000/aprendices` | Gestión de aprendices registrados | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `http://localhost:3000/programas` | Programas de formación técnica y tecnológica | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `http://localhost:3000/cursos` | Cursos activos y ofertados | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `http://localhost:3000/instructores` | Registro de instructores y especialidades | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `http://localhost:3000/matriculas` | Asignación de aprendices a cursos | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |
| `http://localhost:3000/calificaciones` | Registro de notas y observaciones | `GET`, `POST`, `PUT`, `PATCH`, `DELETE` |

---

## ✨ Características del Aplicativo Web

- **📊 Dashboard en Tiempo Real:** Métricas automáticas de aprendices, instructores, cursos y programas.
- **🧩 Arquitectura Desacoplada (`api.js` + `app.js`):** Todas las peticiones `fetch` se concentran en `public/api.js` (`ApiService`), manteniendo `public/app.js` enfocado exclusivamente en la interfaz, validaciones e integridad referencial.
- **📥 Recepción de Datos (`GET`):** Consulta dinámica de colecciones, filtros por estado y buscador en tiempo real.
- **📝 Alimentación del Servidor (`POST` / `PUT` / Centro JSON):** Formularios con validación instantánea campo por campo en tiempo real (`input`, `paste`, `change`) e importador masivo con reglas centralizadas (`VALIDATION_RULES`, `FIELD_VALIDATORS`): documentos numéricos de `3` a `11` dígitos, teléfonos numéricos de `7` a `15` dígitos y códigos de programa numéricos de `2` a `20` dígitos preservando ceros iniciales, rechazo de campos desconocidos, tipos incorrectos, fechas futuras/incoherentes y valores de solo símbolos, prevención de duplicados, remapeo de IDs entre registros nuevos y rollback automático ante fallos parciales sobre `db.json`.
- **🔄 Cambio Rápido de Estado (`PATCH`):** Botón por fila en Aprendices para alternar entre `Activo` e `Inactivo` mediante `PATCH /aprendices/:id`.
- **🗑️ Eliminación Segura (`DELETE`):** Confirmación previa y protección de integridad referencial antes de eliminar registros en `db.json`.
- **🔔 Notificaciones con Códigos HTTP Reales:** Alertas visuales según el código devuelto por el servidor (`200 OK`, `201 Created`, `404 Not Found`, etc.).
- **🧪 Prueba Controlada `404 Not Found`:** Botón **Probar 404** en la barra superior para consultar un recurso inexistente y capturar el `404 Not Found` sin bloquear la aplicación.
- **⭐ Resaltado de Notas `< 3.0`:** Indicador visual en rojo para calificaciones inferiores a `3.0`.
- **🟢 Monitor de Estado:** Indicador en la barra superior que verifica si el servidor en el puerto `3000` está en línea.

---

## 📂 Estructura del Proyecto

```text
servidor-web-json/
├── backend/                          # API REST Spring Boot 4 (Java 27) organizada por capas
│   ├── .mvn/                         # Configuración del Maven Wrapper (wrapper/maven-wrapper.properties)
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/gestion_academica/
│   │   │   │   ├── config/           # CorsConfig
│   │   │   │   ├── controller/       # HealthController, AprendizController, ProgramaController, GlobalExceptionHandler
│   │   │   │   ├── model/            # Entidades JPA Aprendiz, Programa y SeedControl
│   │   │   │   ├── repository/       # Repositorios JPA (@Query buscarPorTexto y SeedControlRepository)
│   │   │   │   ├── service/          # AprendizService, ProgramaService, DatabaseSchemaStateDetector, DataInitializer y excepciones
│   │   │   │   └── GestionAcademicaApplication.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/                     # Pruebas de integración (@SpringBootTest + MockMvc + H2)
│   ├── target/                       # Compilados Maven (solo local; excluido en .gitignore)
│   ├── .gitattributes                # Normalización de saltos de línea para mvnw / mvnw.cmd
│   ├── mvnw                          # Maven Wrapper para Linux / macOS
│   ├── mvnw.cmd                      # Maven Wrapper para Windows
│   └── pom.xml                       # Dependencias Spring Web, Data JPA, Validation, PostgreSQL y H2 (test)
├── docs/
│   ├── images/                       # Capturas reales de ejecución (Docker/PostgreSQL, /health, UI web y json-server)
│   └── COMMITS.md                    # Estándar de commits Conventional Commits y verificación
├── front-end/                        # Cliente web migrado a Spring Boot (CORS + HTTP REST)
│   ├── api.js                        # Capa dedicada a peticiones HTTP (fetch) hacia Spring Boot
│   ├── app.js                        # Lógica de interfaz, validaciones y consumo de /api/aprendices y /api/programas
│   ├── index.html                    # Interfaz HTML de Aprendices, Programas, Resumen y Centro JSON
│   └── styles.css                    # Hojas de estilo y diseño responsivo
├── node_modules/                     # Dependencias Node.js de json-server (solo local; excluido en .gitignore)
├── public/                           # Frontend original sobre json-server (preservado)
│   ├── api.js                        # Cliente HTTP original contra localhost:3000
│   ├── app.js                        # Lógica original de los 6 módulos sobre db.json
│   ├── index.html                    # Interfaz original de los 6 módulos
│   └── styles.css                    # Estilos originales
├── .env                              # Variables de entorno locales con credenciales (solo local; excluido en .gitignore)
├── .env.example                      # Plantilla versionada de variables de entorno
├── .gitignore                        # Exclusiones: .env, node_modules/, target/, package-lock.json, temporales IDE
├── CHANGELOG.md                      # Registro histórico de versiones e intercambio entre ramas
├── CONTRIBUTING.md                   # Flujo de ramas (develop, qa, main), Pull Requests y validación aislada
├── db.json                           # Base de datos JSON original (preservada para módulos heredados)
├── docker-compose.yml                # Servicio PostgreSQL 16 con volumen persistente gestion_academica_pgdata
├── package-lock.json                 # Bloqueo local de dependencias npm (solo local; excluido en .gitignore)
├── package.json                      # Scripts legacy de json-server y metadatos de versión
└── README.md                         # Guía de instalación, despliegue y evidencias
```

---

## 🛠️ Flujo de Cambios en Local

Revisa [CONTRIBUTING.md](CONTRIBUTING.md) y [docs/COMMITS.md](docs/COMMITS.md) antes de preparar cambios sobre `develop`:

```bash
git add .
git commit -m "tipo(alcance): descripción corta"
```

---

## 🧪 Evidencias de Ejecución, Logs del Servidor y Persistencia en `db.json`

### 1. Log real de arranque del servidor (`npm start`)

```text
npm notice run servidor@1.1.0 start
npm notice run json-server db.json --static ./public -p 3000
JSON Server started on PORT :3000
Press CTRL-C to stop
Watching db.json...

Index:
http://localhost:3000/

Static files:
Serving ./public directory if it exists

Endpoints:
http://localhost:3000/programas
http://localhost:3000/aprendices
http://localhost:3000/instructores
http://localhost:3000/cursos
http://localhost:3000/matriculas
http://localhost:3000/calificaciones
```

### 2. Pruebas funcionales y verificación de persistencia en `db.json`

Ejecución verificada en la rama `develop` contra el servidor en `http://localhost:3000/` (`GET`, `POST`, `PATCH`, `DELETE`, validación en vivo de documentos duplicados, validaciones del módulo Centro JSON y captura controlada de `404 Not Found`):

```text
[GET] /aprendices,.. -> 200 OK (aprendices=3, programas=2, cursos=3, instructores=2, matriculas=4, calificaciones=3)
[POST] /aprendices -> 201 Created (id=CYoa59cH264, documento=1077665544)
[DB.JSON] Persistencia POST verificada: total aprendices=4
[VALIDACION DUPLICADO EN VIVO] Bloqueado correctamente: "Documento duplicado: ya existe el aprendiz Laura Sofia Mendez Rojas con documento 1077665544."
[PATCH] /aprendices/CYoa59cH264 { estado: "Inactivo" } -> 200 OK (persistido en db.json)
[PATCH] /aprendices/CYoa59cH264 { estado: "Activo" } -> 200 OK (persistido en db.json)
[CENTRO JSON] Coleccion invalida bloqueada: "Colección no válida "usuarios". Permitidas: programas, aprendices, instructores, cursos, matriculas, calificaciones."
[CENTRO JSON] Duplicado en lote masivo bloqueado: "Validación masiva: Registro #2 (aprendices): Documento duplicado: ya existe el aprendiz Uno Lote con documento 1055443322."
[CENTRO JSON] Relacion invalida bloqueada: "Validación masiva: Registro #1 (matriculas): No se puede matricular a Andrés Felipe Rodríguez Díaz porque su estado es Inactivo."
[CENTRO JSON] Campo fuera de rango bloqueado: "Validación masiva: Registro #1 (calificaciones): La nota debe estar entre 0.0 y 5.0."
[CENTRO JSON] Importacion valida -> 201 Created — Se alimentaron 1 registro(s) a db.json (id=joMsv2lg5eg)
[404] 404 Not Found — Prueba controlada capturada (/aprendices/id-inexistente-404). La aplicación sigue operativa.
[DELETE] /aprendices/CYoa59cH264 y /aprendices/joMsv2lg5eg -> 200 OK (db.json restaurado a 3 aprendices)
```

- **Validación en tiempo real contra servidor:** antes de registrar o importar, el cliente consulta los datos vigentes en `db.json` (`syncStateFromServer()`) y valida el lote completo en memoria (`validateImportBatch()`), evitando duplicidades incluso cuando se envían múltiples registros en una misma importación masiva.
- **Integridad de IDs, esquema estricto y rollback:** en importaciones `root`, las colecciones se procesan en orden topológico (`IMPORT_ORDER`), se rechazan campos desconocidos o tipos incorrectos (`COLLECTION_SCHEMAS`), se remapean las claves foráneas hacia los IDs reales generados por `json-server` (`remapOperationForeignKeys`) y ante un fallo a mitad de lote se ejecuta un rollback compensatorio automático (`rollbackCreatedRecords`).
- **Persistencia confirmada:** cada `POST`, `PATCH` y `DELETE` se verificó directamente leyendo el archivo `db.json` en disco tras la respuesta HTTP del servidor.

### 3. Pruebas de remapeo de IDs, rollback ante fallos parciales y validación de esquema

```text
PASS 1: Unknown fields, wrong types, invalid calendar date & enum rejected cleanly
PASS 2: Out-of-order root batch created & remapped IDs cleanly (inst=s3lmLrXzISc, ap=OAfg6VoJq7I, cur=obNM0kgpup4, mat=9ar0hCcZQ7U, cal=rVrPgcnLVtI)
PASS 3: Mid-batch partial failure triggered automatic rollback (2/2 reverted, db.json 100% clean)
```

### 4. Pruebas E2E en navegador y entorno aislado sobre los 6 módulos (validación instantánea e integridad)

Ejecución verificada en entorno aislado (`puerto 3105`) con Microsoft Edge automatizado (`input` / `change`) usando datos ficticios completos en los 6 formularios y Centro JSON:

```text
PASS 1 (Aprendices): instant field validation & persistence (id=xXxFA9ZVwew)
PASS 2 (Programas): instant field validation & persistence (id=5JVI_jx9uVU)
PASS 3 (Instructores): instant field validation & persistence (id=yhxVL0VKQJg)
PASS 4 (Cursos): instant field validation & persistence (id=VToXe7nkQwQ)
PASS 5 (Matriculas): instant field validation & persistence (id=iLvcZGS7KwM)
PASS 6 (Calificaciones): instant validation, persistence (id=B1qinAo5yow) & duplicate block (Form + Centro JSON)
PASS 7 (Integridad y Persistencia): Parent deletes blocked, reverse deletes 200 OK & isolated db.json restored
```

Validación estricta solo numérica con preservación de ceros iniciales y auditoría de compatibilidad de `db.json` (entorno aislado, `puerto 3106`):

```text
PASS 2 (Aprendiz numeric + leading zeros): id=5LqCUjZE_mY, doc="007", tel="03001234567"
PASS 3 (Instructor numeric + leading zeros): id=LP_C93MM-a4, doc="00123456789"
PASS 4 (Programa numeric code + leading zeros): id=jdvmhixHeGk, codigo="000228106"
PASS 5 (Centro JSON leading zeros + rejections): prog="01", inst="099", ap="008811", tel="00573001234"
PASS 6: Cleanup complete & original db.json untouched
```

- **Compatibilidad de registros existentes (`db.json` sin modificaciones automáticas):** `aprendices` (3/3), `instructores` (2/2), `cursos` (3/3), `calificaciones` (3/3) y matrículas vigentes (`1`–`3`) cumplen las reglas vigentes; los programas iniciales `"ADSO"` y `"DSI"` conservan su código heredado sin alteración automática en `db.json` (se solicita código numérico al editarlos) y la matrícula `#4` permanece como registro histórico `Retirado` sobre un aprendiz `Inactivo`.

### 5. Capturas reales del aplicativo en navegador y terminal del servidor

#### Terminal del servidor (`npm start` con `db.json` en puerto `3000` y peticiones en vivo)
![Terminal del servidor JSON Server funcionando](docs/images/servidor-terminal.png)

#### Aplicativo web en Microsoft Edge (`http://localhost:3000/` — Centro JSON y notificaciones `200 OK`)
![Aplicativo web Centro JSON en navegador](docs/images/app-navegador.png)

#### Gestión de Aprendices con cambio de estado `PATCH` (`200 OK`)
![Gestión de Aprendices y PATCH en navegador](docs/images/app-aprendices-patch.png)

#### Prueba controlada de error `404 Not Found` en el navegador
![Prueba controlada 404 Not Found en navegador](docs/images/app-prueba-404.png)
