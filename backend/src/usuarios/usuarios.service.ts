// src/usuarios/usuarios.service.ts
import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { Usuario } from './entities/usuario.entity.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';

@Injectable()
export class UsuariosService {

  // Inyección de dependencias del Repositorio
  constructor(@InjectRepository(Usuario) private repositorio: Repository<Usuario>) {}

  // Clasifica la contraseña sumando puntos por cada característica
  nivelContrasena(contrasena: string): string {
    let puntos = 0;
    if (contrasena.length >= 8) puntos++;
    if (contrasena.length >= 12) puntos++;
    if (/[a-z]/.test(contrasena) && /[A-Z]/.test(contrasena)) puntos++; // mayúsculas y minúsculas
    if (/\d/.test(contrasena)) puntos++;                                // números
    if (/[^A-Za-z0-9]/.test(contrasena)) puntos++;                      // símbolos

    if (puntos <= 2) return 'débil';
    if (puntos <= 4) return 'intermedio';
    return 'fuerte';
  }

  // Lee todos los usuarios activos
  async findAll(): Promise<Usuario[]> {
    return await this.repositorio.find({ where: { activo: true } });
  }

  // Lee un usuario activo
  async findOne(id: number): Promise<Usuario> {
    const usuario = await this.repositorio.findOne({ where: { id, activo: true } });
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no existe`);
    }
    return usuario;
  }

  // Registra un usuario
  async create(createUsuarioDto: CreateUsuarioDto) {
    const nivel = this.nivelContrasena(createUsuarioDto.contrasena);
    if (nivel === 'débil') {
      throw new BadRequestException(
        'La contraseña es débil. Usa mayúsculas, minúsculas, números y símbolos.');
    }

    const correo = createUsuarioDto.correo.trim().toLowerCase();
    const existe = await this.repositorio.findOneBy({ correo });
    if (existe) {
      throw new ConflictException('Ya existe un usuario con ese correo');
    }

    // Encripta la contraseña (10 = cuántas veces se repite el algoritmo)
    const hash = await bcrypt.hash(createUsuarioDto.contrasena, 10);

    const usuario = await this.repositorio.save(
      this.repositorio.create({ ...createUsuarioDto, correo, contrasena: hash })
    );
    return { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, nivelContrasena: nivel };
  }

  // Actualiza un usuario
  async update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario> {
    const usuario = await this.findOne(id);
    Object.assign(usuario, updateUsuarioDto);
    return await this.repositorio.save(usuario);
  }

  // Eliminación LÓGICA: no se borra el registro, se marca como inactivo
  async remove(id: number): Promise<object> {
    const usuario = await this.findOne(id);
    usuario.activo = false;
    await this.repositorio.save(usuario);
    return { mensaje: 'Usuario eliminado' };
  }

    // Busca un usuario activo por correo, con la contraseña y el control de intentos (solo para el login)
  findParaLogin(correo: string): Promise<Usuario | null> {
    return this.repositorio.findOne({
      where: { correo: correo.trim().toLowerCase(), activo: true },
      select: {
        id: true, nombre: true, correo: true, rol: true,
        contrasena: true, intentosFallidos: true, bloqueadoHasta: true,
      },
    });
  }

  // Guarda cuántos intentos fallidos lleva y hasta cuándo está bloqueado
  async guardarIntentos(id: number, intentosFallidos: number, bloqueadoHasta: Date | null) {
    await this.repositorio.update(id, { intentosFallidos, bloqueadoHasta });
  }
  // Guarda (o borra) el token de recuperación y cuándo vence
  async guardarTokenRecuperacion(id: number, tokenHash: string | null, expira: Date | null) {
    await this.repositorio.update(id, { tokenRecuperacion: tokenHash, tokenExpira: expira });
  }

  // Busca un usuario activo por el hash de su token de recuperación
  findPorToken(tokenHash: string): Promise<Usuario | null> {
    return this.repositorio.findOne({
      where: { tokenRecuperacion: tokenHash, activo: true },
      select: { id: true, correo: true, tokenExpira: true },
    });
  }

  // Cambia la contraseña (la valida, la encripta y limpia bloqueos y token)
  async cambiarContrasena(id: number, contrasena: string) {
    if (this.nivelContrasena(contrasena) === 'débil') {
      throw new BadRequestException(
        'La contraseña es débil. Usa mayúsculas, minúsculas, números y símbolos.');
    }
    const hash = await bcrypt.hash(contrasena, 10);
    await this.repositorio.update(id, {
      contrasena: hash,
      intentosFallidos: 0,
      bloqueadoHasta: null,
      tokenRecuperacion: null,
      tokenExpira: null,
    });
  }
  
}