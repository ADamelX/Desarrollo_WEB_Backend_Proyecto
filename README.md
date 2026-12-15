# VitaHabits

**Autor:** Massiel Damaris Aquise Guarachi  
**Materia:** Desarrollo WEB Backend  
**Docente:** Jhonny Felipez Andrade

## 1. Descripcion del proyecto

VitaHabits es una aplicacion web de salud y bienestar que permite a los usuarios crear y mantener habitos saludables, controlar sus medicamentos y vitaminas, y realizar un seguimiento de su progreso mediante estadisticas, rachas y logros.

La aplicacion cuenta con autenticacion de usuarios, recuperacion de contrasenas por correo electronico y una interfaz adaptable a dispositivos moviles.

## 2. Tecnologias utilizadas

| Area | Tecnologias |
|---|---|
| Frontend | React 19, React Router, Axios, Recharts |
| Backend | NestJS 12, TypeORM, Node.js |
| Base de datos local | MySQL 8.4 |
| Base de datos de produccion | TiDB Cloud, compatible con MySQL |
| Autenticacion | JWT, bcryptjs, CAPTCHA |
| Validaciones | class-validator, class-transformer |
| Correo electronico | API de Brevo |
| Reportes | PDFKit |
| Documentacion API | Swagger |
| Contenedores | Docker, Docker Compose |
| Orquestacion local | Kubernetes |

## 3. Estructura del repositorio

```text
habitos/
|
|-- backend/
|   |-- src/
|   |   |-- auth/
|   |   |-- correo/
|   |   |-- habitos/
|   |   |-- logs/
|   |   |-- medicamentos/
|   |   |-- reportes/
|   |   |-- usuarios/
|   |   |-- main.ts
|   |
|   |-- database/
|   |   |-- schema.sql
|   |
|   |-- Dockerfile
|
|-- frontend/
|   |-- src/
|   |-- Dockerfile
|
|-- k8s/
|   |-- 1-config.yaml
|   |-- 2-mysql.yaml
|   |-- 3-backend.yaml
|   |-- 4-frontend.yaml
|
|-- docker-compose.yml
|-- .env.example
|-- README.md
```

## 4. Funcionalidades principales

| Modulo | Descripcion |
|---|---|
| Usuarios | Registro, consulta, actualizacion y eliminacion logica de usuarios. Las contrasenas se almacenan protegidas mediante bcrypt. |
| Autenticacion | Inicio y cierre de sesion mediante JWT, CAPTCHA, permisos por rol y control de intentos fallidos. |
| Recuperacion de contrasena | Solicitud de recuperacion mediante correo electronico, con token de un solo uso y vencimiento de 15 minutos. |
| Correo electronico | Envio de mensajes de recuperacion mediante la API de Brevo. |
| Habitos | Creacion, consulta, actualizacion y eliminacion logica de habitos, con registro de cumplimiento y rachas. |
| Medicamentos | Registro de medicamentos, tratamientos y tomas individuales. |
| Logs | Registro de accesos, salidas, IP, navegador y fecha. |
| Reportes | Generacion de reportes PDF y estadisticas para visualizar el progreso. |

## 5. Requisitos del proyecto

| Requisito | Implementacion |
|---|---|
| Interfaz web | React |
| Backend | NestJS |
| Base de datos | MySQL en entorno local y TiDB Cloud en produccion |
| Operaciones CRUD | Usuarios, habitos y medicamentos |
| Eliminacion logica | Registros marcados como inactivos |
| Validaciones | DTO y class-validator |
| Seguridad de contrasenas | bcryptjs |
| Inicio de sesion | JWT y CAPTCHA |
| Control de intentos | Bloqueo temporal despues de intentos fallidos |
| Recuperacion de contrasena | Token temporal enviado por Brevo |
| Registro de accesos | Modulo de logs |
| Reportes | Generacion de PDF |
| Estadisticas | Graficos con Recharts |
| Diseno adaptable | Interfaz responsiva y menu hamburguesa |
| Documentacion API | Swagger |
| Contenedores | Docker |
| Despliegue local | Kubernetes |
| Publicacion web | Vercel, Render y TiDB Cloud |

## 6. Instalacion y ejecucion local

### Requisitos previos

- Node.js y npm.
- Docker Desktop con Docker Compose.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/ADamelX/Desarrollo_WEB_Backend_Proyecto.git
cd Desarrollo_WEB_Backend_Proyecto
```

### Configurar variables de entorno

En la raiz del proyecto, crear un archivo `.env` tomando como referencia `.env.example`.

Completar los valores necesarios segun las variables utilizadas por `docker-compose.yml` y los servicios:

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

Los nombres y valores deben coincidir con la configuracion del proyecto. Los valores anteriores son ejemplos: cada instalacion debe utilizar sus propias credenciales. El archivo `.env` no debe subirse al repositorio.

### Ejecutar con Docker Compose

Desde la raiz del proyecto:

```bash
docker compose up --build -d
```

Comprobar los servicios:

```bash
docker compose ps
```

La aplicacion estara disponible en:

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Documentacion Swagger: http://localhost:3001/docs

Para detener los servicios:

```bash
docker compose down
```

Los datos de MySQL se conservan en el volumen definido en `docker-compose.yml`. No elimines el volumen si deseas conservar la base de datos.

### Ejecutar backend y frontend por separado (opcional)

Si se desea iniciar los proyectos sin Docker, primero debe estar disponible una base de datos configurada y deben definirse las variables de entorno necesarias.

Backend:

```bash
cd backend
npm install
npm run start:dev
```

Frontend, en otra terminal:

```bash
cd frontend
npm install
npm start
```

## 7. Base de datos

En el entorno local, el proyecto utiliza MySQL 8.4. El esquema inicial se encuentra en:

`backend/database/schema.sql`

Antes de iniciar el backend, la base de datos debe estar creada y debe contar con las tablas requeridas por la aplicacion.

En produccion se utiliza TiDB Cloud, un servicio compatible con el protocolo MySQL. No se deben publicar contrasenas ni cadenas de conexion.

## 8. Ejecucion con Kubernetes

El proyecto incluye manifiestos para desplegar MySQL, backend y frontend en Kubernetes. La configuracion utilizada para desarrollo local corresponde a Kubernetes en Docker Desktop.

### Requisitos previos

- Docker Desktop con Kubernetes habilitado.
- `kubectl` instalado y configurado.
- Imagenes Docker del proyecto construidas y disponibles en el entorno local.

### Construir las imagenes

Desde la carpeta principal:

```bash
docker build -t vitahabits-backend:1.0 ./backend
docker build -t vitahabits-frontend:1.0 ./frontend
```

### Crear los recursos de configuracion

Aplicar el ConfigMap principal:

```bash
kubectl apply -f k8s/1-config.yaml
```

Crear el ConfigMap con el esquema de la base de datos:

```bash
kubectl create configmap mysql-esquema --from-file=schema.sql=backend/database/schema.sql
```

Si el ConfigMap ya existe, no repitas el comando de creacion. En ese caso, revisa su configuracion antes de actualizarlo.

Crear el Secret con las credenciales requeridas por los manifiestos. Sustituye los marcadores por tus propios valores:

```bash
kubectl create secret generic vitahabits-secreto --from-literal=DB_PASSWORD=TU_CLAVE_DB --from-literal=JWT_SECRET=TU_CLAVE_JWT --from-literal=BREVO_API_KEY=TU_API_KEY --from-literal=MAIL_FROM=TU_CORREO_VERIFICADO
```

Si el manifiesto de MySQL requiere una clave root adicional, incluye la variable correspondiente segun `k8s/2-mysql.yaml`.

No guardes credenciales reales en el repositorio ni las compartas publicamente.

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
kubectl get deployments
```

Para consultar los registros del backend:

```bash
kubectl logs deployment/backend
```

En la configuracion local utilizada, el frontend se abre en:

http://localhost:3000

**Importante:** los manifiestos pueden utilizar imagenes locales. Si se despliega en otro equipo o cluster, sera necesario construir o publicar las imagenes y adaptar la politica de descarga (`imagePullPolicy`) y las direcciones de los servicios.

## 9. Variables de entorno

Las variables exactas dependen de la configuracion de `backend`, `frontend`, `docker-compose.yml` y los manifiestos de Kubernetes. Entre las principales se encuentran:

| Variable | Uso |
|---|---|
| `MYSQL_ROOT_PASSWORD` | Contrasena del usuario administrador de MySQL, cuando se utiliza en el entorno local. |
| `DB_HOST` | Direccion del servidor de base de datos. |
| `DB_PORT` | Puerto de la base de datos. |
| `DB_NAME` | Nombre de la base de datos. |
| `DB_USER` | Usuario de la aplicacion en la base de datos. |
| `DB_PASSWORD` | Contrasena del usuario de la aplicacion. |
| `JWT_SECRET` | Clave utilizada para firmar los tokens JWT. |
| `FRONTEND_URL` | Direccion del frontend permitida o utilizada por el backend. |
| `API_URL` | Direccion de la API utilizada por el frontend durante la construccion. |
| `BREVO_API_KEY` | Clave de acceso a la API de Brevo. |
| `MAIL_FROM` | Direccion de correo verificada utilizada como remitente. |

Las credenciales y claves privadas deben almacenarse en variables de entorno o Secrets de Kubernetes, nunca directamente en el codigo fuente.

## 10. Recuperacion de contrasena mediante Brevo

El proceso de recuperacion funciona de la siguiente manera:

1. El usuario solicita recuperar su contrasena desde el frontend.
2. El backend genera un token aleatorio.
3. Se almacena el hash del token en la base de datos.
4. Se envia un enlace de recuperacion mediante la API de Brevo.
5. El usuario abre el enlace y establece una nueva contrasena.
6. El backend comprueba el token y su vencimiento.
7. Si es valido, actualiza la contrasena y consume el token de recuperacion.

El token tiene una duracion limitada y es de un solo uso. La duracion configurada en el proyecto es de 15 minutos.

Para utilizar el envio real de correos es necesario configurar `BREVO_API_KEY` y `MAIL_FROM` con una clave valida y una direccion de remitente verificada en Brevo.

## 11. Documentacion de la API

La API del backend cuenta con documentacion interactiva mediante Swagger. En el entorno local, la ruta configurada en el proyecto es:

http://localhost:3001/docs

Si la ruta no responde, comprueba el argumento utilizado en `SwaggerModule.setup(...)` dentro de `backend/src/main.ts` y utiliza esa ruta exacta.

Swagger permite consultar los endpoints, metodos HTTP, parametros, modelos de datos y respuestas de la API. Tambien permite ejecutar solicitudes de prueba.

## 12. Seguridad y consideraciones

- Las contrasenas se almacenan protegidas mediante bcrypt.
- La autenticacion utiliza JWT.
- Los tokens de recuperacion se almacenan mediante hash y tienen vencimiento.
- Los endpoints sensibles cuentan con controles de solicitudes.
- Las claves privadas no deben incluirse en el repositorio.
- En Kubernetes, las credenciales se administran mediante Secrets.
- Las operaciones sobre recursos deben comprobar que pertenezcan al usuario autenticado.
- No se deben mostrar archivos `.env`, tokens, claves de Brevo ni cadenas de conexion durante una demostracion.

## 13. Despliegue en produccion

La version publicada de VitaHabits utiliza los siguientes servicios:

| Componente | Plataforma |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Base de datos | TiDB Cloud |

Aplicacion web:

https://vitahabits.vercel.app/

Repositorio:

https://github.com/ADamelX/Desarrollo_WEB_Backend_Proyecto

El frontend se comunica con el backend mediante la URL configurada en sus variables de entorno. El backend utiliza la configuracion de CORS para permitir el origen del frontend publicado.

## 14. Autor

Proyecto desarrollado para la materia **Desarrollo WEB Backend**.

**Autor:** Massiel Damaris Aquise Guarachi  
**Repositorio:** https://github.com/ADamelX/Desarrollo_WEB_Backend_Proyecto  
**Aplicacion:** https://vitahabits.vercel.app/
