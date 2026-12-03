# Guía y Estándar de Commits (`COMMITS.md`)

Este documento define las reglas obligatorias para redactar, estructurar, firmar y verificar los commits del proyecto **Sistema de Gestión Académica - Servidor JSON & Web App** (`https://github.com/copito111/servidor-web-json`).

> **Política de autoría única:** En este repositorio **NO se permiten coautores** (`Co-Authored-By`). Todo cambio registrado debe pertenecer y verificarse exclusivamente bajo la cuenta de GitHub **`copito111`**, tanto en el entorno local como en el repositorio remoto.

---

## 1. Formato Base de los Commits

Todos los commits del aplicativo deben seguir la convención **Conventional Commits** con el siguiente formato base:

```text
tipo(alcance): descripción corta
```

Si el commit requiere contexto adicional, puede incluir un cuerpo y/o pie opcionales:

```text
tipo(alcance): descripción corta

[cuerpo opcional: explicación breve del qué y por qué del cambio]

[pie opcional: referencias de issues o BREAKING CHANGE]
```

### Ejemplos válidos

- `feat(auth): add login form`
- `fix(api): handle null token`
- `feat(centro-json): agregar plantilla de consulta para matriculas`
- `feat(aprendices): alternar estado activo e inactivo mediante PATCH`
- `fix(db): validar campos obligatorios antes de guardar en db.json`
- `style(responsive): ajustar menú lateral deslizable en pantallas móviles`
- `docs(changelog): registrar cambios promovidos de develop a qa`

---

## 2. Tipos Permitidos (`tipo`)

| Tipo | Uso | Impacto en `CHANGELOG.md` |
| :--- | :--- | :--- |
| `feat` | Nueva funcionalidad para el usuario o endpoint de la API. | Agregado (`Added`) |
| `fix` | Corrección de errores o fallos de comportamiento. | Corregido (`Fixed`) |
| `docs` | Cambios exclusivos en documentación (`README.md`, `docs/`, `CHANGELOG.md`, `CONTRIBUTING.md`). | Documentación (`Docs`) |
| `style` | Cambios visuales/CSS o de formato que no alteran la lógica funcional. | Cambiado (`Changed`) |
| `refactor` | Reestructuración interna de código sin agregar funcionalidad ni corregir fallos. | Cambiado (`Changed`) |
| `perf` | Mejoras de rendimiento en consultas, carga o interfaz. | Cambiado (`Changed`) |
| `test` | Incorporación o actualización de pruebas automatizadas o manuales documentadas. | Pruebas (`Tests`) |
| `build` | Cambios en dependencias (`package.json`, `package-lock.json`) o scripts de arranque. | Mantenimiento |
| `ci` | Ajustes en flujos de integración continua o automatización de GitHub. | Mantenimiento |
| `chore` | Tareas rutinarias de mantenimiento que no modifican código de aplicación. | Mantenimiento |
| `revert` | Reversión de un commit anterior (debe indicar el hash revertido en el cuerpo). | Revertido (`Removed`) |

---

## 3. Alcances del Aplicativo (`alcance`)

El `alcance` indica el módulo o capa afectada. Debe escribirse en minúsculas y sin espacios:

- **Backend y datos:** `api`, `db`, `server`, `config`
- **Frontend general:** `ui`, `dashboard`, `responsive`, `centro-json`, `notifications`
- **Módulos académicos:** `programas`, `aprendices`, `instructores`, `cursos`, `matriculas`, `calificaciones`, `auth`
- **Documentación y flujo:** `docs`, `changelog`, `contributing`, `release`, `git`

> Si un cambio afecta de forma transversal a toda la aplicación y no encaja en un único módulo, se puede usar `app` o `core` (por ejemplo: `refactor(core): unificar manejo de errores fetch`).

---

## 4. Reglas de Redacción de la Descripción Corta

1. **Longitud máxima:** 72 caracteres en la primera línea.
2. **Modo verbal:** usar infinitivo o imperativo claro (ej. `agregar`, `corregir`, `actualizar`, `add`, `handle`).
3. **Minúsculas:** iniciar la descripción en minúscula después de `tipo(alcance): `.
4. **Sin punto final:** no terminar el encabezado con `.`.
5. **Un propósito por commit:** evitar mezclar funcionalidades no relacionadas en un mismo commit.
6. **Cambios incompatibles (Breaking Changes):** añadir `!` antes de `:` (ej. `feat(api)!: cambiar estructura de respuesta en /matriculas`) y detallar `BREAKING CHANGE:` en el pie.

---

## 5. Política Estricta: Cero Coautores

Queda **estrictamente prohibido** incluir líneas de coautoría en cualquier mensaje de commit, merge de Pull Request, squash o documentación del repositorio:

- **Prohibido:** `Co-Authored-By: ...`
- **Prohibido:** agregar colaboradores externos, cuentas secundarias o asistentes automatizados como coautores en el historial de Git.

Antes de realizar `git push`, se debe comprobar que ningún commit nuevo contenga metadatos de coautores:

```bash
git log -n 5 --format="%H%n%B"
```

---

## 6. Verificación de Autoría y Firma (`copito111` — Local y Remoto)

Todo commit realizado en el aplicativo debe quedar atribuido y verificado a la cuenta de GitHub **`copito111`** tanto en el equipo local como en `origin` (`https://github.com/copito111/servidor-web-json.git`).

### 6.1. Configuración Local Obligatoria

Ejecuta en la raíz del proyecto para fijar la identidad local del repositorio:

```bash
git config --local user.name "copito111"
git config --local user.email "ctamayo959@gmail.com"
```

> El correo configurado localmente debe coincidir exactamente con el correo verificado en la cuenta de GitHub `copito111`.

### 6.2. Firma Criptográfica para Etiqueta `Verified` en GitHub

Para que GitHub muestre la insignia **`Verified`** en cada commit remoto (y `git log --show-signature` muestre firma válida localmente), se recomienda habilitar firma SSH con una clave registrada en GitHub (`Settings > SSH and GPG keys > Signing Keys` de `copito111`):

```bash
# Generar clave SSH de firma (si aún no existe)
ssh-keygen -t ed25519 -C "ctamayo959@gmail.com"

# Configurar firma SSH local en el repositorio
git config --local gpg.format ssh
git config --local user.signingkey "$env:USERPROFILE\.ssh\id_ed25519.pub"
git config --local commit.gpgsign true
git config --local tag.gpgsign true
```

### 6.3. Comandos de Verificación (Local y Remoto)

```bash
# 1. Verificar identidad local del repositorio
git config --local --list

# 2. Verificar autor, committer, firma y ausencia de Co-Authored-By en commits locales
git log --format="%h | Autor: %an <%ae> | Committer: %cn <%ce> | Firma: %G? | %s"

# 3. Verificar que el remoto apunta al repositorio oficial de copito111
git remote -v

# 4. Verificar sincronización entre rama local y origin
git status -sb
```

En GitHub (`https://github.com/copito111/servidor-web-json/commits`), cada commit debe mostrar:
- **Autor y Committer:** `copito111`
- **Estado de verificación:** `Verified` (una vez configurada la clave SSH/GPG de firma)
- **Coautores:** ninguno
