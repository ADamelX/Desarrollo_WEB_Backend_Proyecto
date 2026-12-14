# VitaHabits

**Autor:** Massiel Damaris Aquise Guarachi · **Materia:** Desarrollo WEB Backend · **Docente:** Jhonny Felipez Andrade

## Objetivo

VitaHabits es una aplicación web de salud y bienestar que ayuda al usuario a crear y mantener hábitos saludables
(hidratación, actividad, sueño), controlar su medicación y vitaminas, y mantener la motivación con rachas y logros.

## Tecnologías

- **Frontend:** React (Create React App), React Router, Axios, Recharts
- **Backend:** NestJS, TypeORM, MySQL, JWT, bcryptjs, pdfkit, Swagger
- **Despliegue:** Docker, Docker Compose, Kubernetes

## Estructura del repositorio

```
habitos/
├── backend/             API en NestJS (módulos: usuarios, auth, logs, habitos, medicamentos, reportes)
├── frontend/            Aplicación React
├── k8s/                 Archivos de Kubernetes
├── docker-compose.yml   MySQL + backend + frontend
└── README.md
```

## Módulos

| Módulo | Qué hace |
|---|---|
| Usuarios | Registro, contraseña encriptada con nivel (débil, intermedio, fuerte), eliminación lógica |
| Auth | Login con CAPTCHA y token JWT, permisos por rol, bloqueo tras 3 intentos, recuperación de contraseña |
| Logs | Registro de accesos: usuario, IP, evento (ingreso, salida), navegador, fecha y hora |
| Hábitos | CRUD con eliminación lógica, registro de cada vez que se marca, rachas |
| Medicamentos | Registro de tratamientos, tomas individuales, cálculo de duración |
| Reportes | Reporte PDF y datos para el gráfico estadístico |

## Requisitos del proyecto

| Requisito | Dónde está |
|---|---|
| Objetivo definido | VitaHabits (ver arriba) |
| Menú | Barra de navegación (`frontend/src/Navbar.js`) |
| CRUD con eliminación lógica | Hábitos: `/habitos` (`activo = false`); también medicamentos y usuarios |
| Frontend en React | `frontend/` |
| Backend en NestJS | `backend/` |
| Validaciones | DTO con `class-validator` en el backend y validaciones en los formularios |
| Reporte en PDF | `GET /reportes/pdf` (botón en el Dashboard) |
| Gráfico estadístico | Dashboard y Perfil (`GET /reportes/estadisticas`) |
| Contraseña débil/intermedia/fuerte y encriptada | `usuarios.service.ts` (bcrypt) y medidor en el registro |
| Login, permisos y CAPTCHA | `auth/` (JWT, guards de roles, CAPTCHA de suma) |
| Bloqueo a los 3 intentos | 2 minutos de bloqueo (`auth.service.ts`) |
| Recuperación de contraseña | Enlace con token de un solo uso que vence en 15 minutos |
| Log de acceso | Tabla `logs_acceso` y ruta `GET /logs` (solo administrador) |
| Funciona en móvil | Diseño responsivo (mobile-first) |
| Documentación de la API | Swagger en `/docs` |
| GitHub | [LINK DEL REPOSITORIO] |
| Sitio gratuito | [LINK DEL SITIO] |
| Docker | `docker-compose.yml` y los `Dockerfile` |
| Kubernetes | Carpeta `k8s/` |
| Agente inteligente (opcional) | No incluido |

## Cómo ejecutarlo

### Local (con XAMPP)

1. Inicia MySQL en XAMPP y crea la base de datos: `CREATE DATABASE vitahabits CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
2. Backend: `cd backend`, `npm install`, `npm run start:dev` (puerto 3001; Swagger en `http://localhost:3001/docs`)
3. Frontend: `cd frontend`, `npm install`, `npm start` (puerto 3000)

Para tener un usuario administrador, cambia el campo `rol` de un usuario a `admin` en la tabla `usuarios`.

### Docker

```
docker compose up --build
```

Abre `http://localhost:3000`.

### Kubernetes

Con Kubernetes activado en Docker Desktop y las imágenes ya construidas (`docker compose build`):

```
kubectl apply -f k8s/
```

Abre `http://localhost:3000`.

## Variables de entorno

| Variable | Dónde | Para qué |
|---|---|---|
| `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD` | backend | Conexión a la base de datos |
| `DB_SSL` | backend | `true` si la base de datos exige conexión segura |
| `JWT_SECRET` | backend | Clave para firmar los tokens |
| `FRONTEND_URL` | backend | Dirección del frontend (permiso CORS y enlace de recuperación) |
| `PORT` | backend | Puerto de la API (por defecto 3001) |
| `REACT_APP_API_URL` | frontend | Dirección del backend |

Las contraseñas y claves que aparecen en `docker-compose.yml` y `k8s/` son solo de demostración.

## Notas

- El correo de recuperación de contraseña está simulado: el enlace aparece en la consola del servidor.
- El CAPTCHA se guarda en la memoria del servidor, por eso el backend corre con una sola réplica.