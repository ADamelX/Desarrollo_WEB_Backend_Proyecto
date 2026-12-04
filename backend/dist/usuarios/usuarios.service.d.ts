import { Repository } from 'typeorm';
import { Usuario } from './entities/usuario.entity.js';
import { CreateUsuarioDto } from './dto/create-usuario.dto.js';
import { UpdateUsuarioDto } from './dto/update-usuario.dto.js';
export declare class UsuariosService {
    private repositorio;
    constructor(repositorio: Repository<Usuario>);
    nivelContrasena(contrasena: string): string;
    findAll(): Promise<Usuario[]>;
    findOne(id: number): Promise<Usuario>;
    create(createUsuarioDto: CreateUsuarioDto): Promise<{
        id: number;
        nombre: string;
        correo: string;
        nivelContrasena: string;
    }>;
    update(id: number, updateUsuarioDto: UpdateUsuarioDto): Promise<Usuario>;
    remove(id: number): Promise<object>;
}
