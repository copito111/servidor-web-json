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

El servidor expone automáticamente los siguientes endpoints JSON para operaciones CRUD (GET, POST, PUT, DELETE):

| Endpoint | Descripción |
| :--- | :--- |
| `http://localhost:3000/aprendices` | Gestión de aprendices registrados |
| `http://localhost:3000/programas` | Programas de formación técnica y tecnológica |
| `http://localhost:3000/cursos` | Cursos activos y ofertados |
| `http://localhost:3000/instructores` | Registro de instructores y especialidades |
| `http://localhost:3000/matriculas` | Asignación de aprendices a cursos |
| `http://localhost:3000/calificaciones` | Registro de notas y observaciones |

---

## ✨ Características del Aplicativo Web

- **📊 Dashboard en Tiempo Real:** Métricas automáticas de aprendices, instructores, cursos y programas.
- **🧩 Arquitectura Desacoplada (`api.js` + `app.js`):** Todas las peticiones `fetch` se concentran en `public/api.js` (`ApiService`), manteniendo `public/app.js` enfocado exclusivamente en la interfaz, validaciones e integridad referencial.
- **📥 Recepción de Datos (`GET`):** Consulta dinámica de colecciones, filtros por estado y buscador en tiempo real.
- **📝 Alimentación del Servidor (`POST` / `PUT`):** Formularios con validación de campos, prevención de documentos o códigos duplicados e integridad entre colecciones directamente sobre `db.json`.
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
│   └── COMMITS.md      # Estándar de commits Conventional Commits y verificación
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
