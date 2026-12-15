-- backend/database/schema.sql
-- Crea las tablas de VitaHabits (equivale a lo que hacía synchronize: true)

CREATE TABLE IF NOT EXISTS usuarios (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  correo VARCHAR(100) NOT NULL,
  contrasena VARCHAR(100) NOT NULL,
  rol VARCHAR(20) NOT NULL DEFAULT 'usuario',
  intentosFallidos INT NOT NULL DEFAULT 0,
  bloqueadoHasta DATETIME NULL,
  tokenRecuperacion VARCHAR(64) NULL,
  tokenExpira DATETIME NULL,
  activo TINYINT NOT NULL DEFAULT 1,
  creadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (id),
  UNIQUE KEY UQ_usuarios_correo (correo)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS logs_acceso (
  id INT NOT NULL AUTO_INCREMENT,
  correo VARCHAR(100) NOT NULL,
  usuarioId INT NULL,
  evento VARCHAR(20) NOT NULL,
  ip VARCHAR(60) NOT NULL,
  navegador VARCHAR(255) NOT NULL,
  fecha DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS habitos (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(60) NOT NULL,
  clave VARCHAR(30) NULL,
  esPersonalizado TINYINT NOT NULL DEFAULT 0,
  meta INT NOT NULL,
  racha INT NOT NULL DEFAULT 0,
  mejorRacha INT NOT NULL DEFAULT 0,
  ultimaFechaCompletado DATE NULL,
  activo TINYINT NOT NULL DEFAULT 1,
  creadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  usuarioId INT NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT FK_habitos_usuario FOREIGN KEY (usuarioId) REFERENCES usuarios (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS registros_habito (
  id INT NOT NULL AUTO_INCREMENT,
  fecha DATE NOT NULL,
  creadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  habitoId INT NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT FK_registros_habito FOREIGN KEY (habitoId) REFERENCES habitos (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS medicamentos (
  id INT NOT NULL AUTO_INCREMENT,
  nombre VARCHAR(50) NOT NULL,
  marca VARCHAR(50) NOT NULL DEFAULT '',
  frecuenciaHoras INT NOT NULL,
  horaRecordatorio VARCHAR(5) NOT NULL,
  pastillasTotales INT NOT NULL,
  pastillasRestantes INT NOT NULL,
  fechaInicio DATE NOT NULL,
  fechaFin DATE NOT NULL,
  activo TINYINT NOT NULL DEFAULT 1,
  creadoEn DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  usuarioId INT NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT FK_medicamentos_usuario FOREIGN KEY (usuarioId) REFERENCES usuarios (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tomas_medicamento (
  id INT NOT NULL AUTO_INCREMENT,
  fechaHora DATETIME(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
  medicamentoId INT NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT FK_tomas_medicamento FOREIGN KEY (medicamentoId) REFERENCES medicamentos (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;