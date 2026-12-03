# 🚀 Sistema de Gestión Académica - Servidor JSON & Web App

Aplicación web interactiva que alimenta y consume en tiempo real la base de datos `db.json` mediante una API REST local impulsada por `json-server`, con separación de capas entre presentación, lógica de interfaz (`public/app.js`) y servicio HTTP (`public/api.js`).

Repositorio oficial: [https://github.com/copito111/servidor-web-json](https://github.com/copito111/servidor-web-json)

---

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado en tu computador:
- **[Node.js](https://nodejs.org/)** (versión 18 o superior).
- **[Git](https://git-scm.com/)**.

---

## 📥 Instalación y Puesta en Marcha (Paso a Paso)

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
├── .gitignore          # Archivos excluidos del control de versiones (node_modules, package-lock.json, etc.)
├── CHANGELOG.md        # Registro histórico de cambios e intercambio entre ramas
├── CONTRIBUTING.md     # Flujo de ramas (develop, qa, main), Pull Requests y validación aislada
├── db.json             # Base de datos JSON persistente
├── docs/
│   ├── COMMITS.md      # Estándar de commits Conventional Commits y verificación
│   └── images/         # Capturas reales de ejecución simultánea (navegador y terminal)
├── package.json        # Configuración de scripts (json-server db.json) y dependencias
├── public/             # Frontend servido en http://localhost:3000/
│   ├── index.html      # Interfaz de usuario, modales y formularios
│   ├── styles.css      # Estilos modernos, diseño responsivo y temas
│   ├── api.js          # Módulo dedicado exclusivamente a peticiones HTTP (fetch)
│   └── app.js          # Lógica de interfaz, validaciones e integridad referencial
└── README.md           # Guía de instalación y documentación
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
