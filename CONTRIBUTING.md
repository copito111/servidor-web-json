# Guía de Contribución, Flujo de Ramas y Pull Requests (`CONTRIBUTING.md`)

Este documento establece las normas obligatorias para gestionar ramas, Pull Requests (PR), releases y control de cambios en **Sistema de Gestión Académica - Servidor JSON & Web App** (`https://github.com/copito111/servidor-web-json`).

> **Regla absoluta de autoría y verificación:**
> 1. **Cero coautores:** No se deben añadir coautores (`Co-Authored-By`) en commits, merges de Pull Requests, notas de release ni en la documentación.
> 2. **Cuenta única verificada (`copito111`):** Todos los commits, Pull Requests y releases deben ejecutarse, firmarse y verificarse exclusivamente bajo la cuenta de GitHub **`copito111`**, tanto en el equipo local como en el repositorio remoto.

---

## 1. Estándar de Commits

Todo commit realizado en cualquiera de las ramas debe cumplir estrictamente con [`docs/COMMITS.md`](docs/COMMITS.md):

```text
tipo(alcance): descripción corta
```

Ejemplos:
- `feat(auth): add login form`
- `fix(api): handle null token`
- `feat(aprendices): agregar filtro por documento en tabla`
- `docs(changelog): registrar promoción de develop a qa`

---

## 2. Flujo de Ramas (`main`, `qa`, `develop`)

El repositorio maneja tres ramas permanentes y ramas temporales de trabajo:

### 2.1. Rol de cada rama

| Rama | Propósito | Estado / Estabilidad | Quién puede recibir cambios |
| :--- | :--- | :--- | :--- |
| `main` | Producción y releases oficiales etiquetados (`vX.Y.Z`). | Siempre estable y desplegable. | Únicamente vía Pull Request desde `qa` o `hotfix/*`. |
| `qa` | Validación funcional, pruebas integrales en **entorno aislado** y control de calidad previo a sincronizar hacia `develop` o promover a `main`. | Candidata a release (`RC`). | Únicamente vía Pull Request desde `develop` (o retroalimentación de `hotfix/*`). |
| `develop` | Integración continua de nuevas funcionalidades, mejoras y correcciones. | En desarrollo activo. | Vía Pull Request desde ramas `feat/*`, `fix/*`, `docs/*`, `refactor/*`, o sincronización validada desde `qa`. |

### 2.2. Ramas temporales permitidas

Deben crearse siempre con el prefijo correspondiente al tipo de trabajo:

- `feat/<alcance>-<descripcion>` (nace de `develop`, vuelve a `develop`)
- `fix/<alcance>-<descripcion>` (nace de `develop`, vuelve a `develop`)
- `docs/<descripcion>` (nace de `develop`, vuelve a `develop`)
- `hotfix/<alcance>-<descripcion>` (nace de `main` solo para fallos críticos en producción; se fusiona en `main` y se sincroniza hacia `qa` y `develop`)

### 2.3. Diagrama de flujo e intercambio entre ramas

```text
  feat/* / fix/* / docs/*
            │
            ▼  (PR revisado y verificado por copito111)
         develop  ──► [Registrar en CHANGELOG.md: develop]
            │ ▲
            │ │  (Sincronización qa → develop SOLO tras validar en entorno aislado)
            ▼ │
           qa     ──► [Validación OBLIGATORIA en entorno aislado + CHANGELOG.md]
            │
            ▼  (PR de lanzamiento + tag/release verificado)
          main    ──► [Producción + Release vX.Y.Z + registro en CHANGELOG.md: qa → main]
```

### 2.4. Validación Obligatoria en Entorno Aislado (Rama `qa`)

Antes de que la rama `qa` pase o devuelva cambios hacia `develop` (por ejemplo, ajustes, correcciones de pruebas o sincronización de línea base) —y antes de promover hacia `main`—, el aplicativo debe validarse **siempre en un entorno aislado**, nunca únicamente sobre el directorio de trabajo habitual:

1. **Crear un entorno aislado limpio:** usar un `git worktree` independiente, un clon limpio de `qa` o un contenedor/carpeta temporal dedicada sin `node_modules` ni datos previos contaminados.
   ```bash
   git worktree add ../servidor-qa-aislado qa
   cd ../servidor-qa-aislado
   ```
2. **Instalar dependencias desde cero:** ejecutar `npm ci` (o `npm install`) dentro del entorno aislado.
3. **Aislar datos y puerto:** verificar que `message.json` parte de un estado controlado y arrancar el servidor (`npm start` o `npx json-server message.json --static ./public -p 3100`) en un entorno sin procesos previos en conflicto.
4. **Ejecutar la batería de validación funcional completa:**
   - Comprobar carga de la interfaz web, diseño responsive y estado del servidor.
   - Probar operaciones CRUD (`GET`, `POST`, `PUT`, `DELETE`) sobre todas las colecciones (`programas`, `aprendices`, `instructores`, `cursos`, `matriculas`, `calificaciones`) y el módulo **Centro JSON**.
   - Verificar ausencia de errores en la consola del navegador y en la salida del servidor.
5. **Limpiar el entorno aislado tras concluir:**
   ```bash
   cd ../servidor-web-json
   git worktree remove ../servidor-qa-aislado
   ```

> **Regla de bloqueo:** Si la validación en entorno aislado falla o no se ha ejecutado en `qa`, queda prohibido pasar cambios de `qa` a `develop` o de `qa` a `main`.

### 2.5. Inicialización de `develop` y `qa` (si aún no existen)

Si en el entorno local o remoto solo existe `main`, crea y sincroniza las ramas base desde `main` con la cuenta `copito111`:

```bash
git checkout main
git pull origin main

git checkout -b develop
git push -u origin develop

git checkout -b qa
git push -u origin qa

git checkout develop
```

---

## 3. Registro de Cambios Intercambiados por Cada Rama

Cada transición entre ramas debe quedar trazada en [`CHANGELOG.md`](CHANGELOG.md) para saber exactamente qué cambios se intercambiaron en cada etapa:

1. **De rama temporal (`feat/*`, `fix/*`) hacia `develop`:**
   - Agregar las entradas correspondientes en la sección `[Unreleased]` de `CHANGELOG.md` usando el `tipo(alcance)` del cambio.
2. **De `develop` hacia `qa`:**
   - El Pull Request debe listar los commits/PRs incluidos desde el último corte a `qa`.
   - Actualizar la tabla **"Registro de Cambios Intercambiados por Rama"** en `CHANGELOG.md` con la fila `develop` → `qa`, fecha, resumen, número de PR y verificación de `copito111`.
3. **Validación en `qa` y paso hacia `develop` (`qa` → `develop`):**
   - Antes de pasar o sincronizar cualquier cambio desde `qa` hacia `develop`, debe haberse ejecutado y aprobado **siempre** la validación del aplicativo en entorno aislado (sección `2.4`).
   - Registrar en `CHANGELOG.md` el intercambio `qa` → `develop` indicando el resultado de la validación en entorno aislado.
4. **De `qa` hacia `main`:**
   - Solo se promueve cuando todas las pruebas en entorno aislado en `qa` pasan sin errores.
   - Mover los cambios validados de `[Unreleased]` a la nueva versión semántica `[X.Y.Z]` en `CHANGELOG.md`.
   - Registrar la fila `qa` → `main` en la tabla de intercambio de ramas con el tag/release generado.
5. **Si ocurre un `hotfix/*` desde `main`:**
   - Tras fusionar el `hotfix/*` en `main` y emitir el release de parche (`vX.Y.Z+1`), abrir PRs de sincronización hacia `qa` (validando en entorno aislado) y luego hacia `develop`, registrando ambos intercambios en `CHANGELOG.md`.

---

## 4. Cómo Trabajar los Pull Requests (PR)

### 4.1. Ciclo de vida de un Pull Request

1. **Preparar la rama:** asegurar que la rama origen esté actualizada contra la rama destino (`git pull --rebase origin <rama-destino>`).
2. **Validar commits y autoría:** confirmar que todos los commits cumplen `tipo(alcance): descripción corta`, están firmados por `copito111` y no tienen `Co-Authored-By`.
3. **Actualizar `CHANGELOG.md`:** documentar los cambios agregados o intercambiados entre ramas.
4. **Crear el Pull Request en GitHub (`copito111/servidor-web-json`):**
   - **Título del PR:** debe usar el formato `tipo(alcance): descripción corta` (por ejemplo, `release(qa): promover cambios de develop a qa` o `feat(aprendices): agregar búsqueda por estado`).
   - **Base ← Compare:**
     - Desarrollo: `develop` ← `feat/...` (o `develop` ← `qa` únicamente tras validar `qa` en entorno aislado)
     - Pruebas: `qa` ← `develop`
     - Producción: `main` ← `qa`
5. **Probar antes de aprobar:**
   - En ramas de desarrollo (`feat/*`, `fix/*` → `develop`), ejecutar `npm start` y verificar que `http://localhost:3000/` carga sin errores en consola ni fallos en los endpoints de `message.json`.
   - En la rama `qa` (antes de pasar cambios a `develop` o promover a `main`), ejecutar **siempre** la validación completa del aplicativo en **entorno aislado** descrita en la sección `2.4`.
6. **Fusionar (Merge) sin coautores:**
   - Usar **Create a merge commit** (recomendado entre `develop` → `qa` y `qa` → `main` para conservar trazabilidad) o **Squash and merge** (para `feat/*` → `develop`), eliminando cualquier línea `Co-Authored-By:` del mensaje de merge antes de confirmar.
7. **Limpiar rama temporal:** eliminar la rama `feat/*` o `fix/*` tanto en local como en `origin` tras completar el merge.

### 4.2. Plantilla de descripción para Pull Requests

```markdown
## Descripción del cambio
- Resumen claro de lo que se implementa, corrige o promueve.

## Flujo de ramas
- Rama origen: `<feat/... | develop | qa>`
- Rama destino: `<develop | qa | main>`

## Cambios registrados en CHANGELOG.md
- [ ] Entrada actualizada en `[Unreleased]` o versión `[X.Y.Z]`
- [ ] Fila registrada en la tabla de intercambio entre ramas (`CHANGELOG.md`)

## Verificación de autoría y pruebas (`copito111`)
- [ ] Todos los commits siguen `tipo(alcance): descripción corta` (`docs/COMMITS.md`)
- [ ] Sin coautores (`Co-Authored-By` ausente en commits y descripción del merge)
- [ ] Commits verificados localmente y en GitHub bajo la cuenta `copito111`
- [ ] Aplicación probada en `http://localhost:3000/` con `npm start`
- [ ] Si involucra la rama `qa` (antes de pasar a `develop` o promover a `main`): aplicativo validado **siempre en entorno aislado** (instalación limpia, puerto/datos aislados y pruebas CRUD completas)
```

---

## 5. Verificación de Commits, Releases y Pull Requests (`copito111` Local y Remoto)

Antes de cerrar cualquier ciclo hacia `qa` o `main`, ejecuta esta lista de comprobación para garantizar que **todo cambio** esté verificado bajo la cuenta **`copito111`** en local y en remoto:

### 5.1. Verificación en el equipo local

```bash
# 1. Confirmar configuración local de identidad y firma
git config --local user.name
git config --local user.email
git config --local commit.gpgsign

# 2. Confirmar que el remoto origin pertenece a copito111
git remote -v

# 3. Revisar autoría, firma y ausencia de coautores en el historial de la rama actual
git log -n 20 --format="%h | %an <%ae> | %cn <%ce> | Sig:%G? | %s"
git log --grep="Co-Authored-By" --all --oneline

# 4. Revisar tags locales firmados
git tag -v <tag-version>
```

Criterios esperados localmente:
- `user.name` = `copito111`
- `user.email` = correo verificado en GitHub para `copito111` (`ctamayo959@gmail.com`)
- `remote.origin.url` = `https://github.com/copito111/servidor-web-json.git`
- `Sig:G` en todos los commits y tags nuevos (tras configurar clave SSH o GPG de firma)
- `0` coincidencias al buscar `Co-Authored-By`

### 5.2. Verificación remota en GitHub (`copito111/servidor-web-json`)

1. **Commits:** En `https://github.com/copito111/servidor-web-json/commits`, todos los commits deben aparecer vinculados al perfil **`copito111`**, con insignia **`Verified`** y sin coautores.
2. **Pull Requests:** En `https://github.com/copito111/servidor-web-json/pulls`, cada PR abierto, revisado y fusionado debe registrar a **`copito111`** como autor y responsable del merge, respetando el orden `develop` → `qa` → `main`.
3. **Releases y Tags:** Todo release publicado desde `main` debe crearse con un tag firmado (`git tag -s vX.Y.Z -m "release(main): vX.Y.Z"`), publicado únicamente por **`copito111`** en `https://github.com/copito111/servidor-web-json/releases` y respaldado por su sección correspondiente en `CHANGELOG.md`.
