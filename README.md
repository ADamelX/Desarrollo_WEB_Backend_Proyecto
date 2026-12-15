# VitaHabits

**Autor:** Massiel Damaris Aquise Guarachi
**Materia:** Desarrollo WEB Backend
**Docente:** Jhonny Felipez Andrade

## 1. DescripciÃ³n del proyecto

VitaHabits es una aplicaciÃ³n web de salud y bienestar que permite a los usuarios crear y mantener hÃ¡bitos saludables, controlar sus medicamentos y vitaminas, y realizar un seguimiento de su progreso mediante estadÃ­sticas, rachas y logros.

La aplicaciÃ³n cuenta con autenticaciÃ³n de usuarios, recuperaciÃ³n de contraseÃ±as por correo electrÃ³nico y una interfaz adaptable a dispositivos mÃ³viles.

## 2. TecnologÃ­as utilizadas

| Ãrea | TecnologÃ­as |
|---|---|
| Frontend | React 19, React Router, Axios, Recharts |
| Backend | NestJS 12, TypeORM, Node.js |
| Base de datos | MySQL 8.4 |
| AutenticaciÃ³n | JWT, bcryptjs, CAPTCHA |
| Validaciones | class-validator, class-transformer |
| Correo electrÃ³nico | API de Brevo |
| Reportes | PDFKit |
| DocumentaciÃ³n API | Swagger |
| Contenedores | Docker, Docker Compose |
| OrquestaciÃ³n | Kubernetes |

## 3. Estructura del repositorio

```text
habitos/
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ src/
â”‚   â”‚   â”œâ”€â”€ auth/
â”‚   â”‚   â”œâ”€â”€ correo/
â”‚   â”‚   â”œâ”€â”€ habitos/
â”‚   â”‚   â”œâ”€â”€ logs/
â”‚   â”‚   â”œâ”€â”€ medicamentos/
â”‚   â”‚   â”œâ”€â”€ reportes/
â”‚   â”‚   â”œâ”€â”€ usuarios/
â”‚   â”‚   â””â”€â”€ main.ts
â”‚   â”œâ”€â”€ database/
â”‚   â”‚   â””â”€â”€ schema.sql
â”‚   â””â”€â”€ Dockerfile
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ src/
â”‚   â””â”€â”€ Dockerfile
â”œâ”€â”€ k8s/
â”‚   â”œâ”€â”€ 1-config.yaml
â”‚   â”œâ”€â”€ 2-mysql.yaml
â”‚   â”œâ”€â”€ 3-backend.yaml
â”‚   â””â”€â”€ 4-frontend.yaml
â”œâ”€â”€ docker-compose.yml
â”œâ”€â”€ .env.example
â””â”€â”€ README.md
```

## 4. Funcionalidades principales

| MÃ³dulo | DescripciÃ³n |
|---|---|
| Usuarios | Registro, consulta, actualizaciÃ³n y eliminaciÃ³n lÃ³gica de usuarios. Las contraseÃ±as se almacenan cifradas mediante bcrypt. |
| AutenticaciÃ³n | Inicio y cierre de sesiÃ³n mediante JWT, CAPTCHA, permisos por rol y control de intentos fallidos. |
| RecuperaciÃ³n de contraseÃ±a | Solicitud de recuperaciÃ³n mediante correo electrÃ³nico, con token de un solo uso y vencimiento de 15 minutos. |
| Correo electrÃ³nico | EnvÃ­o de mensajes de recuperaciÃ³n mediante la API de Brevo. |
| HÃ¡bitos | CreaciÃ³n, consulta, actualizaciÃ³n y eliminaciÃ³n lÃ³gica de hÃ¡bitos, con registro de cumplimiento y rachas. |
| Medicamentos | Registro de medicamentos, tratamientos y tomas individuales. |
| Logs | Registro de accesos, salidas, IP, navegador y fecha. |
| Reportes | GeneraciÃ³n de reportes PDF y estadÃ­sticas para visualizar el progreso. |

## 5. Requisitos del proyecto

| Requisito | ImplementaciÃ³n |
|---|---|
| Interfaz web | React |
| Backend | NestJS |
| Base de datos | MySQL |
| Operaciones CRUD | Usuarios, hÃ¡bitos y medicamentos |
| EliminaciÃ³n lÃ³gica | Registros marcados como inactivos |
| Validaciones | DTO y class-validator |
| Seguridad de contraseÃ±as | bcryptjs |
| Inicio de sesiÃ³n | JWT y CAPTCHA |
| Control de intentos | Bloqueo temporal despuÃ©s de intentos fallidos |
| RecuperaciÃ³n de contraseÃ±a | Token temporal enviado por Brevo |
| Registro de accesos | MÃ³dulo de logs |
| Reportes | GeneraciÃ³n de PDF |
| EstadÃ­sticas | GrÃ¡ficos con Recharts |
| DiseÃ±o adaptable | Interfaz responsiva y menÃº hamburguesa |
| DocumentaciÃ³n API | Swagger |
| Contenedores | Docker |
| Despliegue | Kubernetes |

## 6. InstalaciÃ³n y ejecuciÃ³n local

### Requisitos previos

- Node.js y npm.
- MySQL 8.4 o compatible.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/ADamelX/Desarrollo_WEB_Backend_Proyecto.git
cd Desarrollo_WEB_Backend_Proyecto
```

### Configurar variables de entorno

En la raÃ­z del proyecto, crear un archivo `.env` tomando como referencia `.env.example`.

```bash
```

Completar los valores necesarios:

```env
MYSQL_ROOT_PASSWORD=CAMBIAR_POR_UNA_CLAVE_SEGURA
DB_NAME=vitahabits
DB_USER=vitahabits_app
DB_PASSWORD=CAMBIAR_POR_UNA_CLAVE_SEGURA
JWT_SECRET=GENERAR_UNA_CLAVE_ALEATORIA_DE_AL_MENOS_32_CARACTERES
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:3001
BREVO_API_KEY=
MAIL_FROM=
```

Las claves son ejemplos: cada instalaciÃ³n debe utilizar sus propias credenciales. El archivo `.env` no debe subirse al repositorio.

### Ejecutar el backend

```bash
cd backend
npm install
npm run start:dev
```

La API estarÃ¡ disponible en:

`http://localhost:3001`

La documentaciÃ³n Swagger estarÃ¡ disponible en:

`http://localhost:3001/docs`

### Ejecutar el frontend

En otra terminal:

```bash
cd frontend
npm install
npm start
```

La aplicaciÃ³n estarÃ¡ disponible en:

`http://localhost:3000`

**Base de datos:** antes de iniciar el backend, debe estar creada la base de datos `vitahabits` y deben haberse aplicado las tablas definidas en `backend/database/schema.sql`.

## 7. EjecuciÃ³n con Docker Compose

Con Docker Desktop instalado y el archivo `.env` configurado en la raÃ­z:

```bash
docker compose up --build
```

Este comando construye e inicia:

- MySQL 8.4.
- Backend NestJS.
- Frontend React servido mediante su contenedor.

La aplicaciÃ³n estarÃ¡ disponible en:

`http://localhost:3000`

La API estarÃ¡ disponible en:

`http://localhost:3001`

Para detener los servicios:

```bash
docker compose down
```

Los datos de MySQL se conservan en el volumen `datos_mysql`.

## 8. Despliegue con Kubernetes

El proyecto incluye manifiestos para desplegar MySQL, backend y frontend.

El despliegue de referencia utiliza Kubernetes en Docker Desktop y las imÃ¡genes locales:

- `vitahabits-backend:1.0`
- `vitahabits-frontend:1.0`

### Requisitos previos

- Docker Desktop con Kubernetes habilitado.
- kubectl instalado y configurado.
- ImÃ¡genes Docker construidas.

### Construir las imÃ¡genes

Con las variables de entorno configuradas:

```bash
docker compose build
```

### Crear los recursos de configuraciÃ³n

Primero aplicar el ConfigMap principal:

```bash
kubectl apply -f k8s/1-config.yaml
```

Crear el ConfigMap con el esquema de la base de datos:

```bash
kubectl create configmap mysql-esquema --from-file=schema.sql=backend/database/schema.sql
```

Crear el Secret de Kubernetes con las credenciales necesarias:

```bash
kubectl create secret generic vitahabits-secreto --from-literal=MYSQL_ROOT_PASSWORD=TU_CLAVE_ROOT --from-literal=DB_PASSWORD=TU_CLAVE_DB --from-literal=JWT_SECRET=TU_CLAVE_JWT --from-literal=BREVO_API_KEY=TU_API_KEY --from-literal=MAIL_FROM=TU_CORREO_VERIFICADO
```

Los valores anteriores son marcadores de posiciÃ³n. Deben reemplazarse por credenciales propias y no deben guardarse en archivos versionados ni compartirse pÃºblicamente.

### Aplicar los manifiestos

```bash
kubectl apply -f k8s/2-mysql.yaml
kubectl apply -f k8s/3-backend.yaml
kubectl apply -f k8s/4-frontend.yaml
```

### Comprobar el despliegue

```bash
kubectl get pods
kubectl get services
```

Para consultar los registros del backend:

```bash
kubectl logs deployment/backend
```

Con los servicios configurados, el frontend se puede abrir en:

`http://localhost:3000`

**Importante:** los manifiestos utilizan imÃ¡genes locales mediante `imagePullPolicy: Never`. Para desplegar en otro equipo o clÃºster serÃ¡ necesario construir o publicar las imÃ¡genes y adaptar esa configuraciÃ³n.

## 9. Variables de entorno

| Variable | Uso |
|---|---|
| `MYSQL_ROOT_PASSWORD` | ContraseÃ±a del usuario administrador de MySQL. |
| `DB_HOST` | DirecciÃ³n del servidor MySQL. |
| `DB_PORT` | Puerto de MySQL. |
| `DB_NAME` | Nombre de la base de datos. |
| `DB_USER` | Usuario de la aplicaciÃ³n en MySQL. |
| `DB_PASSWORD` | ContraseÃ±a del usuario de la aplicaciÃ³n. |
| `JWT_SECRET` | Clave utilizada para firmar los tokens JWT. Debe tener al menos 32 caracteres. |
| `FRONTEND_URL` | DirecciÃ³n del frontend. |
| `API_URL` | DirecciÃ³n de la API utilizada al construir el frontend. |
| `BREVO_API_KEY` | Clave de acceso a la API de Brevo. |
| `MAIL_FROM` | DirecciÃ³n de correo verificada utilizada como remitente. |

Las credenciales y claves privadas deben almacenarse en variables de entorno o Secrets de Kubernetes, nunca directamente en el cÃ³digo fuente.

## 10. RecuperaciÃ³n de contraseÃ±a mediante Brevo

El proceso de recuperaciÃ³n funciona de la siguiente manera:

1. El usuario solicita recuperar su contraseÃ±a desde el frontend.
2. El backend genera un token aleatorio.
3. Se almacena el hash del token en la base de datos.
4. Se envÃ­a un enlace de recuperaciÃ³n mediante la API de Brevo.
5. El usuario abre el enlace y establece una nueva contraseÃ±a.
6. El backend comprueba el token y su vencimiento.
7. Si es vÃ¡lido, actualiza la contraseÃ±a y elimina el token de recuperaciÃ³n.

El token tiene una duraciÃ³n de 15 minutos y es de un solo uso.

Para utilizar el envÃ­o real de correos es necesario configurar `BREVO_API_KEY` y `MAIL_FROM` con una clave vÃ¡lida y una direcciÃ³n de remitente verificada en Brevo.

## 11. DocumentaciÃ³n de la API

La documentaciÃ³n interactiva de los endpoints estÃ¡ disponible mediante Swagger:

`http://localhost:3001/docs`

Entre las rutas principales se encuentran:

| MÃ©todo | Ruta | FunciÃ³n |
|---|---|---|
| GET | `/auth/captcha` | Generar CAPTCHA |
| POST | `/auth/login` | Iniciar sesiÃ³n |
| POST | `/auth/logout` | Cerrar sesiÃ³n |
| POST | `/auth/olvide` | Solicitar recuperaciÃ³n |
| POST | `/auth/restablecer` | Restablecer contraseÃ±a |
| GET | `/habitos` | Consultar hÃ¡bitos |
| GET | `/reportes/estadisticas` | Consultar estadÃ­sticas |
| GET | `/reportes/pdf` | Generar reporte PDF |

## 12. Seguridad y consideraciones

- Las contraseÃ±as se almacenan mediante bcrypt.
- La autenticaciÃ³n utiliza JWT.
- Los tokens de recuperaciÃ³n se almacenan mediante hash y tienen vencimiento.
- Los endpoints sensibles cuentan con lÃ­mites de solicitudes.
- Las claves privadas no deben incluirse en el repositorio.
- En Kubernetes, las credenciales se administran mediante Secrets.
- El backend estÃ¡ configurado con una rÃ©plica porque algunos controles de sesiÃ³n y lÃ­mites se almacenan en memoria.

## 13. AutorÃ­a

Proyecto desarrollado para la materia **Desarrollo WEB Backend**.

**Repositorio:** https://github.com/ADamelX/Desarrollo_WEB_Backend_Proyecto
